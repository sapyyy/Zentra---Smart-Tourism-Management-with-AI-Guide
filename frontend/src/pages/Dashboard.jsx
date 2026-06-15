import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { ChartNoAxesCombined } from "lucide-react";
import EmptyState from "../components/common/EmptyState";
import SectionHeader from "../components/common/SectionHeader";
import { Button, Card } from "../components/ui";
import { money } from "../lib/utils";

export default function Dashboard({ user, dashboard, busy, onLoad }) {
  const roleData =
    dashboard?.usersByRole?.map((item) => ({
      role: item._id || "unknown",
      count: item.count,
    })) || [];
  const overview = dashboard?.overview;
  const recent = dashboard?.recentBookings || [];

  return (
    <section>
      <SectionHeader
        eyebrow="Admin"
        title="Analytics Dashboard"
        description="Overview counts, revenue, role mix, and newest bookings from the dashboard endpoint."
        action={["admin", "agency", "hotel-owner", "transport-owner"].includes(user?.role) && <Button busy={busy === "dashboard"} onClick={onLoad}>Load stats</Button>}
      />
      {!["admin", "agency", "hotel-owner", "transport-owner"].includes(user?.role) ? (
        <EmptyState icon={ChartNoAxesCombined} title="Dashboard unavailable" description="Dashboards are available for admins and vendor roles." />
      ) : !dashboard ? (
        <EmptyState icon={ChartNoAxesCombined} title="Load analytics" description="Use the button above to fetch dashboard stats." />
      ) : (
        <div className="space-y-5">
          <div className="grid gap-3 md:grid-cols-5">
            {Object.entries(overview || {}).map(([key, value]) => (
              <Card key={key} className="p-5">
                <p className="text-2xl font-semibold">
                  {key === "totalRevenue" ? `INR ${money(value)}` : money(value)}
                </p>
                <p className="mt-1 text-xs capitalize text-muted-foreground">
                  {key.replace(/([A-Z])/g, " $1")}
                </p>
              </Card>
            ))}
          </div>

          <div className="grid gap-5 xl:grid-cols-2">
            {user?.role === "admin" && (
            <Card className="h-80 p-5">
              <h3 className="mb-4 font-serif text-xl font-semibold">Users by role</h3>
              <ResponsiveContainer width="100%" height="82%">
                <BarChart data={roleData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                  <XAxis dataKey="role" tick={{ fontSize: 12 }} />
                  <YAxis tick={{ fontSize: 12 }} />
                  <Tooltip />
                  <Bar dataKey="count" fill="hsl(var(--chart-1))" radius={[8, 8, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </Card>
            )}
            <Card className="h-80 p-5">
              <h3 className="mb-4 font-serif text-xl font-semibold">Recent booking value</h3>
              <ResponsiveContainer width="100%" height="82%">
                <AreaChart data={recent.map((booking, index) => ({ name: `B${index + 1}`, value: booking.totalAmount || 0 }))}>
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                  <XAxis dataKey="name" tick={{ fontSize: 12 }} />
                  <YAxis tick={{ fontSize: 12 }} />
                  <Tooltip />
                  <Area type="monotone" dataKey="value" stroke="hsl(var(--chart-2))" fill="hsl(var(--chart-2) / 0.2)" />
                </AreaChart>
              </ResponsiveContainer>
            </Card>
          </div>
        </div>
      )}
    </section>
  );
}
