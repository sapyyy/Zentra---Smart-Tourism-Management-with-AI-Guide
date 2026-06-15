import { Bus, Search } from "lucide-react";
import TransportCard from "../components/cards/TransportCard";
import EmptyState from "../components/common/EmptyState";
import SectionHeader from "../components/common/SectionHeader";
import { Button, Input, Select } from "../components/ui";

export default function Transport({
  transports,
  filter,
  setFilter,
  refresh,
  user,
  busy,
  onBook,
}) {
  return (
    <section>
      <SectionHeader
        eyebrow="Transit"
        title="Transport"
        description="Filter routes by origin, destination, and vehicle type."
        action={
          <form
            onSubmit={(event) => {
              event.preventDefault();
              refresh(undefined, filter);
            }}
            className="grid gap-2 sm:grid-cols-[140px_140px_140px_44px]"
          >
            <Input value={filter.origin} onChange={(event) => setFilter((prev) => ({ ...prev, origin: event.target.value }))} placeholder="Origin" />
            <Input value={filter.destination} onChange={(event) => setFilter((prev) => ({ ...prev, destination: event.target.value }))} placeholder="Destination" />
            <Select value={filter.type} onChange={(event) => setFilter((prev) => ({ ...prev, type: event.target.value }))}>
              <option value="">Any type</option>
              <option value="bus">Bus</option>
              <option value="cab">Cab</option>
              <option value="flight">Flight</option>
              <option value="train">Train</option>
            </Select>
            <Button className="h-11 px-0" title="Filter">
              <Search className="h-4 w-4" />
            </Button>
          </form>
        }
      />
      {transports.length ? (
        <div className="grid gap-4">
          {transports.map((transport) => (
            <TransportCard
              key={transport._id}
              transport={transport}
              user={user}
              busy={busy}
              onBook={onBook}
            />
          ))}
        </div>
      ) : (
        <EmptyState icon={Bus} title="No transport found" description="Try broadening the route filters." />
      )}
    </section>
  );
}
