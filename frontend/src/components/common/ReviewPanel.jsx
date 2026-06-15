import { Star } from "lucide-react";
import EmptyState from "./EmptyState";
import { Button, Card, Select, Textarea } from "../ui";

export default function ReviewPanel({
  user,
  selectedTarget,
  reviews,
  onSubmit,
  busy,
}) {
  if (!selectedTarget) return null;

  return (
    <Card className="mt-6 p-5">
      <div className="mb-5">
        <h3 className="font-serif text-2xl font-semibold">
          Reviews for {selectedTarget.target.name || selectedTarget.target.title}
        </h3>
        <p className="text-sm text-muted-foreground">
          {reviews?.averageRating || 0} average from {reviews?.totalReviews || 0} reviews
        </p>
      </div>
      <div className="grid gap-5 lg:grid-cols-[1fr_320px]">
        <div className="space-y-3">
          {reviews?.reviews?.length ? (
            reviews.reviews.map((review) => (
              <div key={review._id} className="rounded-xl bg-secondary/70 p-4">
                <p className="text-sm font-medium">
                  {review.user?.firstName || "Traveler"} - {review.rating}/5
                </p>
                <p className="mt-1 text-sm text-muted-foreground">
                  {review.comment || "No comment."}
                </p>
              </div>
            ))
          ) : (
            <EmptyState icon={Star} title="No reviews yet" description="Be the first to share feedback." />
          )}
        </div>
        <form onSubmit={onSubmit} className="space-y-3">
          <Select name="rating" defaultValue="5" disabled={!user}>
            {[5, 4, 3, 2, 1].map((rating) => (
              <option key={rating} value={rating}>
                {rating} stars
              </option>
            ))}
          </Select>
          <Textarea name="comment" placeholder={user ? "Write a review" : "Log in to review"} disabled={!user} />
          <Button busy={busy === "review"} disabled={!user} className="w-full">
            <Star className="h-4 w-4" /> Post review
          </Button>
        </form>
      </div>
    </Card>
  );
}
