import { MapPin, Star } from "lucide-react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Badge, Button, Card } from "../ui";
import Media from "../common/Media";

export default function DestinationCard({ destination, onReview }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.45 }}
    >
      <Card className="group overflow-hidden">
        <Link to={`/destinations/${destination._id}`} className="block overflow-hidden">
          <Media images={destination.images} label={destination.name} />
        </Link>
        <div className="p-5">
          <div className="mb-3 flex items-start justify-between gap-3">
            <Link to={`/destinations/${destination._id}`} className="min-w-0">
              <h3 className="font-serif text-xl font-semibold">{destination.name}</h3>
              <p className="mt-1 flex items-center gap-1.5 text-sm text-muted-foreground">
                <MapPin className="h-3.5 w-3.5 text-primary" />
                {destination.country}
              </p>
            </Link>
            {onReview && (
              <Button
                type="button"
                variant="secondary"
                className="h-9 w-9 rounded-lg p-0"
                onClick={() => onReview("Destination", destination)}
                title="Reviews"
              >
                <Star className="h-4 w-4" />
              </Button>
            )}
          </div>
          <p className="line-clamp-3 text-sm leading-relaxed text-muted-foreground">
            {destination.description}
          </p>
          {destination.tags?.length > 0 && (
            <div className="mt-4 flex flex-wrap gap-2">
              {destination.tags.slice(0, 3).map((tag) => (
                <Badge key={tag}>{tag}</Badge>
              ))}
            </div>
          )}
        </div>
      </Card>
    </motion.div>
  );
}
