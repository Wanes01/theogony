import type { PanelView } from "@core/domain/panel/types";
import type { ReactNode } from "react";
import EmptyPanel from "@components/panels/Empty";
import DocumentPanel from "@components/panels/Document";
import type { ListItem } from "@components/ui/lists/types";
import { Icons } from "@icons";

export const emptyPanelListItems: Record<PanelView["type"], ListItem> = {
  empty: {
    id: "empty",
    label: "Empty Panel",
    description: "An empty panel",
    icon: Icons.Plus,
    onSelect: () => {},
  },
  document: {
    id: "document",
    label: "Document Panel",
    description: "A document panel",
    icon: Icons.Plus,
    onSelect: () => {},
  },
  image: {
    id: "image",
    label: "Image Panel",
    description: "An image panel",
    icon: Icons.Plus,
    onSelect: () => {},
  },
  timeline: {
    id: "timeline",
    label: "Timeline Panel",
    description: "A timeline panel",
    icon: Icons.Plus,
    onSelect: () => {},
  },
  graph: {
    id: "graph",
    label: "Graph Panel",
    description: "A graph panel",
    icon: Icons.Plus,
    onSelect: () => {},
  },
  map: {
    id: "map",
    label: "Map Panel",
    description: "A map panel",
    icon: Icons.Plus,
    onSelect: () => {},
  },
};

export function getPanelRenderableContent(view: PanelView): ReactNode {
  switch (view.type) {
    case "empty":
      return <EmptyPanel />;
    case "document":
      return <DocumentPanel />;
  }
}
