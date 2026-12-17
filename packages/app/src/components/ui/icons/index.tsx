import type { Icon } from "./types";
import { twMerge } from "tailwind-merge";
import Plus from "@assets/icons/plus.svg?react";
import Cross from "@assets/icons/cross.svg?react";
import Document from "@assets/icons/document.svg?react";
import Timeline from "@assets/icons/timeline.svg?react";
import Graph from "@assets/icons/graph.svg?react";
import Map from "@assets/icons/map.svg?react";

/**
 * Decorates an `Icon` component by applying a default styling on it.
 *
 * @param MyIcon the icon component to decorate
 * @returns the decorated icon
 */
function withDefaults(MyIcon: Icon): Icon {
  return ({ className, ...props }) => (
    <MyIcon className={twMerge("h-5 w-5", className)} {...props} />
  );
}

/**
 * Centralized `Icon` wrapper. Access different icons as
 * this object properties.
 */
export const Icons = {
  Plus: withDefaults(Plus),
  Cross: withDefaults(Cross),
  Document: withDefaults(Document),
  Timeline: withDefaults(Timeline),
  Graph: withDefaults(Graph),
  Map: withDefaults(Map),
} satisfies Record<string, Icon>;

export type IconName = keyof typeof Icons;
