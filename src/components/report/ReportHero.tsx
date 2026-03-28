/**
 * ReportHero — canonical "hero" section of a SecondLookOwnerReportV1.
 * Mirrors the hero section rendered by SecondLookOwnerReportDisplay in the workspace.
 * Section heading: "Preliminary advisory snapshot"
 */
import { StyleSheet, Text, View } from 'react-native';

import { ReportSectionCard } from '@/src/components/cards/report-section-card';
import { appIcons } from '@/src/theme/icons';
import { tokens } from '@/src/theme/tokens';
import type { SecondLookHeroSection } from '@/src/types/report';

type Props = {
  hero: SecondLookHeroSection;
};

export function ReportHero({ hero }: Props) {
  return (
    <ReportSectionCard
      title="Preliminary advisory snapshot"
      iconName={appIcons.reports.hero}
      description={hero.framing}
    >
      <View style={styles.glanceBlock}>
        <GlanceRow label="Primary pressure" value={hero.at_a_glance.primary_pressure} />
        <GlanceRow
          label="What it likely means now"
          value={hero.at_a_glance.what_it_likely_means_now}
        />
        <GlanceRow label="Focus first" value={hero.at_a_glance.focus_first} />
        <GlanceRow label="Confidence" value={hero.at_a_glance.confidence_label} />
      </View>
    </ReportSectionCard>
  );
}

function GlanceRow({ label, value }: { label: string; value: string }) {
  return (
    <View style={styles.row}>
      <Text style={styles.label}>{label}</Text>
      <Text style={styles.value}>{value}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  glanceBlock: {
    gap: tokens.spacing.sm,
  },
  row: {
    gap: 4,
  },
  label: {
    color: tokens.colors.muted,
    fontSize: tokens.typography.detail,
    fontWeight: tokens.typography.weight.semibold,
  },
  value: {
    color: tokens.colors.ink,
    fontSize: tokens.typography.body,
    lineHeight: tokens.typography.lineHeight.body,
  },
});
