import { useCallback, useState } from "react";
import type { PanelNode } from "@core/domain/layout/types";
import { useLayoutActions } from "@components/layout/PanelLayout";
import Card from "@components/ui/cards/Card";
import type { MenuAction, MenuPosition } from "@components/menu/types";
import DropdownMenu from "@components/menu/DropdownMenu";
import { useTranslation } from "react-i18next";
import { getPanelRenderableContent } from "@components/panels";

interface PanelContainerProps {
  readonly panel: PanelNode;
}

/** A single panel (a leaf in a LayoutPanelTree) */
export function PanelContainer({ panel }: PanelContainerProps) {
  const [menuPosition, setMenuPosition] = useState<MenuPosition | null>(null);
  const closeMenu = useCallback(() => setMenuPosition(null), []);
  const { canSplit, split, deletePanel, isRoot } = useLayoutActions();

  const { t } = useTranslation("panelActions");

  const forbiddenRootActions: MenuAction[] = [
    {
      label: t("deletePanel"),
      onClick: () => deletePanel(panel.id),
    },
  ];

  const splitActions: MenuAction[] = [
    ...(canSplit(panel.id, "horizontal")
      ? [
          {
            label: t("splitVertically"),
            onClick: () => split(panel.id, "horizontal"),
          },
        ]
      : []),
    ...(canSplit(panel.id, "vertical")
      ? [
          {
            label: t("splitHorizontally"),
            onClick: () => split(panel.id, "vertical"),
          },
        ]
      : []),
  ];

  const panelMenuActions: MenuAction[] = [
    ...splitActions,
    ...(!isRoot(panel.id) ? forbiddenRootActions : []),
  ];

  return (
    <Card
      data-panel-id={panel.id}
      className="h-full"
      onContextMenu={(e) => {
        e.preventDefault();
        setMenuPosition({ x: e.clientX, y: e.clientY });
      }}
    >
      {getPanelRenderableContent(panel.view)}
      <DropdownMenu
        position={menuPosition}
        onClose={closeMenu}
        actions={panelMenuActions}
      />
    </Card>
  );
}
