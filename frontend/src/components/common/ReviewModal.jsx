import { AnimatePresence, motion } from "framer-motion";
import { MessageSquare, Star, X } from "lucide-react";
import { useEffect, useState } from "react";
import EmptyState from "./EmptyState";
import { Button, Card, RatingStars, Textarea } from "../ui";

export default function ReviewModal({
  user,
  selectedTarget,
  reviews,
  busy,
  onClose,
  onSubmit,
}) {
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState("");

  useEffect(() => {
    if (selectedTarget) {
      setRating(5);
      setComment("");
    }
  }, [selectedTarget]);

  if (!selectedTarget) return null;

  const title =
    selectedTarget.target.name || selectedTarget.target.title || "Selected item";

  function submit(event) {
    event.preventDefault();
    onSubmit({ rating, comment });
  }

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-[75] grid place-items-center bg-foreground/30 px-4 py-8 backdrop-blur-sm"
        onMouseDown={onClose}
      >
        <motion.div
          initial={{ opacity: 0, y: 24, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 24, scale: 0.96 }}
          transition={{ type: "spring", stiffness: 360, damping: 30 }}
          className="w-full max-w-3xl"
          onMouseDown={(event) => event.stopPropagation()}
        >
          <Card className="max-h-[86vh] overflow-hidden border-0 shadow-2xl">
            <div className="flex items-start justify-between gap-4 border-b border-border p-5">
              <div>
                <h2 className="font-serif text-2xl font-semibold">Reviews for {title}</h2>
                <div className="mt-2 flex flex-wrap items-center gap-3">
                  <RatingStars value={Number(reviews?.averageRating || 0)} readOnly size="sm" />
                  <p className="text-sm text-muted-foreground">
                    {reviews?.averageRating || 0} average from {reviews?.totalReviews || 0} reviews
                  </p>
                </div>
              </div>
              <button
                onClick={onClose}
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl text-muted-foreground transition hover:bg-muted hover:text-foreground"
                title="Close"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="grid max-h-[calc(86vh-92px)] gap-5 overflow-y-auto p-5 lg:grid-cols-[1fr_320px]">
              <div className="space-y-3">
                {reviews?.reviews?.length ? (
                  reviews.reviews.map((review) => (
                    <div key={review._id} className="rounded-2xl bg-muted p-4">
                      <div className="mb-2 flex items-center justify-between gap-3">
                        <p className="text-sm font-medium">
                          {review.user?.firstName || "Traveler"}
                        </p>
                        <RatingStars value={review.rating} readOnly size="sm" />
                      </div>
                      <p className="text-sm text-muted-foreground">
                        {review.comment || "No comment."}
                      </p>
                    </div>
                  ))
                ) : (
                  <EmptyState
                    icon={MessageSquare}
                    title="No reviews yet"
                    description="Be the first to share feedback."
                  />
                )}
              </div>

              <form onSubmit={submit} className="space-y-3">
                <div className="rounded-2xl bg-muted p-4">
                  <p className="mb-3 text-sm font-medium">Your rating</p>
                  <RatingStars value={rating} onChange={setRating} />
                </div>
                <Textarea
                  value={comment}
                  onChange={(event) => setComment(event.target.value)}
                  placeholder={user ? "Write a review" : "Log in to review"}
                  disabled={!user}
                />
                <Button busy={busy === "review"} disabled={!user} className="w-full">
                  <Star className="h-4 w-4" /> Post review
                </Button>
              </form>
            </div>
          </Card>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
