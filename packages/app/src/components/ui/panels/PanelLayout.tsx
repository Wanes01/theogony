import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
} from "react";
import PanelLayoutTree from "@core/domain/layout/PanelLayoutTree";
import type { Axis } from "@core/domain/layout/types";
import { LayoutNodeView } from "./LayoutNodeView";
import type { GroupId, PanelId } from "@core/ids";

/** actions that can be performed on a LayoutNode */
interface LayoutActions {
  canSplit(id: PanelId, axis: Axis): boolean;
  split(id: PanelId, axis: Axis): void;
  resizeGroup(
    groupId: GroupId,
    sizes: Readonly<Record<PanelId | GroupId, number>>,
  ): void;
  deletePanel(id: PanelId): void;
  isRoot(id: PanelId | GroupId): boolean;
}

const LayoutActionsContext = createContext<LayoutActions | null>(null);

export function useLayoutActions(): LayoutActions {
  const ctx = useContext(LayoutActionsContext);
  if (!ctx)
    throw new Error("useLayoutActions must be used inside a <PanelLayout>");
  return ctx;
}

export default function PanelLayout() {
  const [tree, setTree] = useState(() => PanelLayoutTree());

  const canSplit = useCallback(
    (id: PanelId, axis: Axis) => tree.canSplitPanel(id, axis),
    [tree],
  );
  const split = useCallback(
    (id: PanelId, axis: Axis) => setTree((t) => t.splitPanel(id, axis)),
    [],
  );
  const resizeGroup = useCallback(
    (groupId: GroupId, sizes: Readonly<Record<string, number>>) =>
      setTree((t) => t.resizeGroup(groupId, sizes)),
    [],
  );
  const deletePanel = useCallback(
    (panelId: PanelId) => setTree((t) => t.removePanel(panelId)),
    [],
  );
  const isRoot = useCallback(
    (id: PanelId | GroupId) => tree.isRoot(id),
    [tree],
  );

  const actions = useMemo(
    () => ({ canSplit, split, resizeGroup, deletePanel, isRoot }),
    [canSplit, split, resizeGroup, deletePanel, isRoot],
  );

  return (
    <LayoutActionsContext.Provider value={actions}>
      <LayoutNodeView node={tree.toJSON()} />
    </LayoutActionsContext.Provider>
  );
}
