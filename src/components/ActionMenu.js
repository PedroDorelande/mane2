import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Platform,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { COLORS, SIZES, SHADOWS, SPACING } from '../constants/theme';

const ActionButton = ({ icon, label, onPress, iconColor }) => (
  <TouchableOpacity style={styles.actionButton} onPress={onPress}>
    <View style={[styles.iconContainer, { backgroundColor: iconColor || COLORS.primary }]}>
      <Icon name={icon} size={SIZES.iconLarge} color={COLORS.white} />
    </View>
    <Text style={styles.actionLabel}>{label}</Text>
  </TouchableOpacity>
);

const ActionMenu = ({
  onGuardiaoPress,
  onRotasPress,
  onReportePress,
  onEstacionePress,
}) => {
  return (
    <View style={styles.container}>
      <ActionButton
        icon="shield-account"
        label="Guardião"
        onPress={onGuardiaoPress}
        iconColor={COLORS.secondary}
      />
      <ActionButton
        icon="map-marker-path"
        label="Rotas"
        onPress={onRotasPress}
        iconColor={COLORS.success}
      />
      <ActionButton
        icon="alert-circle"
        label="Reporte"
        onPress={onReportePress}
        iconColor={COLORS.warning}
      />
      <ActionButton
        icon="parking"
        label="Estacione"
        onPress={onEstacionePress}
        iconColor={COLORS.primary}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    top: Platform.OS === 'ios' ? 120 : 110,
    left: SPACING.md,
    right: SPACING.md,
    flexDirection: 'row',
    justifyContent: 'space-between',
    backgroundColor: COLORS.cardBackground,
    borderRadius: SIZES.radiusLarge,
    padding: SPACING.md,
    ...SHADOWS.medium,
  },
  actionButton: {
    alignItems: 'center',
    flex: 1,
  },
  iconContainer: {
    width: 56,
    height: 56,
    borderRadius: SIZES.radius,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: SPACING.xs,
  },
  actionLabel: {
    fontSize: SIZES.small,
    color: COLORS.text,
    fontWeight: '600',
    textAlign: 'center',
  },
});

export default ActionMenu;
