import { Bell, Check } from "lucide-react";
import EmptyState from "./EmptyState";
import { Button, Card } from "../ui";

export default function NotificationsPanel({ user, notifications, busy, onMark }) {
  return (
    <Card className="p-5">
      <div className="mb-4 flex items-center justify-between">
        <h2 className="font-serif text-xl font-semibold">Notifications</h2>
        <span className="rounded-full bg-primary/10 px-2 py-1 text-xs text-primary">
          {notifications.unreadCount || 0} unread
        </span>
      </div>

      {!user ? (
        <EmptyState icon={Bell} title="Login required" description="Booking and system updates appear here." />
      ) : notifications.notifications?.length ? (
        <div className="max-h-80 space-y-2 overflow-y-auto pr-1">
          {notifications.notifications.map((note) => (
            <div key={note._id} className="rounded-xl border border-border bg-background/60 p-3">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="text-sm font-medium">{note.title}</p>
                  <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                    {note.message}
                  </p>
                </div>
                {!note.isRead && (
                  <Button
                    variant="secondary"
                    className="h-8 w-8 shrink-0 p-0"
                    busy={busy === `note-${note._id}`}
                    onClick={() => onMark(note._id)}
                    title="Mark read"
                  >
                    <Check className="h-4 w-4" />
                  </Button>
                )}
              </div>
            </div>
          ))}
        </div>
      ) : (
        <EmptyState icon={Bell} title="No notifications" description="Nothing new yet." />
      )}
    </Card>
  );
}
