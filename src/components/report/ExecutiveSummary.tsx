/**
 * ExecutiveSummary — canonical "executive_summary" section of a SecondLookOwnerReportV1.
 * Section heading: "Executive summary"
 */
import { StyleSheet, Text, View } from 'react-native';

import { ReportSectionCard } from '@/src/components/cards/report-section-card';
import { appIcons } from '@/src/theme/icons';
import { tokens } from '@/src/theme/tokens';
import type { SecondLookExecutiveSummarySection } from '@/src/types/report';

type Props = {
  section: SecondLookExecutiveSummarySection;
};

export function ExecutiveSummary({ section }: Props) {
  return (
    <ReportSectionCard
      title="Executive summary"
      iconName={appIcons.reports.executiveSummary}
      description="The main pressure, what it likely means now, and what deserves attention first."
    >
      <Text style={styles.lead}>{section.pressure_summary}</Text>
      <Text style={styles.body}>{section.meaning_now}</Text>

      {section.focus_first.length > 0 ? (
        <View style={styles.focusBlock}>
          <Text style={styles.listLabel}>Focus first</Text>
          {section.focus_first.map((item, idx) => (
            <Text key={idx} style={styles.listItem}>
              {item}
            </Text>
          ))}
        </View>
      ) : null}

      {section.boundaries && section.boundaries.length > 0 ? (
        <View style={styles.boundaryBlock}>
          {section.boundaries.map((b, idx) => (
            <Text key={idx} style={styles.boundaryText}>
              {b}
            </Text>
          ))}
        </View>
      ) : null}
    </ReportSectionCard>
  );
}

const styles = StyleSheet.create({
  lead: {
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
  focusBlock: {
    gap: 6,
  },
  listLabel: {
    color: tokens.colors.muted,
    fontSize: tokens.typography.detail,
    fontWeight: tokens.typography.weight.semibold,
  },
  listItem: {
    color: tokens.colors.ink,
    fontSize: tokens.typography.body,
    lineHeight: tokens.typography.lineHeight.body,
  },
  boundaryBlock: {
    gap: 6,
    borderLeftWidth: 2,
    borderLeftColor: tokens.colors.border,
    paddingLeft: tokens.spacing.md,
  },
  boundaryText: {
    color: tokens.colors.muted,
    fontSize: tokens.typography.detail,
    lineHeight: tokens.typography.lineHeight.tight,
  },
});
