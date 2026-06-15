import { useEffect, useState } from "react";
import { Camera, LogOut, User } from "lucide-react";
import EmptyState from "../components/common/EmptyState";
import { request } from "../lib/api";
import { Button, Card, FileUpload, Input } from "../components/ui";

export default function Profile({ user, onUserUpdate, onLogout }) {
  const [profile, setProfile] = useState(user);
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    if (!user) return;
    request("/users/profile")
      .then((payload) => setProfile(payload.user || user))
      .catch(() => setProfile(user));
  }, [user]);

  if (!user) {
    return <EmptyState icon={User} title="Login required" description="Sign in to manage your profile." />;
  }

  async function submit(event) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    setBusy(true);
    try {
      const payload = await request("/users/profile", { method: "PUT", body: form });
      setProfile(payload.user);
      onUserUpdate(payload.user);
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="mx-auto max-w-2xl">
      <Card className="p-6">
        <div className="mb-6 flex items-center gap-4">
          <div className="flex h-20 w-20 items-center justify-center overflow-hidden rounded-3xl bg-primary/10 text-primary">
            {profile?.profilePicture ? (
              <img src={profile.profilePicture} alt={profile.firstName} className="h-full w-full object-cover" />
            ) : (
              <Camera className="h-8 w-8" />
            )}
          </div>
          <div>
            <h1 className="font-serif text-3xl font-bold">Profile</h1>
            <p className="text-sm text-muted-foreground">{profile?.email}</p>
          </div>
        </div>
        <form onSubmit={submit} className="space-y-3">
          <div className="grid gap-3 sm:grid-cols-2">
            <Input name="firstName" defaultValue={profile?.firstName || ""} placeholder="First name" />
            <Input name="lastName" defaultValue={profile?.lastName || ""} placeholder="Last name" />
          </div>
          <Input name="phone" defaultValue={profile?.phone || ""} placeholder="Phone" />
          <Input name="address" defaultValue={profile?.address || ""} placeholder="Address" />
          <FileUpload name="profilePicture" accept="image/*" label="Upload new profile picture" />
          <div className="grid gap-2 sm:grid-cols-2">
            <Button busy={busy}>Save profile</Button>
            <Button type="button" variant="outline" onClick={onLogout}>
              <LogOut className="h-4 w-4" />
              Sign out
            </Button>
          </div>
        </form>
      </Card>
    </div>
  );
}
