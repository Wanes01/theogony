import type { CollectionId, DocumentId, EntityId, MapId } from "@core/ids";

/** The type of view that populates a `PanelNode` */
export type PanelView =
  | { type: "empty" }
  | { type: "document"; documentId: DocumentId }
  | { type: "entity"; entityId: EntityId }
  | { type: "collection"; collectionId: CollectionId }
  | { type: "gallery" }
  | { type: "documentIndex" } // TODO: make the document index a fixed panel?
  | { type: "timeline" }
  | { type: "graph" }
  | { type: "map"; mapId: MapId };
