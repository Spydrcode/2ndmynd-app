/**
 * NextStep — canonical "cta" section of a SecondLookOwnerReportV1.
 * Section heading: "Next step"
 *
 * Calm bridge into deeper analysis. No urgency tactics.
 */
import { StyleSheet, Text, View } from 'react-native';

import { ReportSectionCard } from '@/src/components/cards/report-section-card';
import { ActionButton } from '@/src/components/forms/action-button';
import { appIcons } from '@/src/theme/icons';
import { tokens } from '@/src/theme/tokens';
import type { SecondLookCtaSection } from '@/src/types/report';

type Props = {
  section: SecondLookCtaSection;
  onPress?: (path: string) => void;
};

export function NextStep({ section, onPress }: Props) {
  return (
    <ReportSectionCard
      title="Next step"
      iconName={appIcons.reports.cta}
      description={section.bridge}
    >
      <ActionButton
        label={section.cta_label}
        onPress={() => onPress?.(section.cta_path)}
      />
      {section.note ? (
        <View style={styles.noteBlock}>
          <Text style={styles.note}>{section.note}</Text>
        </View>
      ) : null}
    </ReportSectionCard>
  );
}

const styles = StyleSheet.create({
  noteBlock: {
    borderLeftWidth: 2,
    borderLeftColor: tokens.colors.border,
    paddingLeft: tokens.spacing.md,
  },
  note: {
    color: tokens.colors.muted,
    fontSize: tokens.typography.detail,
    lineHeight: tokens.typography.lineHeight.body,
  },
});
