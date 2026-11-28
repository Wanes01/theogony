import { v7 as uuidv7 } from "uuid";

const ID_PREFIXES = {
  panel: "panel",
  group: "group",
  workspace: "workspace",
  story: "story",
  document: "document",
  entity: "entity",
  collection: "collection",
  map: "map",
} as const;

type IdKind = keyof typeof ID_PREFIXES;

export type Id<K extends IdKind> = `${(typeof ID_PREFIXES)[K]}-${string}`;

export type PanelId = Id<"panel">;
export type GroupId = Id<"group">;
export type WorkspaceId = Id<"workspace">;
export type StoryId = Id<"story">;
export type DocumentId = Id<"document">;
export type EntityId = Id<"entity">;
export type CollectionId = Id<"collection">;
export type MapId = Id<"map">;

export const newId = <K extends IdKind>(kind: K): Id<K> =>
  `${ID_PREFIXES[kind]}-${uuidv7()}` as Id<K>;

/** Checks if is an id of a specified kind */
export const isId = <K extends IdKind>(
  kind: K,
  value: string,
): value is Id<K> => value.startsWith(`${ID_PREFIXES[kind]}-`);
