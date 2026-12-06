import type { PanelNode } from "@core/domain/layout/types";
import { useLayoutActions } from "@components/layout/PanelLayout";
import Card from "@components/ui/cards/Card";
import type { MenuAction } from "@components/menu/types";
import { usePopover } from "@components/menu/usePopover";
import DropdownMenu from "@components/menu/DropdownMenu";
import { useTranslation } from "react-i18next";
import { getPanelRenderableContent } from "@components/panels";

interface PanelContainerProps {
  readonly panel: PanelNode;
}

/** A single panel (a leaf in a LayoutPanelTree) */
export function PanelContainer({ panel }: PanelContainerProps) {
  const popover = usePopover();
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
    <Card ref={popover.ref} className="h-full">
      {getPanelRenderableContent(panel.view)}
      {/* Pop up menu */}
      <div
        className="flex h-full w-full flex-col"
        onContextMenu={(e) => {
          e.preventDefault();
          popover.openAt(e.clientX, e.clientY);
        }}
      ></div>
      <DropdownMenu
        open={popover.isOpen}
        onClose={popover.close}
        actions={panelMenuActions}
        position={popover.position}
      />
    </Card>
  );
}
