import { Star } from "lucide-react";
import { Link } from "react-router-dom";
import { Badge, Button, Card } from "../ui";
import Media from "../common/Media";
import { money } from "../../lib/utils";

export default function HotelCard({ hotel, user, busy, onBook, onReview }) {
  const firstRoom = hotel.roomTypes?.[0];

  return (
    <Card className="overflow-hidden">
      <Link to={`/hotels/${hotel._id}`} className="block overflow-hidden">
        <Media images={hotel.images} label={hotel.name} className="h-44" />
      </Link>
      <div className="space-y-4 p-5">
        <Link to={`/hotels/${hotel._id}`} className="block">
          <h3 className="font-serif text-xl font-semibold">{hotel.name}</h3>
          <p className="mt-1 text-sm text-muted-foreground">
            {hotel.destination?.name || hotel.address}
          </p>
        </Link>
        <div className="flex flex-wrap gap-2">
          {firstRoom ? <Badge variant="primary">From INR {money(firstRoom.pricePerNight)}</Badge> : null}
          {hotel.features?.slice(0, 3).map((feature) => (
            <Badge key={feature}>{feature}</Badge>
          ))}
        </div>
        <div className="flex gap-2">
          <Button
            className="flex-1"
            disabled={!user}
            busy={busy === `book-${hotel._id}`}
            onClick={() => onBook("Hotel", hotel)}
          >
            Book
          </Button>
          <Button
            variant="secondary"
            className="h-10 w-10 p-0"
            onClick={() => onReview("Hotel", hotel)}
            title="Reviews"
          >
            <Star className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </Card>
  );
}
