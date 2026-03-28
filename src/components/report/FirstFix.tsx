/**
 * FirstFix — canonical "first_fix" section of a SecondLookOwnerReportV1.
 * Section heading: "First fix"
 */
import { StyleSheet, Text, View } from 'react-native';

import { ReportSectionCard } from '@/src/components/cards/report-section-card';
import { appIcons } from '@/src/theme/icons';
import { tokens } from '@/src/theme/tokens';
import type { SecondLookFirstFixSection } from '@/src/types/report';

type Props = {
  section: SecondLookFirstFixSection;
};

export function FirstFix({ section }: Props) {
  if (section.fallback_note && section.how_to_start.length === 0) {
    return (
      <ReportSectionCard
        title="First fix"
        iconName={appIcons.reports.firstFix}
        description="One practical next move, why it comes first, and how to start."
      >
        <Text style={styles.fallback}>{section.fallback_note}</Text>
      </ReportSectionCard>
    );
  }

  return (
    <ReportSectionCard
      title="First fix"
      iconName={appIcons.reports.firstFix}
      description="One practical next move, why it comes first, and how to start."
    >
      <Text style={styles.title}>{section.title}</Text>
      <Text style={styles.body}>{section.why_this_first}</Text>

      {section.how_to_start.length > 0 ? (
        <View style={styles.stepsBlock}>
          <Text style={styles.stepLabel}>How to start</Text>
          {section.how_to_start.map((step, idx) => (
            <View key={idx} style={styles.step}>
              <Text style={styles.stepNumber}>{idx + 1}</Text>
              <Text style={styles.stepText}>{step}</Text>
            </View>
          ))}
        </View>
      ) : null}

      {section.what_to_watch ? (
        <View style={styles.metaRow}>
          <Text style={styles.metaLabel}>What to watch</Text>
          <Text style={styles.metaValue}>{section.what_to_watch}</Text>
        </View>
      ) : null}

      {section.after_in_place ? (
        <View style={styles.metaRow}>
          <Text style={styles.metaLabel}>After in place</Text>
          <Text style={styles.metaValue}>{section.after_in_place}</Text>
        </View>
      ) : null}
    </ReportSectionCard>
  );
}

const styles = StyleSheet.create({
  title: {
    color: tokens.colors.ink,
    fontSize: tokens.typography.bodyLarge,
    fontWeight: tokens.typography.weight.bold,
    lineHeight: tokens.typography.lineHeight.body,
  },
  body: {
    color: tokens.colors.inkSoft,
    fontSize: tokens.typography.body,
    lineHeight: tokens.typography.lineHeight.roomy,
  },
  stepsBlock: {
    gap: 8,
  },
  stepLabel: {
    color: tokens.colors.muted,
    fontSize: tokens.typography.detail,
    fontWeight: tokens.typography.weight.semibold,
  },
  step: {
    flexDirection: 'row',
    gap: tokens.spacing.sm,
    alignItems: 'flex-start',
  },
  stepNumber: {
    width: 20,
    color: tokens.colors.accent,
    fontSize: tokens.typography.body,
    fontWeight: tokens.typography.weight.bold,
  },
  stepText: {
    flex: 1,
    color: tokens.colors.ink,
    fontSize: tokens.typography.body,
    lineHeight: tokens.typography.lineHeight.body,
  },
  metaRow: {
    gap: 4,
  },
  metaLabel: {
    color: tokens.colors.muted,
    fontSize: tokens.typography.detail,
    fontWeight: tokens.typography.weight.semibold,
  },
  metaValue: {
    color: tokens.colors.inkSoft,
    fontSize: tokens.typography.body,
    lineHeight: tokens.typography.lineHeight.body,
  },
  fallback: {
    color: tokens.colors.muted,
    fontSize: tokens.typography.detail,
    lineHeight: tokens.typography.lineHeight.body,
  },
});
