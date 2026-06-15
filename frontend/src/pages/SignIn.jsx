import { useState } from "react";
import { Link, Navigate } from "react-router-dom";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Compass,
  MapPin,
  Sparkles,
  Star,
  UserPlus,
} from "lucide-react";
import { roles } from "../lib/constants";
import { Button, FileUpload, Input, PasswordInput, Select } from "../components/ui";

const features = [
  { icon: MapPin, text: "Discover stunning destinations worldwide" },
  { icon: Star, text: "Curated travel packages, hotels, and routes" },
  { icon: Sparkles, text: "AI-powered personal travel guide" },
];

const destinations = [
  "https://images.unsplash.com/photo-1506929562872-bb421503ef21?w=400&h=300&fit=crop",
  "https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?w=400&h=300&fit=crop",
  "https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?w=400&h=300&fit=crop",
  "https://images.unsplash.com/photo-1501854140801-50d01698950b?w=400&h=300&fit=crop",
];

export default function SignIn({
  user,
  pendingEmail,
  busy,
  onLogin,
  onRegister,
  onOtp,
}) {
  const [mode, setMode] = useState("login");

  if (user) return <Navigate to="/" replace />;

  return (
    <div className="flex min-h-[calc(100vh-4rem)]">
      <BrandPanel />

      <div className="relative flex flex-1 items-center justify-center overflow-hidden bg-background px-6 py-12">
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute -right-32 -top-32 h-80 w-80 rounded-full bg-primary/5 blur-3xl" />
          <div className="absolute -bottom-32 -left-32 h-80 w-80 rounded-full bg-accent/5 blur-3xl" />
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="relative w-full max-w-sm"
        >
          <div className="mb-10 flex items-center gap-2 lg:hidden">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary">
              <Compass className="h-4 w-4 text-primary-foreground" />
            </div>
            <span className="text-xl font-bold">Zentra</span>
          </div>

          <h1 className="mb-2 font-serif text-3xl font-bold text-foreground">
            {pendingEmail
              ? "Check your email"
              : mode === "login"
                ? "Welcome back"
                : "Create your account"}
          </h1>
          <p className="mb-8 text-sm leading-relaxed text-muted-foreground">
            {pendingEmail
              ? "Enter the verification code sent by the backend email service."
              : "Access bookings, vendor tools, notifications, and AI travel planning."}
          </p>

          {pendingEmail ? (
            <form onSubmit={onOtp} className="space-y-3">
              <div className="rounded-xl bg-muted p-3 text-sm text-muted-foreground">
                {pendingEmail}
              </div>
              <Input name="otp" placeholder="6 digit OTP" required />
              <Button busy={busy === "otp"} className="h-12 w-full text-base font-semibold">
                Verify and continue <ArrowRight className="h-4 w-4" />
              </Button>
            </form>
          ) : (
            <>
              <div className="mb-5 grid grid-cols-2 rounded-xl bg-muted p-1">
                {["login", "register"].map((item) => (
                  <button
                    key={item}
                    onClick={() => setMode(item)}
                    className={`h-10 rounded-lg text-sm font-medium capitalize transition ${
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
                  <PasswordInput name="password" placeholder="Password" required />
                  <Button busy={busy === "login"} className="h-12 w-full text-base font-semibold">
                    Sign in to Zentra <ArrowRight className="h-4 w-4" />
                  </Button>
                </form>
              ) : (
                <form onSubmit={onRegister} className="space-y-3">
                  <div className="grid grid-cols-2 gap-2">
                    <Input name="firstName" placeholder="First name" required />
                    <Input name="lastName" placeholder="Last name" required />
                  </div>
                  <Input name="email" type="email" placeholder="Email" required />
                  <PasswordInput name="password" placeholder="Password" required minLength={6} />
                  <Select name="role" required defaultValue="visitor">
                    {roles.map((role) => (
                      <option key={role.value} value={role.value}>
                        {role.label}
                      </option>
                    ))}
                  </Select>
                  <FileUpload name="profilePicture" accept="image/*" label="Upload profile picture" />
                  <Button busy={busy === "register"} className="h-12 w-full text-base font-semibold">
                    Create account <UserPlus className="h-4 w-4" />
                  </Button>
                </form>
              )}
            </>
          )}

          <div className="my-6 flex items-center gap-3">
            <div className="h-px flex-1 bg-border" />
            <span className="text-xs text-muted-foreground">or</span>
            <div className="h-px flex-1 bg-border" />
          </div>

          <Link to="/">
            <Button variant="outline" className="h-11 w-full font-medium">
              Continue as Guest
            </Button>
          </Link>

          <p className="mt-8 text-center text-xs leading-relaxed text-muted-foreground">
            By signing in, you agree to Zentra's travel platform policies.
          </p>
        </motion.div>
      </div>
    </div>
  );
}

function BrandPanel() {
  return (
    <div className="relative hidden w-1/2 flex-col justify-between overflow-hidden bg-primary p-12 lg:flex">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute right-0 top-0 h-96 w-96 -translate-y-1/2 translate-x-1/2 rounded-full bg-white/5" />
        <div className="absolute bottom-0 left-0 h-80 w-80 -translate-x-1/2 translate-y-1/2 rounded-full bg-white/5" />
        <div className="absolute left-1/2 top-1/2 h-64 w-64 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white/5" />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="relative z-10"
      >
        <div className="mb-1 flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/20 backdrop-blur-sm">
            <Compass className="h-5 w-5 text-white" />
          </div>
          <span className="text-2xl font-bold tracking-tight text-white">Zentra</span>
        </div>
        <p className="ml-1 text-sm text-white/60">Smart Tourism Platform</p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.2 }}
        className="relative z-10"
      >
        <h2 className="mb-4 font-serif text-4xl font-bold leading-tight text-white">
          Your next adventure
          <br />
          starts here.
        </h2>
        <p className="mb-10 text-base leading-relaxed text-white/70">
          Explore breathtaking destinations, book curated packages, and plan
          unforgettable journeys in one place.
        </p>

        <div className="mb-10 space-y-4">
          {features.map(({ icon: Icon, text }, index) => (
            <motion.div
              key={text}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.4 + index * 0.1 }}
              className="flex items-center gap-3"
            >
              <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-white/15">
                <Icon className="h-4 w-4 text-white" />
              </div>
              <span className="text-sm text-white/80">{text}</span>
            </motion.div>
          ))}
        </div>

        <div className="grid grid-cols-4 gap-2">
          {destinations.map((src, index) => (
            <motion.div
              key={src}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.4, delay: 0.7 + index * 0.08 }}
              className="aspect-square overflow-hidden rounded-xl"
            >
              <img
                src={src}
                alt=""
                className="h-full w-full object-cover opacity-80 transition-opacity hover:opacity-100"
              />
            </motion.div>
          ))}
        </div>
      </motion.div>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6, delay: 1 }}
        className="relative z-10 text-xs text-white/40"
      >
        2026 Zentra. All rights reserved.
      </motion.p>
    </div>
  );
}
