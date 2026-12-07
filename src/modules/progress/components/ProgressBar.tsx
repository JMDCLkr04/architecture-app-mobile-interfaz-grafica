import { StyleSheet, View } from 'react-native';

import { colors, radius } from '@/lib/theme';
import { FULL_PROGRESS_PERCENT } from '@/modules/progress/constants/progress.constants';

interface ProgressBarProps {
  percent: number;
}

const BAR_HEIGHT = 8;

export function ProgressBar({ percent }: ProgressBarProps) {
  const isOver = percent > FULL_PROGRESS_PERCENT;
  const width = `${Math.max(0, Math.min(percent, FULL_PROGRESS_PERCENT))}%` as const;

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
