import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Link, NavLink } from "react-router-dom";
import { Bell, Compass, LogIn, LogOut, Menu, Moon, Sun, User, X } from "lucide-react";
import { navItems } from "../../lib/constants";
import { cn } from "../../lib/utils";
import Button from "../ui/Button";

export default function Navbar({ user, unreadCount = 0, theme, onToggleTheme }) {
  const [open, setOpen] = useState(false);
  const safeUser = user && typeof user === "object" ? user : null;
  const visibleItems = useMemo(
    () =>
      navItems.filter((item) => {
        if (!safeUser) {
          return ["/", "/destinations", "/packages", "/hotels", "/transport"].includes(
            item.path,
          );
        }
        if (item.path === "/dashboard") {
          return ["admin", "agency", "hotel-owner", "transport-owner"].includes(safeUser.role);
        }
        if (item.path === "/create") {
          return ["admin", "agency", "hotel-owner", "transport-owner"].includes(safeUser.role);
        }
        if (item.path === "/manage") {
          return ["agency", "hotel-owner", "transport-owner"].includes(safeUser.role);
        }
        return true;
      }),
    [safeUser],
  );

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/80 backdrop-blur-xl">
      <div className="section-shell flex h-16 items-center justify-between gap-4">
        <Link to="/" className="flex items-center gap-2">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary text-primary-foreground">
            <Compass className="h-4 w-4" />
          </div>
          <span className="font-serif text-xl font-bold">Zentra</span>
        </Link>

        <nav className="hidden items-center gap-1 lg:flex">
          {visibleItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) =>
                cn(
                  "flex h-10 items-center gap-2 rounded-xl px-3 text-sm font-medium transition",
                  isActive
                    ? "bg-primary text-primary-foreground"
                    : "text-muted-foreground hover:bg-secondary hover:text-foreground",
                )
              }
            >
              <item.icon className="h-4 w-4" />
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <button
            onClick={onToggleTheme}
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-border bg-card text-muted-foreground transition hover:text-foreground"
            title="Toggle dark mode"
          >
            {theme === "dark" ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>

          {safeUser && (
            <Link
            to="/notifications"
            className="relative flex h-10 w-10 items-center justify-center rounded-xl border border-border bg-card text-muted-foreground transition hover:text-foreground"
            title="Notifications"
          >
            <Bell className="h-4 w-4" />
            {unreadCount > 0 && (
              <span className="absolute -right-1 -top-1 grid h-5 min-w-5 place-items-center rounded-full bg-primary px-1 text-[10px] font-semibold text-primary-foreground">
                {unreadCount}
              </span>
            )}
            </Link>
          )}

          {safeUser ? (
            <Link to="/profile" className="hidden md:block">
              <div
                className="flex h-10 w-10 items-center justify-center overflow-hidden rounded-xl border border-border bg-card text-muted-foreground transition hover:text-foreground"
                title={safeUser.firstName || safeUser.email || "Account"}
              >
                {safeUser.profilePicture ? (
                  <img
                    src={safeUser.profilePicture}
                    alt={safeUser.firstName || "User"}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <User className="h-4 w-4" />
                )}
              </div>
            </Link>
          ) : (
            <Link to="/sign-in" className="hidden sm:block">
              <Button className="h-10 px-3 sm:px-4">
                <LogIn className="h-4 w-4" />
                Sign in
              </Button>
            </Link>
          )}

          <button
            onClick={() => setOpen((current) => !current)}
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-border bg-card text-foreground lg:hidden"
            title="Menu"
          >
            {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden border-t border-border bg-background lg:hidden"
          >
            <div className="section-shell grid gap-2 py-4">
              {visibleItems.map((item) => (
                <NavLink
                  key={item.path}
                  to={item.path}
                  onClick={() => setOpen(false)}
                  className={({ isActive }) =>
                    cn(
                      "flex h-11 items-center gap-3 rounded-xl px-3 text-sm font-medium",
                      isActive
                        ? "bg-primary text-primary-foreground"
                        : "bg-card text-muted-foreground",
                    )
                  }
                >
                  <item.icon className="h-4 w-4" />
                  {item.label}
                </NavLink>
              ))}
              <div className="mt-2 grid gap-2 sm:hidden">
                {safeUser ? (
                  <Link to="/sign-out" onClick={() => setOpen(false)}>
                    <Button variant="outline" className="w-full">
                      <LogOut className="h-4 w-4" />
                      {safeUser.firstName ? `${safeUser.firstName} - Sign out` : "Sign out"}
                    </Button>
                  </Link>
                ) : (
                  <Link to="/sign-in" onClick={() => setOpen(false)}>
                    <Button className="w-full">
                      <LogIn className="h-4 w-4" />
                      Sign in
                    </Button>
                  </Link>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
