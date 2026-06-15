import { Link, Navigate } from "react-router-dom";
import { motion } from "framer-motion";
import { Compass, LogOut } from "lucide-react";
import { Button, Card } from "../components/ui";

export default function SignOut({ user, onLogout }) {
  if (!user) return <Navigate to="/sign-in" replace />;

  return (
    <div className="grid min-h-[calc(100vh-4rem)] place-items-center bg-background px-4 py-12">
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35 }}
        className="w-full max-w-md"
      >
        <Card className="p-8 text-center">
          <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/10 text-primary">
            <Compass className="h-6 w-6" />
          </div>
          <h1 className="font-serif text-3xl font-bold">Sign out?</h1>
          <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
            You are signed in as {user.firstName || user.email}. This clears
            the local frontend session state.
          </p>
          <div className="mt-8 grid gap-3 sm:grid-cols-2">
            <Button
              variant="outline"
              onClick={onLogout}
              className="h-11"
            >
              <LogOut className="h-4 w-4" />
              Sign out
            </Button>
            <Link to="/">
              <Button className="h-11 w-full">Stay signed in</Button>
            </Link>
          </div>
        </Card>
      </motion.div>
    </div>
  );
}
