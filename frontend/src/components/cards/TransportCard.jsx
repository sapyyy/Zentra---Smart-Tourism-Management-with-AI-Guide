import { Bus, Car, Plane, Train } from "lucide-react";
import { Link } from "react-router-dom";
import { Badge, Button, Card } from "../ui";
import { money } from "../../lib/utils";

export default function TransportCard({ transport, user, busy, onBook }) {
  const Icon = {
    bus: Bus,
    cab: Car,
    flight: Plane,
    train: Train,
  }[transport.type] || Bus;

  return (
    <Card className="p-5">
      <div className="grid gap-5 lg:grid-cols-[1fr_auto] lg:items-center">
        <div className="flex items-start gap-4">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
            <Icon className="h-5 w-5" />
          </div>
          <div>
            <Badge className="mb-2 capitalize">{transport.type}</Badge>
            <Link to={`/transport/${transport._id}`} className="block">
              <h3 className="font-serif text-xl font-semibold">
                {transport.origin} to {transport.destination}
              </h3>
            </Link>
            <p className="mt-1 text-sm text-muted-foreground">
              {transport.departureTime} - {transport.arrivalTime}
            </p>
          </div>
        </div>
        <div className="flex items-center justify-between gap-4 lg:justify-end">
          <div className="text-right">
            <p className="font-semibold">INR {money(transport.price)}</p>
            <p className="text-sm text-muted-foreground">
              {transport.seatsAvailable || 0} seats
            </p>
          </div>
          <Button
            disabled={!user}
            busy={busy === `book-${transport._id}`}
            onClick={() => onBook("Transport", transport)}
          >
            Book
          </Button>
        </div>
      </div>
    </Card>
  );
}
