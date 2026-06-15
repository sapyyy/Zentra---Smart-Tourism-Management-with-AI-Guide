import { Trash2 } from "lucide-react";
import EmptyState from "../components/common/EmptyState";
import SectionHeader from "../components/common/SectionHeader";
import { Button, Card } from "../components/ui";

export default function Manage({ user, data, busy, onDelete }) {
  const config = {
    agency: { title: "Packages", items: data.packages.filter((item) => item.agency?.email === user?.email), type: "packages" },
    "hotel-owner": { title: "Hotels", items: data.hotels.filter((item) => item.owner?.email === user?.email), type: "hotels" },
    "transport-owner": { title: "Transports", items: data.transports.filter((item) => item.owner?.email === user?.email), type: "transports" },
  }[user?.role];

  if (!config) return <EmptyState icon={Trash2} title="No manage access" description="Manage is available for vendor roles." />;

  return (
    <section>
      <SectionHeader title={`Manage ${config.title}`} description="View and delete your listings. Editing can be layered on the same backend update routes." />
      {config.items.length === 0 ? (
        <EmptyState icon={Trash2} title="No listings found" description="Create a listing first to manage it here." />
      ) : (
        <div className="grid gap-3">
          {config.items.map((item) => (
            <Card key={item._id} className="p-4">
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <h3 className="font-serif text-xl font-semibold">{item.title || item.name || `${item.origin} to ${item.destination}`}</h3>
                  <p className="text-sm text-muted-foreground">{config.title.slice(0, -1)}</p>
                </div>
                <Button
                  variant="outline"
                  busy={busy === `delete-${item._id}`}
                  onClick={() => onDelete(config.type, item._id)}
                >
                  <Trash2 className="h-4 w-4" />
                  Delete
                </Button>
              </div>
            </Card>
          ))}
        </div>
      )}
    </section>
  );
}
