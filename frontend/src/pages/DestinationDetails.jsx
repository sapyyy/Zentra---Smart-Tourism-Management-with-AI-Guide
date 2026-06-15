import { Link, useParams } from "react-router-dom";
import { ArrowLeft, Calendar, MapPin, MessageSquare, Star } from "lucide-react";
import { useEffect } from "react";
import EmptyState from "../components/common/EmptyState";
import Media from "../components/common/Media";
import { Badge, Button, Card, RatingStars } from "../components/ui";

export default function DestinationDetails({
  destinations,
  user,
  reviews,
  onReview,
  onLoadReviews,
}) {
  const { id } = useParams();
  const destination = destinations.find((item) => item._id === id);

  useEffect(() => {
    if (destination) onLoadReviews?.(destination);
  }, [destination?._id]);

  if (!destination) {
    return (
      <div className="mx-auto max-w-3xl py-10">
        <EmptyState
          icon={MapPin}
          title="Destination not found"
          description="The destination may not be loaded yet or no longer exists."
        />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <Link to="/destinations">
        <Button variant="ghost" className="px-0">
          <ArrowLeft className="h-4 w-4" />
          Back to destinations
        </Button>
      </Link>

      <Card className="overflow-hidden border-0 shadow-lg">
        <Media images={destination.images} label={destination.name} className="h-[320px]" />
        <div className="p-5 sm:p-8">
          <div className="flex flex-col gap-5 lg:flex-row lg:items-start lg:justify-between">
            <div>
              <h1 className="font-serif text-4xl font-bold">{destination.name}</h1>
              <p className="mt-2 flex items-center gap-2 text-muted-foreground">
                <MapPin className="h-4 w-4 text-primary" />
                {destination.country}
              </p>
            </div>
            <Button onClick={() => onReview("Destination", destination)}>
              <Star className="h-4 w-4" />
              Rate destination
            </Button>
          </div>

          <p className="mt-6 max-w-4xl leading-7 text-muted-foreground">
            {destination.description}
          </p>

          <div className="mt-6 flex flex-wrap gap-2">
            {destination.bestTimeToVisit && (
              <Badge variant="primary">
                <Calendar className="h-3 w-3" />
                {destination.bestTimeToVisit}
              </Badge>
            )}
            {destination.tags?.map((tag) => (
              <Badge key={tag}>{tag}</Badge>
            ))}
          </div>
        </div>
      </Card>

      <Card className="p-5 sm:p-6">
        <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="font-serif text-2xl font-semibold">Reviews</h2>
            <div className="mt-2 flex items-center gap-3">
              <RatingStars value={Number(reviews?.averageRating || 0)} readOnly size="sm" />
              <span className="text-sm text-muted-foreground">
                {reviews?.averageRating || 0} average from {reviews?.totalReviews || 0} reviews
              </span>
            </div>
          </div>
          <Button variant="outline" onClick={() => onReview("Destination", destination)}>
            <MessageSquare className="h-4 w-4" />
            {user ? "Write review" : "View reviews"}
          </Button>
        </div>

        {reviews?.reviews?.length ? (
          <div className="grid gap-3 md:grid-cols-2">
            {reviews.reviews.slice(0, 4).map((review) => (
              <div key={review._id} className="rounded-2xl bg-muted p-4">
                <div className="mb-2 flex items-center justify-between gap-3">
                  <p className="text-sm font-medium">{review.user?.firstName || "Traveler"}</p>
                  <RatingStars value={review.rating} readOnly size="sm" />
                </div>
                <p className="text-sm text-muted-foreground">{review.comment || "No comment."}</p>
              </div>
            ))}
          </div>
        ) : (
          <EmptyState
            icon={MessageSquare}
            title="No reviews yet"
            description="Open the review popup to add the first review."
          />
        )}
      </Card>
      {destination.coordinates?.lat && destination.coordinates?.long && (
        <Card className="overflow-hidden p-0">
          <div className="p-5">
            <h2 className="font-serif text-2xl font-semibold">Map location</h2>
            <p className="mt-1 text-sm text-muted-foreground">
              Based on stored latitude and longitude.
            </p>
          </div>
          <iframe
            title={`${destination.name} map`}
            src={`https://maps.google.com/maps?q=${destination.coordinates.lat},${destination.coordinates.long}&z=12&output=embed`}
            className="h-80 w-full border-0"
            loading="lazy"
          />
        </Card>
      )}
    </div>
  );
}
