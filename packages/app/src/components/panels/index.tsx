import type { PanelView } from "@core/domain/panel/types";
import type { ReactNode } from "react";
import EmptyPanel from "@components/panels/Empty";
import DocumentPanel from "@components/panels/Document";
import type { ListItem } from "@components/ui/lists/types";
import { Icons } from "@icons";

type DisplayablePanelType = Exclude<PanelView["type"], "empty">;
type EmptyPanelListItem = Omit<ListItem, "label" | "description" | "id"> & {
  id: DisplayablePanelType;
};

export const emptyPanelListItems: EmptyPanelListItem[] = [
  {
    id: "document",
    icon: Icons.Document,
    onSelect: () => {},
  },
  {
    id: "timeline",
    icon: Icons.Timeline,
    onSelect: () => {},
  },
  {
    id: "graph",
    icon: Icons.Graph,
    onSelect: () => {},
  },
  {
    id: "map",
    icon: Icons.Map,
    onSelect: () => {},
  },
];

export function getPanelRenderableContent(view: PanelView): ReactNode {
  switch (view.type) {
    case "empty":
      return <EmptyPanel />;
    case "document":
      return <DocumentPanel />;
  }
}
