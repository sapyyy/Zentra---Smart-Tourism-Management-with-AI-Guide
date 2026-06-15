import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Bot,
  Loader2,
  Map,
  MessageSquare,
  Send,
  Sparkles,
  User,
} from "lucide-react";
import EmptyState from "../components/common/EmptyState";
import { Button, Card, Input, Textarea } from "../components/ui";

export default function AiGuide({
  user,
  busy,
  messages,
  itinerary,
  onChat,
  onItinerary,
  onSaveItinerary,
}) {
  const [tab, setTab] = useState("chat");

  return (
    <div className="mx-auto max-w-5xl px-0 py-2 sm:px-2">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        <div className="mb-8 text-center">
          <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/10">
            <Sparkles className="h-6 w-6 text-primary" />
          </div>
          <h1 className="font-serif text-3xl font-bold sm:text-4xl">
            AI Travel Guide
          </h1>
          <p className="mt-2 text-muted-foreground">
            Chat with Zentra or generate smart itineraries
          </p>
        </div>

        {!user ? (
          <EmptyState
            icon={Bot}
            title="Login required"
            description="Sign in to chat with the guide and generate itineraries."
          />
        ) : (
          <>
            <div className="mx-auto grid w-full max-w-sm grid-cols-2 rounded-xl bg-muted p-1">
              <button
                onClick={() => setTab("chat")}
                className={`flex h-10 items-center justify-center gap-2 rounded-lg text-sm font-medium transition ${
                  tab === "chat" ? "bg-card shadow-sm" : "text-muted-foreground"
                }`}
              >
                <MessageSquare className="h-4 w-4" />
                Chat
              </button>
              <button
                onClick={() => setTab("itinerary")}
                className={`flex h-10 items-center justify-center gap-2 rounded-lg text-sm font-medium transition ${
                  tab === "itinerary" ? "bg-card shadow-sm" : "text-muted-foreground"
                }`}
              >
                <Map className="h-4 w-4" />
                Itinerary
              </button>
            </div>

            <div className="mt-6">
              {tab === "chat" ? (
                <ChatTab messages={messages} busy={busy} onChat={onChat} />
              ) : (
                <ItineraryTab
                  busy={busy}
                  itinerary={itinerary}
                  onItinerary={onItinerary}
                  onSaveItinerary={onSaveItinerary}
                />
              )}
            </div>
          </>
        )}
      </motion.div>
    </div>
  );
}

function ChatTab({ messages, busy, onChat }) {
  const [input, setInput] = useState("");
  const bottomRef = useRef(null);
  const loading = busy === "chat";

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading]);

  async function send() {
    if (!input.trim() || loading) return;
    const next = input.trim();
    setInput("");
    await onChat(next);
  }

  return (
    <Card className="overflow-hidden border-0 shadow-lg">
      <div className="flex h-[500px] flex-col">
        <div className="flex-1 space-y-4 overflow-y-auto p-4 sm:p-6">
          {messages.length === 0 && (
            <div className="flex h-full flex-col items-center justify-center text-center text-muted-foreground">
              <Bot className="mb-3 h-12 w-12 opacity-30" />
              <p className="text-sm">
                Ask anything about destinations, travel tips, or planning.
              </p>
            </div>
          )}
          <AnimatePresence>
            {messages.map((message, index) => (
              <motion.div
                key={`${message.role}-${index}`}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className={`flex gap-3 ${message.role === "user" ? "justify-end" : ""}`}
              >
                {message.role === "assistant" && (
                  <BubbleIcon icon={Bot} tone="assistant" />
                )}
                <div
                  className={`max-w-[82%] rounded-2xl px-4 py-3 text-sm leading-relaxed ${
                    message.role === "user"
                      ? "bg-primary text-primary-foreground"
                      : "bg-muted text-foreground"
                  }`}
                >
                  {message.content}
                </div>
                {message.role === "user" && <BubbleIcon icon={User} tone="user" />}
              </motion.div>
            ))}
          </AnimatePresence>
          {loading && (
            <div className="flex items-center gap-3 text-sm text-muted-foreground">
              <BubbleIcon icon={Bot} tone="assistant" />
              <Loader2 className="h-4 w-4 animate-spin" />
              Zentra is thinking...
            </div>
          )}
          <div ref={bottomRef} />
        </div>

        <div className="border-t border-border p-4">
          <div className="flex gap-2">
            <Input
              value={input}
              onChange={(event) => setInput(event.target.value)}
              onKeyDown={(event) => {
                if (event.key === "Enter") {
                  event.preventDefault();
                  send();
                }
              }}
              placeholder="Ask about Kerala, Kashmir, Japan..."
            />
            <Button onClick={send} busy={loading} className="h-11 px-4">
              <Send className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </div>
    </Card>
  );
}

function ItineraryTab({ busy, itinerary, onItinerary, onSaveItinerary }) {
  const loading = busy === "itinerary";

  function submit(event) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    onItinerary({
      destination: form.get("destination")?.toString().trim(),
      days: Number(form.get("days") || 3),
      budget: form.get("budget")?.toString().trim(),
      interests: form.get("interests")?.toString().trim(),
    });
  }

  return (
    <div className="grid gap-5 lg:grid-cols-[360px_1fr]">
      <Card className="p-5 shadow-lg">
        <form onSubmit={submit} className="space-y-4">
          <div>
            <h2 className="font-serif text-2xl font-semibold">Trip brief</h2>
            <p className="mt-1 text-sm text-muted-foreground">
              Zentra returns a structured day-by-day plan.
            </p>
          </div>
          <Input name="destination" placeholder="Destination" required />
          <div className="grid grid-cols-2 gap-2">
            <Input name="days" type="number" min="1" placeholder="Days" required />
            <Input name="budget" placeholder="Budget" />
          </div>
          <Textarea name="interests" placeholder="Food, hikes, temples, beaches..." />
          <Button busy={loading} className="w-full">
            <Sparkles className="h-4 w-4" />
            Generate itinerary
          </Button>
          {itinerary.length > 0 && (
            <Button
              type="button"
              variant="outline"
              busy={busy === "save-itinerary"}
              onClick={onSaveItinerary}
              className="w-full"
            >
              Save itinerary
            </Button>
          )}
        </form>
      </Card>

      <Card className="min-h-[420px] p-5 shadow-lg">
        {itinerary.length === 0 ? (
          <div className="grid h-full place-items-center text-center text-muted-foreground">
            <div>
              <Map className="mx-auto mb-3 h-12 w-12 opacity-30" />
              <p className="text-sm">Your generated itinerary appears here.</p>
            </div>
          </div>
        ) : (
          <div className="space-y-3">
            {itinerary.map((day, index) => (
              <motion.div
                key={`${day.day}-${day.title}`}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.04 }}
                className="rounded-2xl bg-muted p-4"
              >
                <p className="font-semibold">
                  Day {day.day}: {day.title}
                </p>
                <ul className="mt-2 space-y-1 text-sm text-muted-foreground">
                  {day.activities?.map((activity) => (
                    <li key={activity}>{activity}</li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        )}
      </Card>
    </div>
  );
}

function BubbleIcon({ icon: Icon, tone }) {
  return (
    <div
      className={`mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg ${
        tone === "user" ? "bg-primary/15 text-primary" : "bg-muted text-primary"
      }`}
    >
      <Icon className="h-4 w-4" />
    </div>
  );
}
