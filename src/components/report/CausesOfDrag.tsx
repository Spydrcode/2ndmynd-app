/**
 * CausesOfDrag — canonical "causes_of_drag" section of a SecondLookOwnerReportV1.
 * Section heading: "What is causing the drag"
 */
import { StyleSheet, Text, View } from 'react-native';

import { ReportSectionCard } from '@/src/components/cards/report-section-card';
import { appIcons } from '@/src/theme/icons';
import { tokens } from '@/src/theme/tokens';
import type { SecondLookCauseOfDragSection, SecondLookTensionSignal } from '@/src/types/report';

type Props = {
  section: SecondLookCauseOfDragSection;
};

export function CausesOfDrag({ section }: Props) {
  return (
    <ReportSectionCard
      title="What is causing the drag"
      iconName={appIcons.reports.causesOfDrag}
      description="Owner-readable signals and friction indicators tied to real operating artifacts."
    >
      {section.items.length > 0 ? (
        section.items.map((item) => <TensionSignalCard key={item.id} item={item} />)
      ) : (
        <Text style={styles.fallback}>
          {section.fallback_note ??
            'This run does not retain enough friction evidence to name the drag clearly.'}
        </Text>
      )}
    </ReportSectionCard>
  );
}

function TensionSignalCard({ item }: { item: SecondLookTensionSignal }) {
  return (
    <View style={styles.card}>
      <Text style={styles.headline}>{item.headline}</Text>
      <Text style={styles.signal}>{item.signal}</Text>
      {item.evidence.length > 0 ? (
        <View style={styles.evidenceBlock}>
          {item.evidence.map((e, idx) => (
            <Text key={idx} style={styles.evidenceItem}>
              {e}
            </Text>
          ))}
        </View>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    gap: 8,
    borderWidth: 1,
    borderColor: tokens.colors.border,
    borderRadius: tokens.radius.md,
    backgroundColor: tokens.colors.surfaceMuted,
    padding: tokens.spacing.md,
  },
  headline: {
    color: tokens.colors.ink,
    fontSize: tokens.typography.cardTitle,
    fontWeight: tokens.typography.weight.bold,
    lineHeight: tokens.typography.lineHeight.body,
  },
  signal: {
    color: tokens.colors.inkSoft,
    fontSize: tokens.typography.body,
    lineHeight: tokens.typography.lineHeight.body,
  },
  evidenceBlock: {
    gap: 4,
    borderLeftWidth: 2,
    borderLeftColor: tokens.colors.border,
    paddingLeft: tokens.spacing.md,
  },
  evidenceItem: {
    color: tokens.colors.muted,
    fontSize: tokens.typography.detail,
    lineHeight: tokens.typography.lineHeight.tight,
  },
  fallback: {
    color: tokens.colors.muted,
    fontSize: tokens.typography.detail,
    lineHeight: tokens.typography.lineHeight.body,
  },
});
