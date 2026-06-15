import { Link } from "react-router-dom";
import { Bot, Sparkles } from "lucide-react";

export default function FloatingAiButton() {
  return (
    <Link
      to="/ai-guide"
      className="fixed bottom-5 right-5 z-50 flex h-14 items-center gap-2 rounded-2xl bg-primary px-4 font-medium text-primary-foreground shadow-2xl shadow-primary/25 transition hover:-translate-y-0.5 hover:bg-primary/90"
      title="AI Travel Guide"
    >
      <span className="relative flex h-8 w-8 items-center justify-center rounded-xl bg-white/15">
        <Bot className="h-4 w-4" />
        <Sparkles className="absolute -right-1 -top-1 h-3 w-3" />
      </span>
      <span className="hidden sm:inline">AI Guide</span>
    </Link>
  );
}
