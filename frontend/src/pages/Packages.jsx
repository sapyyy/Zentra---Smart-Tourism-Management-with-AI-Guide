import { PackagePlus } from "lucide-react";
import PackageCard from "../components/cards/PackageCard";
import EmptyState from "../components/common/EmptyState";
import SectionHeader from "../components/common/SectionHeader";

export default function Packages({
  packages,
  user,
  busy,
  onBook,
  onReview,
}) {
  return (
    <section>
      <SectionHeader
        eyebrow="Book"
        title="Travel Packages"
        description="Browse agency-created packages, create bookings, and review verified trips."
      />
      {packages.length ? (
        <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
          {packages.map((pkg) => (
            <PackageCard
              key={pkg._id}
              pkg={pkg}
              user={user}
              busy={busy}
              onBook={onBook}
              onReview={onReview}
            />
          ))}
        </div>
      ) : (
        <EmptyState icon={PackagePlus} title="No packages yet" description="Agency-created packages will appear here." />
      )}
    </section>
  );
}
