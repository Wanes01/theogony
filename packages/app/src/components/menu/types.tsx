import type { Icon } from "@components/ui/icons/types";

/** a point in viewport coordinates */
export interface MenuPosition {
  readonly x: number;
  readonly y: number;
}

export interface MenuAction {
  readonly label: string;
  readonly onClick: () => void;
}

export interface IconMenuAction extends MenuAction {
  readonly icon: Icon;
  readonly showLabel?: boolean;
}
