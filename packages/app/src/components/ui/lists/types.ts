import type { Icon } from "../icons/types";

export interface ListItem {
  id: string;
  label: string;
  disabled?: boolean;
  description?: string;
  icon?: Icon;
  onSelect?: () => void;
}
