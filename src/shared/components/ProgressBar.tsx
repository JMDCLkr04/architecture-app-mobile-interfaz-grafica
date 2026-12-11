import { useMemo } from 'react';
import { StyleSheet, View } from 'react-native';

import { radius, useThemeColors } from '@/lib/theme';

interface ProgressBarProps {
  percent: number;
}

const BAR_HEIGHT = 8;
const FULL_PERCENT = 100;

export function ProgressBar({ percent }: ProgressBarProps) {
  const colors = useThemeColors();
  const styles = useMemo(() => createStyles(colors.track), [colors]);
  const isOver = percent > FULL_PERCENT;
  const width = `${Math.max(0, Math.min(percent, FULL_PERCENT))}%` as const;

  return (
    <View style={styles.track}>
      <View style={[styles.fill, { width, backgroundColor: isOver ? colors.danger : colors.success }]} />
    </View>
  );
}

function createStyles(trackColor: string) {
  return StyleSheet.create({
    track: { height: BAR_HEIGHT, borderRadius: radius.md, backgroundColor: trackColor, overflow: 'hidden' },
    fill: { height: BAR_HEIGHT },
  });
}
