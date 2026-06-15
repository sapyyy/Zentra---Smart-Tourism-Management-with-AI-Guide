import { Card } from "../ui";

export default function StatsRail({ stats }) {
  return (
    <Card className="p-5">
      <h2 className="mb-4 font-serif text-xl font-semibold">Live inventory</h2>
      <div className="grid grid-cols-2 gap-2">
        {stats.map((stat) => (
          <div key={stat.label} className="rounded-xl bg-secondary p-3">
            <p className="text-lg font-semibold">{stat.value}</p>
            <p className="text-xs text-muted-foreground">{stat.label}</p>
          </div>
        ))}
      </div>
    </Card>
  );
}
