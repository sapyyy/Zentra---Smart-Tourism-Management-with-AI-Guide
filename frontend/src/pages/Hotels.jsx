import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { BedDouble, MapPin, Search } from "lucide-react";
import HotelCard from "../components/cards/HotelCard";
import EmptyState from "../components/common/EmptyState";
import PageHeader from "../components/common/PageHeader";
import { Input } from "../components/ui";

export default function Hotels({
  hotels,
  user,
  busy,
  onBook,
  onReview,
}) {
  const [search, setSearch] = useState("");

  const filtered = useMemo(() => {
    const query = search.trim().toLowerCase();
    if (!query) return hotels;

    return hotels.filter((hotel) => {
      const destinationName =
        hotel.destination?.name || hotel.destination?.country || "";
      return (
        hotel.name?.toLowerCase().includes(query) ||
        hotel.address?.toLowerCase().includes(query) ||
        destinationName.toLowerCase().includes(query)
      );
    });
  }, [hotels, search]);

  return (
    <div>
      <PageHeader title="Hotels" subtitle="Find the perfect stay for your trip">
        <div className="relative w-full max-w-md">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder="Search hotels..."
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            className="pl-10"
          />
        </div>
      </PageHeader>

      <div className="py-10">
        {filtered.length === 0 ? (
          <EmptyState
            icon={BedDouble}
            title="No hotels found"
            description="Try a different search."
          />
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((hotel, index) => (
              <motion.div
                key={hotel._id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
              >
                <HotelCard
                  hotel={hotel}
                  user={user}
                  busy={busy}
                  onBook={onBook}
                  onReview={onReview}
                  metaIcon={MapPin}
                />
              </motion.div>
            ))}
          </div>
        )}
      </div>

    </div>
  );
}
