/**
 * PressureNext — canonical "pressure_next" section of a SecondLookOwnerReportV1.
 * Section heading: "Where pressure is most likely to show up next"
 */
import { StyleSheet, Text, View } from 'react-native';

import { ReportSectionCard } from '@/src/components/cards/report-section-card';
import { appIcons } from '@/src/theme/icons';
import { tokens } from '@/src/theme/tokens';
import type { SecondLookPressureScenario, SecondLookPressureScenarioSection } from '@/src/types/report';

type Props = {
  section: SecondLookPressureScenarioSection;
};

export function PressureNext({ section }: Props) {
  return (
    <ReportSectionCard
      title="Where pressure is most likely to show up next"
      iconName={appIcons.reports.pressureNext}
      description="Likely next pressure scenarios grounded in retained signals and patterns."
    >
      {section.cards.length > 0 ? (
        section.cards.map((card) => <ScenarioCard key={card.id} card={card} />)
      ) : (
        <Text style={styles.fallback}>
          {section.fallback_note ??
            'This run does not retain enough evidence to name the next pressure path with confidence.'}
        </Text>
      )}
    </ReportSectionCard>
  );
}

function ScenarioCard({ card }: { card: SecondLookPressureScenario }) {
  return (
    <View style={styles.card}>
      <View style={styles.cardHeader}>
        <Text style={styles.headline}>{card.headline}</Text>
        <Text style={styles.likelihoodLabel}>{card.likelihood_label}</Text>
      </View>
      <Text style={styles.pattern}>{card.likely_pattern}</Text>
      <DetailRow label="Why it keeps happening" value={card.why_it_keeps_happening} />
      <DetailRow label="Owner cost" value={card.owner_cost} />
      <DetailRow label="What changes if fixed" value={card.what_changes_if_fixed} />
    </View>
  );
}

function DetailRow({ label, value }: { label: string; value: string }) {
  return (
    <View style={styles.detailRow}>
      <Text style={styles.detailLabel}>{label}</Text>
      <Text style={styles.detailValue}>{value}</Text>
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
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    gap: tokens.spacing.sm,
  },
  headline: {
    flex: 1,
    color: tokens.colors.ink,
    fontSize: tokens.typography.cardTitle,
    fontWeight: tokens.typography.weight.bold,
    lineHeight: tokens.typography.lineHeight.body,
  },
  likelihoodLabel: {
    color: tokens.colors.muted,
    fontSize: tokens.typography.detail,
    fontWeight: tokens.typography.weight.semibold,
  },
  pattern: {
    color: tokens.colors.inkSoft,
    fontSize: tokens.typography.body,
    lineHeight: tokens.typography.lineHeight.body,
  },
  detailRow: {
    gap: 2,
  },
  detailLabel: {
    color: tokens.colors.muted,
    fontSize: tokens.typography.detail,
    fontWeight: tokens.typography.weight.semibold,
  },
  detailValue: {
    color: tokens.colors.inkSoft,
    fontSize: tokens.typography.detail,
    lineHeight: tokens.typography.lineHeight.tight,
  },
  fallback: {
    color: tokens.colors.muted,
    fontSize: tokens.typography.detail,
    lineHeight: tokens.typography.lineHeight.body,
  },
});
