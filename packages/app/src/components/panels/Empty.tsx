import { Icons } from "@components/ui/icons";
import List from "@components/ui/lists/List";
import type { ListItem } from "@components/ui/lists/types";

const selectablePanels: ListItem[] = [
  {
    id: "1",
    label: "First",
    description: "This is the first panel description! Such a panel!",
    icon: Icons.Plus,
    onSelect: () => console.log("First panel selected"),
  },
  {
    id: "2",
    label: "Second",
    description:
      "Second panel! Wow, I have never seen a panel like this before! This is indeed a remarkable panel! Amazing! A true masterpiece!",
    icon: Icons.Plus,
    onSelect: () => console.log("Second panel selected"),
  },
  {
    id: "3",
    label: "Third",
    description: "Third panel",
    icon: Icons.Plus,
    onSelect: () => console.log("Third panel selected"),
  },
];

export default function EmptyPanel() {
  return (
    <div className="flex flex-col justify-center items-center h-full gap-3">
      <h2 className="text-2xl font-bold text-center">
        What should this panel display?
      </h2>
      <List items={selectablePanels} />
    </div>
  );
}
