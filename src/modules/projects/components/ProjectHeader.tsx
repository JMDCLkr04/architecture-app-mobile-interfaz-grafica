import { Pressable, StyleSheet, Text, View } from 'react-native';

import { formatPercent } from '@/lib/format';
import { colors, fontSize, hitSlop, spacing } from '@/lib/theme';
import { ProgressBar } from '@/modules/progress/components/ProgressBar';

interface ProjectHeaderProps {
  name: string;
  location: string;
  progressPercent: number;
  onOpenInfo?: () => void;
}

export function ProjectHeader({ name, location, progressPercent, onOpenInfo }: ProjectHeaderProps) {
  return (
    <View style={styles.header}>
      <View style={styles.titleRow}>
        <View style={styles.titles}>
          <Text style={styles.name}>{name}</Text>
          <Text style={styles.location}>{location}</Text>
        </View>
        {onOpenInfo && (
          <Pressable onPress={onOpenInfo} hitSlop={hitSlop} accessibilityLabel="Información de la obra">
            <Text style={styles.menu}>⋯</Text>
          </Pressable>
        )}
      </View>
      <View style={styles.progressRow}>
        <View style={styles.bar}>
          <ProgressBar percent={progressPercent} />
        </View>
        <Text style={styles.percent}>{formatPercent(progressPercent)}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  header: { gap: spacing.md, paddingBottom: spacing.md },
  titleRow: { flexDirection: 'row', alignItems: 'flex-start', gap: spacing.md },
  titles: { flex: 1, gap: spacing.xs },
  name: { fontSize: fontSize.title, fontWeight: '600' },
  location: { color: colors.muted },
  menu: { fontSize: fontSize.title, fontWeight: '700', color: colors.muted },
  progressRow: { flexDirection: 'row', alignItems: 'center', gap: spacing.md },
  bar: { flex: 1 },
  percent: { fontSize: fontSize.section, fontWeight: '600' },
});
