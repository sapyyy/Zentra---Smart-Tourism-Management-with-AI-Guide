import { Link, useParams } from "react-router-dom";
import { ArrowLeft, CalendarDays, Check, MessageSquare, Star, X } from "lucide-react";
import { useEffect } from "react";
import EmptyState from "../components/common/EmptyState";
import Media from "../components/common/Media";
import { Badge, Button, Card, RatingStars } from "../components/ui";
import { money } from "../lib/utils";

export default function PackageDetails({ packages, user, reviews, onBook, onReview, onLoadReviews }) {
  const { id } = useParams();
  const pkg = packages.find((item) => item._id === id);

  useEffect(() => {
    if (pkg) onLoadReviews?.(pkg);
  }, [pkg?._id]);

  if (!pkg) {
    return <EmptyState icon={CalendarDays} title="Package not found" description="The package may not be loaded yet." />;
  }

  return (
    <div className="space-y-6">
      <BackLink to="/packages" label="Back to packages" />
      <Card className="overflow-hidden border-0 shadow-lg">
        <Media images={pkg.images} label={pkg.title} className="h-[320px]" />
        <div className="p-5 sm:p-8">
          <div className="flex flex-col gap-5 lg:flex-row lg:items-start lg:justify-between">
            <div>
              <h1 className="font-serif text-4xl font-bold">{pkg.title}</h1>
              <p className="mt-2 text-muted-foreground">{pkg.destination?.name || "Destination pending"}</p>
            </div>
            <div className="flex flex-wrap gap-2">
              <Button onClick={() => onReview("Package", pkg)} variant="outline"><Star className="h-4 w-4" /> Reviews</Button>
              <Button disabled={!user} onClick={() => onBook("Package", pkg)}>Book package</Button>
            </div>
          </div>
          <div className="mt-5 flex flex-wrap gap-2">
            <Badge variant="primary">INR {money(pkg.price)}</Badge>
            {pkg.duration?.days && <Badge>{pkg.duration.days} days / {pkg.duration.nights || 0} nights</Badge>}
            {pkg.availability ? <Badge>{pkg.availability} seats</Badge> : null}
          </div>
        </div>
      </Card>
      <InfoGrid
        inclusions={pkg.inclusions}
        exclusions={pkg.exclusions}
        itinerary={pkg.itinerary}
        reviews={reviews}
      />
    </div>
  );
}

function BackLink({ to, label }) {
  return <Link to={to}><Button variant="ghost" className="px-0"><ArrowLeft className="h-4 w-4" />{label}</Button></Link>;
}

function InfoGrid({ inclusions = [], exclusions = [], itinerary = [], reviews }) {
  return (
    <div className="grid gap-5 lg:grid-cols-2">
      <Card className="p-5">
        <h2 className="font-serif text-2xl font-semibold">Trip plan</h2>
        <div className="mt-4 space-y-3">
          {itinerary.map((day) => (
            <div key={day._id || day.day} className="rounded-2xl bg-muted p-4">
              <p className="font-medium">Day {day.day}: {day.title}</p>
              <ul className="mt-2 space-y-1 text-sm text-muted-foreground">
                {day.activities?.map((activity) => <li key={activity}>{activity}</li>)}
              </ul>
            </div>
          ))}
        </div>
      </Card>
      <Card className="p-5">
        <h2 className="font-serif text-2xl font-semibold">Includes / excludes</h2>
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          <List icon={Check} items={inclusions} title="Included" />
          <List icon={X} items={exclusions} title="Excluded" />
        </div>
        <div className="mt-5 border-t border-border pt-5">
          <div className="flex items-center gap-3">
            <RatingStars value={Number(reviews?.averageRating || 0)} readOnly size="sm" />
            <span className="text-sm text-muted-foreground">{reviews?.totalReviews || 0} reviews</span>
          </div>
        </div>
      </Card>
    </div>
  );
}

function List({ icon: Icon, title, items = [] }) {
  return (
    <div>
      <p className="mb-2 font-medium">{title}</p>
      <div className="space-y-2">
        {items.map((item) => (
          <p key={item} className="flex items-center gap-2 text-sm text-muted-foreground"><Icon className="h-4 w-4 text-primary" />{item}</p>
        ))}
      </div>
    </div>
  );
}
