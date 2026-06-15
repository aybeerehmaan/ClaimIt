import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

const BRAND = {
  payoneer:  { bg: '#FF4800', text: 'P',    textColor: '#fff',    fs: 1.0 },
  wise:      { bg: '#00B9FF', text: 'W',    textColor: '#163300', fs: 1.0 },
  bank:      { bg: '#1d4ed8', text: 'BNK',  textColor: '#fff',    fs: 0.55 },
  binance:   { bg: '#F0B90B', text: 'BNB',  textColor: '#181A20', fs: 0.55 },
  jazzcash:  { bg: '#E31E24', text: 'JAZZ', textColor: '#fff',    fs: 0.48 },
  easypaisa: { bg: '#00A651', text: 'EP',   textColor: '#fff',    fs: 0.72 },
  skrill:    { bg: '#862165', text: 'SK',   textColor: '#fff',    fs: 0.72 },
  paypal:    { bg: '#003087', text: 'PP',   textColor: '#60a5fa', fs: 0.72 },
};

export default function MethodLogo({ methodId = 'bank', size = 44, borderRadius = 13 }) {
  const cfg      = BRAND[methodId] || BRAND.bank;
  const fontSize = Math.max(10, Math.round(size * cfg.fs * 0.38));

  return (
    <View style={[styles.base, { width: size, height: size, borderRadius, backgroundColor: cfg.bg }]}>
      <Text style={[styles.letter, { fontSize, color: cfg.textColor }]} numberOfLines={1} adjustsFontSizeToFit>
        {cfg.text}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  base:   { alignItems: 'center', justifyContent: 'center', overflow: 'hidden' },
  letter: { fontWeight: '900', letterSpacing: -0.5 },
});