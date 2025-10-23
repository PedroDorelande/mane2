import React from 'react';
import {
  TouchableOpacity,
  Text,
  StyleSheet,
  Platform,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { COLORS, SIZES, SHADOWS, SPACING } from '../constants/theme';

const SOSButton = ({ onPress }) => {
  return (
    <TouchableOpacity
      style={styles.container}
      onPress={onPress}
      activeOpacity={0.8}
    >
      <Icon name="warning" size={SIZES.iconLarge} color={COLORS.white} />
      <Text style={styles.text}>SOS</Text>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    right: SPACING.md,
    bottom: Platform.OS === 'ios' ? 120 : 100,
    width: 72,
    height: 72,
    borderRadius: 36,
    backgroundColor: COLORS.danger,
    alignItems: 'center',
    justifyContent: 'center',
    ...SHADOWS.large,
  },
  text: {
    color: COLORS.white,
    fontSize: SIZES.small,
    fontWeight: 'bold',
    marginTop: SPACING.xs,
  },
});

export default SOSButton;
