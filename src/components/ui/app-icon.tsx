import { Ionicons } from '@expo/vector-icons';

import type { AppIconName } from '@/src/theme/icons';

type AppIconProps = {
  name: AppIconName;
  size?: number;
  color: string;
};

export function AppIcon({ name, size = 20, color }: AppIconProps) {
  return <Ionicons color={color} name={name} size={size} />;
}
