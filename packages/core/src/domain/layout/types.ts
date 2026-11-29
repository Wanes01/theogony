import type { GroupId, PanelId } from "@core/ids";
import type { PanelView } from "@core/domain/panel/types";

/** The axis followed by a `PanelGroup` */
export type Axis = "horizontal" | "vertical";

// -- Panel tree layout --
interface BaseNode {
  id: string;
  size: number;
}

/** A leaf in a `LayoutNode` tree */
export interface PanelNode extends BaseNode {
  kind: "panel";
  id: PanelId;
  view: PanelView;
  slavePanelId?: PanelId;
}

/** A father node (and never a leaf) in a `LayoutNode` tree */
export interface GroupNode extends BaseNode {
  kind: "group";
  id: GroupId;
  axis: Axis;
  /** At least two, as it would be a `PanelNode` otherwise */
  children: LayoutNode[];
}

export type LayoutNode = GroupNode | PanelNode;
