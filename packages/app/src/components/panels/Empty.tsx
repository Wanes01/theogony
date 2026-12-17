import List from "@components/ui/lists/List";
import { emptyPanelListItems } from "@components/panels";

export default function EmptyPanel() {
  return (
    <div className="flex flex-col justify-center items-center h-full gap-3">
      <h2 className="text-2xl font-bold text-center">
        What should this panel display?
      </h2>
      <List items={Object.values(emptyPanelListItems)} />
    </div>
  );
}
