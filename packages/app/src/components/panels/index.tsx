import type { PanelView } from "@core/domain/panel/types";
import type { ReactNode } from "react";
import EmptyPanel from "@components/panels/Empty";
import DocumentPanel from "@components/panels/Document";
import type { ListItem } from "@components/ui/lists/types";
import { Icons } from "@icons";

type DisplayablePanelType = Exclude<PanelView["type"], "empty">;

export const emptyPanelListItems: Record<DisplayablePanelType, ListItem> = {
  document: {
    id: "document",
    label: "Documento",
    description: "Crea un nuovo documento o modificane uno esistente.",
    icon: Icons.Document,
    onSelect: () => {},
  },
  timeline: {
    id: "timeline",
    label: "Linea temporale",
    description:
      "Visualizza la linea temporale della tua storia in base agli eventi avvenuti.",
    icon: Icons.Timeline,
    onSelect: () => {},
  },
  graph: {
    id: "graph",
    label: "Grafico",
    description:
      "Visualizza tutti i collegamenti e riferimenti presenti tra i documenti della tua storia.",
    icon: Icons.Graph,
    onSelect: () => {},
  },
  map: {
    id: "map",
    label: "Mappa",
    description: "Crea o modifica una mappa in cui si svolge la tua storia.",
    icon: Icons.Map,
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
