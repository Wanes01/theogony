import List from "@components/ui/lists/List";
import { emptyPanelListItems } from "@components/panels";
import { useTranslation } from "react-i18next";
import type { ListItem } from "@components/ui/lists/types";

export default function EmptyPanel() {
  const { t } = useTranslation("panels");
  const items: ListItem[] = Object.values(emptyPanelListItems).map((item) => ({
    ...item,
    label: t(`emptySelection.${item.id}.label`),
    description: t(`emptySelection.${item.id}.description`),
  }));
  return (
    <div className="flex flex-col justify-center items-center h-full gap-3">
      <h2 className="text-2xl font-bold text-center">
        {t("emptySelection.selectionTitle")}
      </h2>
      <List items={items} />
    </div>
  );
}
