import { cn } from "../../lib/utils";

export default function Select({ className, ...props }) {
  return (
    <select
      className={cn(
        "h-11 w-full rounded-xl border border-input bg-card px-3 text-sm outline-none transition focus:border-ring focus:ring-2 focus:ring-ring/15",
        className,
      )}
      {...props}
    />
  );
}
