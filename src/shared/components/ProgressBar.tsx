import { StyleSheet, View } from 'react-native';

import { colors, radius } from '@/lib/theme';

interface ProgressBarProps {
  percent: number;
}

const BAR_HEIGHT = 8;
const FULL_PERCENT = 100;

export function ProgressBar({ percent }: ProgressBarProps) {
  const isOver = percent > FULL_PERCENT;
  const width = `${Math.max(0, Math.min(percent, FULL_PERCENT))}%` as const;

  return (
    <View style={styles.track}>
      <View style={[styles.fill, { width, backgroundColor: isOver ? colors.danger : colors.success }]} />
    </View>
  );
}

const styles = StyleSheet.create({
  track: { height: BAR_HEIGHT, borderRadius: radius.md, backgroundColor: colors.track, overflow: 'hidden' },
  fill: { height: BAR_HEIGHT },
});
