import { CalendarDays, Star } from "lucide-react";
import { Link } from "react-router-dom";
import { Badge, Button, Card } from "../ui";
import Media from "../common/Media";
import { money } from "../../lib/utils";

export default function PackageCard({ pkg, user, busy, onBook, onReview }) {
  return (
    <Card className="overflow-hidden">
      <Link to={`/packages/${pkg._id}`} className="block overflow-hidden">
        <Media images={pkg.images} label={pkg.title} className="h-44" />
      </Link>
      <div className="space-y-4 p-5">
        <Link to={`/packages/${pkg._id}`} className="block">
          <h3 className="font-serif text-xl font-semibold">{pkg.title}</h3>
          <p className="mt-1 text-sm text-muted-foreground">
            {pkg.destination?.name || "Destination pending"}
          </p>
        </Link>
        <div className="flex flex-wrap gap-2">
          <Badge variant="primary">INR {money(pkg.price)}</Badge>
          {pkg.duration?.days ? (
            <Badge>
              <CalendarDays className="h-3 w-3" />
              {pkg.duration.days} days
            </Badge>
          ) : null}
        </div>
        <div className="flex gap-2">
          {onBook && (
            <Button
              className="flex-1"
              disabled={!user}
              busy={busy === `book-${pkg._id}`}
              onClick={() => onBook("Package", pkg)}
            >
              Book
            </Button>
          )}
          {onReview && (
            <Button
              variant="secondary"
              className="h-10 w-10 p-0"
              onClick={() => onReview("Package", pkg)}
              title="Reviews"
            >
              <Star className="h-4 w-4" />
            </Button>
          )}
        </div>
      </div>
    </Card>
  );
}
