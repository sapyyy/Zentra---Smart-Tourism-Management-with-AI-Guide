import { Link, useParams } from "react-router-dom";
import { ArrowLeft, Bus, Car, Plane, Train } from "lucide-react";
import EmptyState from "../components/common/EmptyState";
import { Badge, Button, Card } from "../components/ui";
import { money } from "../lib/utils";

export default function TransportDetails({ transports, user, onBook }) {
  const { id } = useParams();
  const transport = transports.find((item) => item._id === id);
  if (!transport) return <EmptyState icon={Bus} title="Transport not found" description="The route may not be loaded yet." />;
  const Icon = { bus: Bus, cab: Car, flight: Plane, train: Train }[transport.type] || Bus;
  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <Link to="/transport"><Button variant="ghost" className="px-0"><ArrowLeft className="h-4 w-4" />Back to transport</Button></Link>
      <Card className="p-6 shadow-lg">
        <div className="flex items-start gap-4">
          <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/10 text-primary"><Icon className="h-7 w-7" /></div>
          <div className="flex-1">
            <Badge className="mb-3 capitalize">{transport.type}</Badge>
            <h1 className="font-serif text-3xl font-bold">{transport.origin} to {transport.destination}</h1>
            <p className="mt-2 text-muted-foreground">{transport.departureTime} - {transport.arrivalTime}</p>
            <div className="mt-5 flex flex-wrap gap-2">
              <Badge variant="primary">INR {money(transport.price)}</Badge>
              <Badge>{transport.seatsAvailable || 0} seats available</Badge>
            </div>
            <Button disabled={!user} onClick={() => onBook("Transport", transport)} className="mt-6">Book transport</Button>
          </div>
        </div>
      </Card>
    </div>
  );
}
