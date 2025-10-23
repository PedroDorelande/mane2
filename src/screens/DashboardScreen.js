import React, { useRef, useState, useCallback } from 'react';
import {
  View,
  StyleSheet,
  StatusBar,
  Platform,
} from 'react-native';
import MapView, { PROVIDER_GOOGLE } from 'react-native-maps';
import { BottomSheetModal } from '@gorhom/bottom-sheet';

import Header from '../components/Header';
import ActionMenu from '../components/ActionMenu';
import SOSButton from '../components/SOSButton';
import NavigationCard from '../components/NavigationCard';
import ReportModal from '../components/ReportModal';
import ParkingModal from '../components/ParkingModal';

import { COLORS } from '../constants/theme';

const DashboardScreen = () => {
  // Fortaleza coordinates
  const FORTALEZA_COORDS = {
    latitude: -3.7172,
    latitudeDelta: 0.0922,
    longitude: -38.5433,
    longitudeDelta: 0.0421,
  };

  // Bottom Sheet Refs
  const reportModalRef = useRef(null);
  const parkingModalRef = useRef(null);

  // State
  const [rotaDefinida, setRotaDefinida] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  // Bottom Sheet Handlers
  const handleOpenReport = useCallback(() => {
    reportModalRef.current?.present();
  }, []);

  const handleOpenParking = useCallback(() => {
    parkingModalRef.current?.present();
  }, []);

  const handleGuardiao = useCallback(() => {
    console.log('Guardião pressed');
    // TODO: Implementar funcionalidade Guardião
  }, []);

  const handleRotas = useCallback(() => {
    console.log('Rotas pressed');
    setRotaDefinida(true);
    // TODO: Implementar seleção de rotas
  }, []);

  const handleSOS = useCallback(() => {
    console.log('SOS pressed');
    // TODO: Implementar alerta SOS
  }, []);

  const handleProfile = useCallback(() => {
    console.log('Profile pressed');
    // TODO: Navegar para tela de perfil
  }, []);

  const handleSearch = useCallback((text) => {
    setSearchQuery(text);
    // TODO: Implementar busca de locais
  }, []);

  const handleStartNavigation = useCallback(() => {
    console.log('Iniciando navegação');
    // TODO: Implementar início da navegação
  }, []);

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="transparent" translucent />

      {/* Map View */}
      <MapView
        provider={PROVIDER_GOOGLE}
        style={styles.map}
        initialRegion={FORTALEZA_COORDS}
        showsUserLocation
        showsMyLocationButton={false}
        showsCompass={false}
        toolbarEnabled={false}
      >
        {/* TODO: Integrar dados de Heatmap aqui */}
        {/* Exemplo:
        <Heatmap
          points={heatmapData}
          radius={40}
          opacity={0.6}
        />
        */}
      </MapView>

      {/* Floating Header */}
      <Header
        searchQuery={searchQuery}
        onSearchChange={handleSearch}
        onProfilePress={handleProfile}
      />

      {/* Action Menu */}
      <ActionMenu
        onGuardiaoPress={handleGuardiao}
        onRotasPress={handleRotas}
        onReportePress={handleOpenReport}
        onEstacionePress={handleOpenParking}
      />

      {/* Navigation Card */}
      {rotaDefinida && (
        <NavigationCard
          route={{
            time: '15:00',
            distance: '5.2 Km',
          }}
          onStartNavigation={handleStartNavigation}
          onReport={handleOpenReport}
        />
      )}

      {/* SOS Button */}
      <SOSButton onPress={handleSOS} />

      {/* Bottom Sheet Modals */}
      <ReportModal ref={reportModalRef} />
      <ParkingModal ref={parkingModalRef} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  map: {
    ...StyleSheet.absoluteFillObject,
  },
});

export default DashboardScreen;
