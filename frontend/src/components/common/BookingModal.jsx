import { AnimatePresence, motion } from "framer-motion";
import { CalendarCheck, X } from "lucide-react";
import { useEffect, useState } from "react";
import { money } from "../../lib/utils";
import { Button, Card, Input, Textarea } from "../ui";

export default function BookingModal({ booking, busy, onClose, onConfirm }) {
  const [guests, setGuests] = useState("2");
  const [totalAmount, setTotalAmount] = useState("");
  const [requirements, setRequirements] = useState("");

  useEffect(() => {
    if (!booking) return;
    const item = booking.item;
    const defaultAmount =
      item.price || item.roomTypes?.[0]?.pricePerNight || item.pricePerNight || 0;
    setGuests("2");
    setTotalAmount(String(defaultAmount || ""));
    setRequirements("");
  }, [booking]);

  if (!booking) return null;

  const title =
    booking.item.title || booking.item.name || booking.item.type || booking.itemType;

  function submit(event) {
    event.preventDefault();
    onConfirm({
      itemType: booking.itemType,
      item: booking.item,
      guests: Number(guests),
      totalAmount: Number(totalAmount),
      requirements,
    });
  }

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-[70] grid place-items-center bg-foreground/30 px-4 py-8 backdrop-blur-sm"
        onMouseDown={onClose}
      >
        <motion.div
          initial={{ opacity: 0, y: 24, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 24, scale: 0.96 }}
          transition={{ type: "spring", stiffness: 360, damping: 30 }}
          className="w-full max-w-md"
          onMouseDown={(event) => event.stopPropagation()}
        >
          <Card className="overflow-hidden border-0 shadow-2xl">
            <div className="flex items-start justify-between gap-4 border-b border-border p-5">
              <div className="flex gap-3">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                  <CalendarCheck className="h-5 w-5" />
                </div>
                <div>
                  <h2 className="font-serif text-2xl font-semibold">Confirm booking</h2>
                  <p className="mt-1 text-sm text-muted-foreground">{title}</p>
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

            <form onSubmit={submit} className="space-y-4 p-5">
              <div className="grid gap-3">
                <label className="space-y-1.5 text-sm font-medium">
                  Guests
                  <Input
                    type="number"
                    min="1"
                    value={guests}
                    onChange={(event) => setGuests(event.target.value)}
                    required
                  />
                </label>
                <label className="space-y-1.5 text-sm font-medium">
                  Requirements
                  <Textarea
                    value={requirements}
                    onChange={(event) => setRequirements(event.target.value)}
                    placeholder="Dates, room preference, pickup needs, or special requests"
                  />
                </label>
              </div>

              <div className="rounded-2xl bg-muted p-4">
                <p className="text-sm text-muted-foreground">Estimated total</p>
                <p className="mt-1 text-2xl font-semibold">INR {money(totalAmount)}</p>
              </div>

              <div className="grid gap-2 sm:grid-cols-2">
                <Button type="button" variant="outline" onClick={onClose}>
                  Cancel
                </Button>
                <Button busy={busy === `book-${booking.item._id}`} type="submit">
                  Pay and confirm
                </Button>
              </div>
            </form>
          </Card>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
