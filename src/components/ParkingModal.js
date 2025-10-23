import React, { forwardRef, useMemo } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  FlatList,
} from 'react-native';
import { BottomSheetModal, BottomSheetBackdrop } from '@gorhom/bottom-sheet';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { COLORS, SIZES, SHADOWS, SPACING } from '../constants/theme';

// Mock data - TODO: Replace with real data from API
const PARKING_DATA = [
  {
    id: '1',
    name: 'Shopping Iguatemi',
    securityLevel: 'high',
    distance: '1.2 km',
    features: ['Iluminado', 'Vigiado', 'Câmeras'],
    price: 'R$ 10/hora',
  },
  {
    id: '2',
    name: 'Estacionamento Center One',
    securityLevel: 'high',
    distance: '2.5 km',
    features: ['Iluminado', 'Vigiado'],
    price: 'R$ 8/hora',
  },
  {
    id: '3',
    name: 'Parking Plaza',
    securityLevel: 'medium',
    distance: '3.1 km',
    features: ['Iluminado', 'Coberto'],
    price: 'R$ 6/hora',
  },
  {
    id: '4',
    name: 'Auto Park Aldeota',
    securityLevel: 'medium',
    distance: '4.0 km',
    features: ['Câmeras', 'Coberto'],
    price: 'R$ 7/hora',
  },
];

const SecurityBadge = ({ level }) => {
  const config = {
    high: {
      label: 'Alto',
      color: COLORS.success,
      icon: 'shield-check',
    },
    medium: {
      label: 'Médio',
      color: COLORS.warning,
      icon: 'shield-alert',
    },
    low: {
      label: 'Baixo',
      color: COLORS.danger,
      icon: 'shield-off',
    },
  };

  const { label, color, icon } = config[level];

  return (
    <View style={[styles.securityBadge, { backgroundColor: `${color}20` }]}>
      <Icon name={icon} size={SIZES.iconSmall} color={color} />
      <Text style={[styles.securityText, { color }]}>{label}</Text>
    </View>
  );
};

const ParkingItem = ({ parking, onPress }) => (
  <TouchableOpacity
    style={styles.parkingItem}
    onPress={() => onPress(parking)}
    activeOpacity={0.7}
  >
    <View style={styles.parkingHeader}>
      <View style={styles.parkingTitleContainer}>
        <Icon name="parking" size={SIZES.icon} color={COLORS.primary} />
        <Text style={styles.parkingName}>{parking.name}</Text>
      </View>
      <SecurityBadge level={parking.securityLevel} />
    </View>

    <View style={styles.parkingDetails}>
      <View style={styles.detailRow}>
        <Icon name="map-marker-distance" size={SIZES.iconSmall} color={COLORS.textSecondary} />
        <Text style={styles.detailText}>{parking.distance}</Text>
      </View>
      <View style={styles.detailRow}>
        <Icon name="cash" size={SIZES.iconSmall} color={COLORS.textSecondary} />
        <Text style={styles.detailText}>{parking.price}</Text>
      </View>
    </View>

    <View style={styles.featuresContainer}>
      {parking.features.map((feature, index) => (
        <View key={index} style={styles.featureTag}>
          <Icon name="check-circle" size={SIZES.iconSmall} color={COLORS.success} />
          <Text style={styles.featureText}>{feature}</Text>
        </View>
      ))}
    </View>

    <TouchableOpacity style={styles.selectButton} onPress={() => onPress(parking)}>
      <Text style={styles.selectButtonText}>Selecionar</Text>
      <Icon name="chevron-right" size={SIZES.icon} color={COLORS.primary} />
    </TouchableOpacity>
  </TouchableOpacity>
);

const ParkingModal = forwardRef((props, ref) => {
  const snapPoints = useMemo(() => ['60%', '90%'], []);

  const renderBackdrop = (props) => (
    <BottomSheetBackdrop
      {...props}
      disappearsOnIndex={-1}
      appearsOnIndex={0}
      opacity={0.5}
    />
  );

  const handleSelectParking = (parking) => {
    console.log('Selected parking:', parking);
    // TODO: Implementar seleção de estacionamento e navegação
    ref.current?.dismiss();
  };

  const renderItem = ({ item }) => (
    <ParkingItem parking={item} onPress={handleSelectParking} />
  );

  const renderHeader = () => (
    <View style={styles.header}>
      <Icon name="parking" size={SIZES.iconLarge} color={COLORS.primary} />
      <Text style={styles.title}>Estacionamentos Seguros</Text>
    </View>
  );

  return (
    <BottomSheetModal
      ref={ref}
      index={0}
      snapPoints={snapPoints}
      backdropComponent={renderBackdrop}
      backgroundStyle={styles.bottomSheetBackground}
      handleIndicatorStyle={styles.handleIndicator}
    >
      <View style={styles.container}>
        {renderHeader()}

        <FlatList
          data={PARKING_DATA}
          renderItem={renderItem}
          keyExtractor={(item) => item.id}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.listContent}
          ItemSeparatorComponent={() => <View style={styles.separator} />}
        />
      </View>
    </BottomSheetModal>
  );
});

const styles = StyleSheet.create({
  bottomSheetBackground: {
    backgroundColor: COLORS.white,
    borderTopLeftRadius: SIZES.radiusLarge,
    borderTopRightRadius: SIZES.radiusLarge,
  },
  handleIndicator: {
    backgroundColor: COLORS.surfaceDark,
    width: 40,
  },
  container: {
    flex: 1,
    paddingHorizontal: SPACING.md,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.sm,
    marginBottom: SPACING.md,
  },
  title: {
    fontSize: SIZES.h3,
    fontWeight: 'bold',
    color: COLORS.text,
  },
  listContent: {
    paddingBottom: SPACING.xl,
  },
  separator: {
    height: SPACING.md,
  },
  parkingItem: {
    backgroundColor: COLORS.surface,
    borderRadius: SIZES.radius,
    padding: SPACING.md,
    ...SHADOWS.small,
  },
  parkingHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: SPACING.sm,
  },
  parkingTitleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.sm,
    flex: 1,
  },
  parkingName: {
    fontSize: SIZES.body,
    fontWeight: 'bold',
    color: COLORS.text,
    flex: 1,
  },
  securityBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.xs,
    paddingHorizontal: SPACING.sm,
    paddingVertical: SPACING.xs,
    borderRadius: SIZES.radiusSmall,
  },
  securityText: {
    fontSize: SIZES.small,
    fontWeight: '600',
  },
  parkingDetails: {
    flexDirection: 'row',
    gap: SPACING.md,
    marginBottom: SPACING.sm,
  },
  detailRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.xs,
  },
  detailText: {
    fontSize: SIZES.caption,
    color: COLORS.textSecondary,
  },
  featuresContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: SPACING.xs,
    marginBottom: SPACING.sm,
  },
  featureTag: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.xs,
    backgroundColor: COLORS.white,
    paddingHorizontal: SPACING.sm,
    paddingVertical: SPACING.xs,
    borderRadius: SIZES.radiusSmall,
  },
  featureText: {
    fontSize: SIZES.small,
    color: COLORS.text,
  },
  selectButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: COLORS.white,
    borderRadius: SIZES.radiusSmall,
    paddingVertical: SPACING.sm,
    marginTop: SPACING.xs,
    gap: SPACING.xs,
  },
  selectButtonText: {
    fontSize: SIZES.body,
    fontWeight: '600',
    color: COLORS.primary,
  },
});

export default ParkingModal;
