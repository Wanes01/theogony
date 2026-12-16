import type { ComponentProps } from "react";

type CardProps = ComponentProps<"div">;

export default function Card({ className = "", ...props }: CardProps) {
  return (
    <div
      {...props}
      className={`flex flex-col transition-colors rounded-lg border border-zinc-300 bg-white font-medium shadow-sm px-2 py-1 ${className}`}
    />
  );
}
