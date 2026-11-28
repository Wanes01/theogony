import { v7 as uuidv7 } from "uuid";

type IdPrefix = "panel" | "group" | "workspace";

export type PanelId = `panel-${string}`;
export type GroupId = `group-${string}`;
export type WorkspaceId = `workspace-${string}`;

export type StoryId = string;
export type DocumentId = string;
export type EntityId = string;
export type CollectionId = string;
export type MapId = string;

/** Generic utility to generate a unique id with a `prefix` */
export const newId = <P extends IdPrefix>(prefix: P): `${P}-${string}` =>
  `${prefix}-${uuidv7()}`;

export const newPanelId = () => newId("panel");
export const newGroupId = () => newId("group");
export const newWorkspaceId = () => newId("workspace");
