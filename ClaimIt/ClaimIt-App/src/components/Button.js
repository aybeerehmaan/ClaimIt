import React from 'react';
import { TouchableOpacity, Text, StyleSheet, ActivityIndicator, View } from 'react-native';
import { COLORS, SIZES, SHADOWS } from '../constants/theme';

export default function Button({ title, onPress, variant = 'primary', loading = false, disabled = false, style, textStyle, iconLeft, iconRight }) {
  const isDisabled = disabled || loading;
  return (
    <TouchableOpacity
      onPress={onPress}
      disabled={isDisabled}
      activeOpacity={0.78}
      style={[styles.base, styles[variant], isDisabled && styles.disabled, style]}
    >
      {loading ? (
        <ActivityIndicator color={variant === 'primary' || variant === 'danger' ? COLORS.white : COLORS.green500} size="small" />
      ) : (
        <View style={styles.inner}>
          {iconLeft  && <View style={{ marginRight: 8 }}>{iconLeft}</View>}
          <Text style={[styles.text, styles[`${variant}Text`], textStyle]}>{title}</Text>
          {iconRight && <View style={{ marginLeft: 8 }}>{iconRight}</View>}
        </View>
      )}
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  base:        { width: '100%', borderRadius: SIZES.radiusLg, paddingVertical: 14, paddingHorizontal: SIZES.paddingLg, alignItems: 'center', justifyContent: 'center', minHeight: 52 },
  inner:       { flexDirection: 'row', alignItems: 'center', justifyContent: 'center' },
  primary:     { backgroundColor: COLORS.green600, ...SHADOWS.green },
  outline:     { backgroundColor: COLORS.white, borderWidth: 1.5, borderColor: COLORS.green100 },
  ghost:       { backgroundColor: COLORS.gray50, borderWidth: 1.5, borderColor: COLORS.gray200 },
  danger:      { backgroundColor: COLORS.red500 },
  text:        { fontSize: SIZES.md, fontWeight: '700' },
  primaryText: { color: COLORS.white },
  outlineText: { color: COLORS.green700 },
  ghostText:   { color: COLORS.gray700 },
  dangerText:  { color: COLORS.white },
  disabled:    { opacity: 0.52 },
});