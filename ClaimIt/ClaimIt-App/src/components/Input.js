import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, SIZES } from '../constants/theme';

export default function Input({ label, value, onChangeText, placeholder, secureTextEntry, keyboardType = 'default', editable = true, error, style, inputStyle, multiline, numberOfLines, autoCapitalize = 'none', returnKeyType, onSubmitEditing, autoFocus }) {
  const [focused,  setFocused]  = useState(false);
  const [showPass, setShowPass] = useState(false);

  return (
    <View style={[styles.container, style]}>
      {label ? <Text style={styles.label}>{label}</Text> : null}
      <View style={[styles.wrap, focused && styles.wrapFocused, !!error && styles.wrapError, !editable && styles.wrapDisabled]}>
        <TextInput
          style={[styles.input, inputStyle]}
          value={value}
          onChangeText={onChangeText}
          placeholder={placeholder}
          placeholderTextColor={COLORS.gray400}
          secureTextEntry={secureTextEntry && !showPass}
          keyboardType={keyboardType}
          editable={editable}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          multiline={multiline}
          numberOfLines={numberOfLines}
          autoCapitalize={autoCapitalize}
          autoCorrect={false}
          returnKeyType={returnKeyType}
          onSubmitEditing={onSubmitEditing}
          autoFocus={autoFocus}
        />
        {secureTextEntry && (
          <TouchableOpacity onPress={() => setShowPass(p => !p)} style={styles.iconBtn} hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}>
            <Ionicons name={showPass ? 'eye-off-outline' : 'eye-outline'} size={20} color={COLORS.gray400} />
          </TouchableOpacity>
        )}
      </View>
      {error ? <Text style={styles.error}>{error}</Text> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container:    { marginBottom: 14 },
  label:        { fontSize: SIZES.xs, fontWeight: '700', color: COLORS.gray500, textTransform: 'uppercase', letterSpacing: 0.6, marginBottom: 6 },
  wrap:         { flexDirection: 'row', alignItems: 'center', backgroundColor: COLORS.gray50, borderWidth: 1.5, borderColor: COLORS.gray200, borderRadius: SIZES.radiusMd, paddingHorizontal: 14, minHeight: 52 },
  wrapFocused:  { borderColor: COLORS.green500, backgroundColor: COLORS.white },
  wrapError:    { borderColor: COLORS.red500 },
  wrapDisabled: { opacity: 0.5 },
  input:        { flex: 1, fontSize: SIZES.md, color: COLORS.gray900, paddingVertical: 12 },
  iconBtn:      { padding: 4, marginLeft: 8 },
  error:        { fontSize: SIZES.xs, color: COLORS.red500, marginTop: 5, marginLeft: 2 },
});