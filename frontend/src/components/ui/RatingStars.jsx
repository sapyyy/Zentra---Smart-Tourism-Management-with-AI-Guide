import { Star } from "lucide-react";
import { cn } from "../../lib/utils";

export default function RatingStars({ value = 0, onChange, size = "md", readOnly = false }) {
  const iconClass = size === "sm" ? "h-4 w-4" : "h-6 w-6";

  return (
    <div className="flex items-center gap-1">
      {[1, 2, 3, 4, 5].map((rating) => {
        const filled = rating <= Number(value || 0);
        return (
          <button
            key={rating}
            type="button"
            disabled={readOnly}
            onClick={() => onChange?.(rating)}
            className={cn(
              "rounded-md transition focus:outline-none focus:ring-2 focus:ring-ring/30 disabled:cursor-default",
              !readOnly && "hover:scale-110",
            )}
            title={`${rating} star${rating > 1 ? "s" : ""}`}
          >
            <Star
              className={cn(
                iconClass,
                filled ? "fill-accent text-accent" : "text-muted-foreground/40",
              )}
            />
          </button>
        );
      })}
    </div>
  );
}
