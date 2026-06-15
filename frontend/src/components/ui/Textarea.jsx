import { cn } from "../../lib/utils";

export default function Textarea({ className, ...props }) {
  return (
    <textarea
      className={cn(
        "min-h-28 w-full resize-y rounded-xl border border-input bg-card px-3 py-2 text-sm outline-none transition placeholder:text-muted-foreground focus:border-ring focus:ring-2 focus:ring-ring/15",
        className,
      )}
      {...props}
    />
  );
}
