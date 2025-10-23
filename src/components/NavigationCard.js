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

const NavigationCard = ({ route, onStartNavigation, onReport }) => {
  return (
    <View style={styles.container}>
      {/* Route Info */}
      <View style={styles.routeInfo}>
        <View style={styles.routeDetail}>
          <Icon name="clock-outline" size={SIZES.icon} color={COLORS.textSecondary} />
          <Text style={styles.routeText}>{route.time}</Text>
        </View>
        <View style={styles.routeDetail}>
          <Icon name="map-marker-distance" size={SIZES.icon} color={COLORS.textSecondary} />
          <Text style={styles.routeText}>{route.distance}</Text>
        </View>
      </View>

      {/* Action Buttons */}
      <View style={styles.actionsContainer}>
        <TouchableOpacity
          style={styles.startButton}
          onPress={onStartNavigation}
          activeOpacity={0.8}
        >
          <Icon name="navigation" size={SIZES.icon} color={COLORS.white} />
          <Text style={styles.startButtonText}>Iniciar Navegação</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.reportButton}
          onPress={onReport}
          activeOpacity={0.8}
        >
          <Icon name="bullhorn" size={SIZES.icon} color={COLORS.primary} />
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    bottom: Platform.OS === 'ios' ? 40 : 20,
    left: SPACING.md,
    right: SPACING.md,
    backgroundColor: COLORS.cardBackground,
    borderRadius: SIZES.radiusLarge,
    padding: SPACING.md,
    ...SHADOWS.large,
  },
  routeInfo: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginBottom: SPACING.md,
    paddingBottom: SPACING.md,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.surfaceDark,
  },
  routeDetail: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.xs,
  },
  routeText: {
    fontSize: SIZES.body,
    color: COLORS.text,
    fontWeight: '600',
  },
  actionsContainer: {
    flexDirection: 'row',
    gap: SPACING.sm,
  },
  startButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: COLORS.primary,
    borderRadius: SIZES.radius,
    paddingVertical: SPACING.md,
    gap: SPACING.sm,
  },
  startButtonText: {
    color: COLORS.white,
    fontSize: SIZES.body,
    fontWeight: 'bold',
  },
  reportButton: {
    width: 56,
    height: 56,
    borderRadius: SIZES.radius,
    backgroundColor: COLORS.white,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: COLORS.primary,
  },
});

export default NavigationCard;
