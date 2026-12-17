import type { DocumentId, MapId } from "@core/ids";

/** The type of view that populates a `PanelNode` */
export type PanelView =
  | { type: "empty" }
  | { type: "document"; documentId: DocumentId }
  | { type: "image" }
  | { type: "timeline" }
  | { type: "graph" }
  | { type: "map"; mapId: MapId };
