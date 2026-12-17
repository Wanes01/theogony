import { useEffect, useLayoutEffect, useRef, useState } from "react";
import {
  FloatingFocusManager,
  FloatingPortal,
  autoUpdate,
  flip,
  shift,
  useDismiss,
  useFloating,
  useInteractions,
  useListNavigation,
  useRole,
} from "@floating-ui/react";
import type { MenuAction, MenuPosition } from "./types";

interface DropdownMenuProps {
  /** where the menu opens; `null` keeps it closed */
  readonly position: MenuPosition | null;
  readonly onClose: () => void;
  readonly actions: readonly MenuAction[];
  readonly className?: string;
}

/** a menu rendered on the overlay layer (outside the page flow), anchored to a viewport point */
export default function DropdownMenu({
  position,
  ...props
}: DropdownMenuProps) {
  if (!position) return null;
  return <OpenMenu position={position} {...props} />;
}

function OpenMenu({
  position,
  onClose,
  actions,
  className = "",
}: DropdownMenuProps & { readonly position: MenuPosition }) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const itemsRef = useRef<(HTMLElement | null)[]>([]);

  const { refs, floatingStyles, context } = useFloating({
    open: true,
    onOpenChange: (open) => {
      if (!open) onClose();
    },
    placement: "right-start",
    strategy: "fixed",
    transform: false,
    middleware: [
      flip({ fallbackPlacements: ["left-start"] }),
      shift({ padding: 8 }),
    ],
    whileElementsMounted: autoUpdate,
  });

  useLayoutEffect(() => {
    const { x, y } = position;
    refs.setPositionReference({
      getBoundingClientRect: () => ({
        x,
        y,
        left: x,
        top: y,
        right: x,
        bottom: y,
        width: 0,
        height: 0,
      }),
    });
  }, [position, refs]);

  // the anchor point does not follow the page, so the menu closes instead of drifting
  useEffect(() => {
    const onScroll = (e: Event) => {
      if (!refs.floating.current?.contains(e.target as Node)) onClose();
    };
    window.addEventListener("scroll", onScroll, true);
    window.addEventListener("resize", onClose);
    return () => {
      window.removeEventListener("scroll", onScroll, true);
      window.removeEventListener("resize", onClose);
    };
  }, [onClose, refs.floating]);

  const { getFloatingProps, getItemProps } = useInteractions([
    useDismiss(context),
    useRole(context, { role: "menu" }),
    useListNavigation(context, {
      listRef: itemsRef,
      activeIndex,
      onNavigate: setActiveIndex,
      loop: true,
    }),
  ]);

  return (
    <FloatingPortal>
      <FloatingFocusManager
        context={context}
        modal={false}
        initialFocus={refs.floating}
      >
        <ul
          ref={refs.setFloating}
          style={floatingStyles}
          className={`z-50 w-max flex flex-col gap-1 p-1 min-w-40 rounded-lg border border-gray-200 bg-white shadow-lg outline-none ${className}`}
          {...getFloatingProps({
            // the portal still bubbles React events to the opener: keep them here
            onContextMenu: (e) => {
              e.preventDefault();
              e.stopPropagation();
            },
          })}
        >
          {actions.map((action, index) => (
            <li
              key={action.label}
              role="none"
              className="border rounded-lg border-gray-200 overflow-hidden"
            >
              <button
                type="button"
                role="menuitem"
                tabIndex={activeIndex === index ? 0 : -1}
                ref={(node) => {
                  itemsRef.current[index] = node;
                }}
                className="cursor-pointer w-full px-3 py-2 text-left text-sm outline-none hover:bg-gray-100 focus:bg-gray-100 transition-all"
                {...getItemProps({
                  onClick: () => {
                    action.onClick();
                    onClose();
                  },
                })}
              >
                {action.label}
              </button>
            </li>
          ))}
        </ul>
      </FloatingFocusManager>
    </FloatingPortal>
  );
}
