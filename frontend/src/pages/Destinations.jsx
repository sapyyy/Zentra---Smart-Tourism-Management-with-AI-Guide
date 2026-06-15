import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { Compass, Search } from "lucide-react";
import DestinationCard from "../components/cards/DestinationCard";
import EmptyState from "../components/common/EmptyState";
import SectionHeader from "../components/common/SectionHeader";
import { Button, Input } from "../components/ui";

export default function Destinations({
  destinations,
  search,
  setSearch,
  refresh,
  user,
  busy,
  onReview,
}) {
  const [params] = useSearchParams();
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    const searchParam = params.get("search");
    if (searchParam && !hydrated) {
      const next = { ...search, search: searchParam };
      setSearch(next);
      refresh(next);
      setHydrated(true);
    }
  }, [params, hydrated, refresh, search, setSearch]);

  return (
    <section>
      <SectionHeader
        eyebrow="Explore"
        title="Destinations"
        description="Search by destination name or country and open review threads for each place."
        action={
          <form
            onSubmit={(event) => {
              event.preventDefault();
              refresh(search);
            }}
            className="grid gap-2 sm:grid-cols-[170px_170px_44px]"
          >
            <Input
              value={search.search}
              onChange={(event) => setSearch((prev) => ({ ...prev, search: event.target.value }))}
              placeholder="Search"
            />
            <Input
              value={search.country}
              onChange={(event) => setSearch((prev) => ({ ...prev, country: event.target.value }))}
              placeholder="Country"
            />
            <Button className="h-11 px-0" title="Search">
              <Search className="h-4 w-4" />
            </Button>
          </form>
        }
      />
      {destinations.length ? (
        <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
          {destinations.map((destination) => (
            <DestinationCard
              key={destination._id}
              destination={destination}
              onReview={onReview}
            />
          ))}
        </div>
      ) : (
        <EmptyState icon={Compass} title="No destinations found" description="Try a different name or country filter." />
      )}
    </section>
  );
}
