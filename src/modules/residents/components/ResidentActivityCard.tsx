import { useMemo } from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { formatDateTime, formatQuantity } from '@/lib/format';
import { fontSize, radius, spacing, useThemeColors } from '@/lib/theme';
import type { ThemeColors } from '@/lib/theme';
import type { ResidentActivity } from '@/modules/residents/interfaces/resident.interface';

interface ResidentActivityCardProps {
  activity: ResidentActivity;
}

export function ResidentActivityCard({ activity }: ResidentActivityCardProps) {
  const colors = useThemeColors();
  const styles = useMemo(() => createStyles(colors), [colors]);
  return (
    <View style={styles.card}>
      <Text style={styles.caption}>{activity.project.name}</Text>
      <Text style={styles.title}>{activity.budgetItem.description}</Text>
      <Text>{formatQuantity(activity.quantity)} {activity.budgetItem.unit}</Text>
      {activity.notes && <Text>{activity.notes}</Text>}
      <Text style={styles.caption}>{formatDateTime(activity.recordedAt)}</Text>
    </View>
  );
}

function createStyles(colors: ThemeColors) {
  return StyleSheet.create({
  card: { padding: spacing.md, gap: spacing.xs, borderWidth: 1, borderColor: colors.border, borderRadius: radius.md },
  title: { fontWeight: '600' , color: colors.text},
  caption: { color: colors.muted, fontSize: fontSize.caption },
});
}
