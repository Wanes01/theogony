import type { PanelView } from "@core/domain/panel/types";
import type { ReactNode } from "react";
import EmptyPanel from "@components/panels/Empty";
import DocumentPanel from "@components/panels/Document";

export function getPanelRenderableContent(view: PanelView): ReactNode {
  switch (view.type) {
    case "empty":
      return <EmptyPanel />;
    case "document":
      return <DocumentPanel />;
  }
}
