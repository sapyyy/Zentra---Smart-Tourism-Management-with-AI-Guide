import Navbar from "./Navbar";
import { useLocation } from "react-router-dom";
import Toast from "../common/Toast";
import FloatingAiButton from "../common/FloatingAiButton";

export default function AppLayout({
  children,
  user,
  toast,
  notifications,
  theme,
  onToggleTheme,
}) {
  const location = useLocation();
  const fullWidthPages = ["/", "/sign-in", "/sign-out", "/notifications"];
  const isFullWidth = fullWidthPages.includes(location.pathname);
  const safeNotifications = notifications || { unreadCount: 0, notifications: [] };

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Toast toast={toast} />
      <Navbar
        user={user}
        unreadCount={safeNotifications.unreadCount}
        theme={theme}
        onToggleTheme={onToggleTheme}
      />
      <FloatingAiButton />
      {isFullWidth ? (
        <main>{children}</main>
      ) : (
        <main className="section-shell py-8">
          {children}
        </main>
      )}
    </div>
  );
}
