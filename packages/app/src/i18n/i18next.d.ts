import "i18next";
import workspace from "./locales/it/workspace.json";
import panelActions from "./locales/it/panelActions.json";

declare module "i18next" {
  interface CustomTypeOptions {
    // TODO: create a common NS for generic translations
    defaultNS: "common";
    resources: {
      workspace: typeof workspace;
      panelActions: typeof panelActions;
    };
  }
}
