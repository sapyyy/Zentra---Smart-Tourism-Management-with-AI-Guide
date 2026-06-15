import { motion } from "framer-motion";
import { AlertCircle, Bell, BookOpen, Check, Clock } from "lucide-react";
import EmptyState from "../components/common/EmptyState";
import PageHeader from "../components/common/PageHeader";
import { Button, Card } from "../components/ui";

const typeIcons = {
  booking: BookOpen,
  system: AlertCircle,
  reminder: Clock,
};

function formatDate(value) {
  if (!value) return "";
  return new Intl.DateTimeFormat("en-IN", {
    month: "short",
    day: "numeric",
    hour: "numeric",
    minute: "2-digit",
  }).format(new Date(value));
}

export default function Notifications({ user, notifications, busy, onMark }) {
  const list = Array.isArray(notifications?.notifications) ? notifications.notifications : [];
  const unread = notifications?.unreadCount || 0;

  return (
    <div>
      <PageHeader
        title="Notifications"
        subtitle={unread > 0 ? `${unread} unread` : "All caught up"}
      />

      <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6 lg:px-8">
        {!user ? (
          <EmptyState
            icon={Bell}
            title="Login required"
            description="Sign in to see booking, system, and reminder updates."
          />
        ) : list.length === 0 ? (
          <EmptyState icon={Bell} title="No notifications" description="You're all caught up." />
        ) : (
          <div className="space-y-2">
            {list.map((notification, index) => {
              const Icon = typeIcons[notification.type] || Bell;
              return (
                <motion.div
                  key={notification._id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.03 }}
                >
                  <Card
                    className={`border-0 p-4 shadow-sm transition-colors ${
                      !notification.isRead ? "bg-primary/5" : ""
                    }`}
                  >
                    <div className="flex items-start gap-3">
                      <div
                        className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg ${
                          !notification.isRead ? "bg-primary/10" : "bg-muted"
                        }`}
                      >
                        <Icon
                          className={`h-4 w-4 ${
                            !notification.isRead
                              ? "text-primary"
                              : "text-muted-foreground"
                          }`}
                        />
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center gap-2">
                          <p
                            className={`text-sm ${
                              !notification.isRead ? "font-semibold" : "font-medium"
                            }`}
                          >
                            {notification.title}
                          </p>
                          {!notification.isRead && (
                            <div className="h-2 w-2 shrink-0 rounded-full bg-primary" />
                          )}
                        </div>
                        <p className="mt-0.5 line-clamp-2 text-sm text-muted-foreground">
                          {notification.message}
                        </p>
                        <p className="mt-1 text-xs text-muted-foreground">
                          {formatDate(notification.createdAt)}
                        </p>
                      </div>
                      {!notification.isRead && (
                        <Button
                          variant="ghost"
                          className="h-9 w-9 shrink-0 p-0"
                          busy={busy === `note-${notification._id}`}
                          onClick={() => onMark(notification._id)}
                          title="Mark as read"
                        >
                          <Check className="h-4 w-4" />
                        </Button>
                      )}
                    </div>
                  </Card>
                </motion.div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
