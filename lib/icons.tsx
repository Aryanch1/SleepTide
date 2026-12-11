import React from 'react';
import { View } from 'react-native';
import Svg, { Circle, Path } from 'react-native-svg';
import { palette } from './theme';
/**
 * SleepTide mark: a crescent moon. Also the refresh motif: the moon
 * fills with moonlight as you pull or while a refresh runs.
 * `fill` is 0 to 1 — how full of light the moon is.
 */
export function MoonMark({ size = 44, fill = 0 }: { size?: number; fill?: number }) {
  const level = Math.min(1, Math.max(0, fill));
  const r = 8 + level * 9;
  return (
    <View style={{ width: size, height: size, alignItems: 'center', justifyContent: 'center' }}>
      <Svg width={size} height={size} viewBox="0 0 48 48">
        <Circle cx={24} cy={24} r={19} fill={palette.surfaceSoft} stroke={palette.lavender} strokeWidth={2.5} />
        <Circle cx={24} cy={24} r={r} fill={palette.cream} opacity={0.35 + level * 0.65} />
        <Path d="M31 12 a15 15 0 1 0 6 22 a12 12 0 0 1 -6 -22 Z" fill={palette.lavender} opacity={0.9} />
        <Circle cx={36} cy={13} r={1.8} fill={palette.cream} />
        <Circle cx={12} cy={14} r={1.3} fill={palette.cream} opacity={0.8} />
      </Svg>
    </View>
  );
}
export const CareCircleMark = MoonMark;
