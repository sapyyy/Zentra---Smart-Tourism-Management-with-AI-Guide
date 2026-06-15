import { useState } from "react";
import { Check, LogIn, UserPlus } from "lucide-react";
import { roles } from "../../lib/constants";
import { Button, Card, Input, Select } from "../ui";

export default function AuthPanel({
  user,
  pendingEmail,
  busy,
  onLogin,
  onRegister,
  onOtp,
  onLogout,
}) {
  const [mode, setMode] = useState("login");

  return (
    <Card className="p-5">
      <div className="mb-5">
        <h2 className="font-serif text-xl font-semibold">Access</h2>
        <p className="text-sm text-muted-foreground">Cookie auth with OTP login</p>
      </div>

      {user ? (
        <div className="space-y-3">
          <div className="rounded-xl bg-secondary p-4">
            <p className="font-medium">{user.firstName || user.email}</p>
            <p className="text-sm capitalize text-muted-foreground">{user.role}</p>
          </div>
          <Button variant="outline" className="w-full" onClick={onLogout}>
            Clear local session
          </Button>
        </div>
      ) : pendingEmail ? (
        <form onSubmit={onOtp} className="space-y-3">
          <p className="rounded-xl bg-secondary p-3 text-sm text-muted-foreground">
            {pendingEmail}
          </p>
          <Input name="otp" placeholder="6 digit OTP" required />
          <Button busy={busy === "otp"} className="w-full">
            <Check className="h-4 w-4" /> Verify
          </Button>
        </form>
      ) : (
        <div className="space-y-4">
          <div className="grid grid-cols-2 rounded-xl bg-secondary p-1">
            {["login", "register"].map((item) => (
              <button
                key={item}
                onClick={() => setMode(item)}
                className={`h-9 rounded-lg text-sm capitalize transition ${
                  mode === item ? "bg-card shadow-sm" : "text-muted-foreground"
                }`}
              >
                {item}
              </button>
            ))}
          </div>

          {mode === "login" ? (
            <form onSubmit={onLogin} className="space-y-3">
              <Input name="email" type="email" placeholder="Email" required />
              <Input name="password" type="password" placeholder="Password" required />
              <Button busy={busy === "login"} className="w-full">
                <LogIn className="h-4 w-4" /> Send OTP
              </Button>
            </form>
          ) : (
            <form onSubmit={onRegister} className="space-y-3">
              <div className="grid grid-cols-2 gap-2">
                <Input name="firstName" placeholder="First name" required />
                <Input name="lastName" placeholder="Last name" required />
              </div>
              <Input name="email" type="email" placeholder="Email" required />
              <Input name="password" type="password" placeholder="Password" required minLength={6} />
              <Select name="role" required defaultValue="visitor">
                {roles.map((role) => (
                  <option key={role.value} value={role.value}>
                    {role.label}
                  </option>
                ))}
              </Select>
              <Input name="profilePicture" type="file" accept="image/*" />
              <Button busy={busy === "register"} className="w-full">
                <UserPlus className="h-4 w-4" /> Create account
              </Button>
            </form>
          )}
        </div>
      )}
    </Card>
  );
}
