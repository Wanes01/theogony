import type { ListItem } from "@components/ui/lists/types";

interface ListProps {
  items: ListItem[];
}

export default function List({ items }: ListProps) {
  return (
    <ul className="flex flex-col gap-2 p-1 max-w-150 select-none">
      {items.map((item) => (
        <li
          key={item.id}
          onClick={item.disabled ? undefined : item.onSelect}
          aria-disabled={item.disabled}
          className={`
            group flex flex-row items-center gap-3
            rounded-xl border border-slate-200 bg-white
            px-4 py-2.5 shadow-sm
            transition-all duration-200 ease-out
            ${
              item.disabled
                ? "opacity-50 cursor-not-allowed"
                : `cursor-pointer
                 hover:-translate-y-0.5 hover:shadow-lg
                 hover:border-slate-300 hover:bg-slate-50
                 active:translate-y-0 active:shadow-sm`
            }
          `}
        >
          {item.icon && (
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-slate-100 text-slate-600 transition-colors duration-200 group-hover:bg-slate-200 group-hover:text-slate-800">
              <item.icon className="h-5 w-5" />
            </div>
          )}
          <div className="flex min-w-0 flex-col">
            <span className="font-medium text-slate-900">{item.label}</span>
            {item.description && (
              <span className="text-sm text-slate-500">{item.description}</span>
            )}
          </div>
        </li>
      ))}
    </ul>
  );
}
