import { Link, useParams } from "react-router-dom";
import { ArrowLeft, BedDouble, MapPin, Star } from "lucide-react";
import { useEffect } from "react";
import EmptyState from "../components/common/EmptyState";
import Media from "../components/common/Media";
import { Badge, Button, Card, RatingStars } from "../components/ui";
import { money } from "../lib/utils";

export default function HotelDetails({ hotels, user, reviews, onBook, onReview, onLoadReviews }) {
  const { id } = useParams();
  const hotel = hotels.find((item) => item._id === id);

  useEffect(() => {
    if (hotel) onLoadReviews?.(hotel);
  }, [hotel?._id]);

  if (!hotel) return <EmptyState icon={BedDouble} title="Hotel not found" description="The hotel may not be loaded yet." />;

  return (
    <div className="space-y-6">
      <Link to="/hotels"><Button variant="ghost" className="px-0"><ArrowLeft className="h-4 w-4" />Back to hotels</Button></Link>
      <Card className="overflow-hidden border-0 shadow-lg">
        <Media images={hotel.images} label={hotel.name} className="h-[320px]" />
        <div className="p-5 sm:p-8">
          <div className="flex flex-col gap-5 lg:flex-row lg:items-start lg:justify-between">
            <div>
              <h1 className="font-serif text-4xl font-bold">{hotel.name}</h1>
              <p className="mt-2 flex items-center gap-2 text-muted-foreground"><MapPin className="h-4 w-4 text-primary" />{hotel.destination?.name || hotel.address}</p>
            </div>
            <div className="flex flex-wrap gap-2">
              <Button onClick={() => onReview("Hotel", hotel)} variant="outline"><Star className="h-4 w-4" /> Reviews</Button>
              <Button disabled={!user} onClick={() => onBook("Hotel", hotel)}>Book stay</Button>
            </div>
          </div>
          <div className="mt-5 flex flex-wrap gap-2">{hotel.features?.map((feature) => <Badge key={feature}>{feature}</Badge>)}</div>
        </div>
      </Card>
      <div className="grid gap-5 lg:grid-cols-2">
        <Card className="p-5">
          <h2 className="font-serif text-2xl font-semibold">Rooms</h2>
          <div className="mt-4 space-y-3">
            {hotel.roomTypes?.map((room) => (
              <div key={room._id || room.type} className="rounded-2xl bg-muted p-4">
                <div className="flex justify-between gap-3">
                  <p className="font-medium">{room.type}</p>
                  <p className="font-semibold text-primary">INR {money(room.pricePerNight)}</p>
                </div>
                <p className="mt-1 text-sm text-muted-foreground">Capacity {room.capacity || 0}, {room.availableRooms || 0} rooms available</p>
              </div>
            ))}
          </div>
        </Card>
        <Card className="p-5">
          <h2 className="font-serif text-2xl font-semibold">Reviews</h2>
          <div className="mt-3 flex items-center gap-3"><RatingStars value={Number(reviews?.averageRating || 0)} readOnly size="sm" /><span className="text-sm text-muted-foreground">{reviews?.totalReviews || 0} reviews</span></div>
        </Card>
      </div>
    </div>
  );
}
