import { CalendarCheck } from "lucide-react";
import EmptyState from "../components/common/EmptyState";
import SectionHeader from "../components/common/SectionHeader";
import { Badge, Button, Card } from "../components/ui";
import { money } from "../lib/utils";

export default function Bookings({ user, bookings, receipts = {}, onRefresh }) {
  function downloadReceipt(booking) {
    const receipt = receipts[booking._id] || {
      bookingId: booking._id,
      itemName: booking.itemId?.title || booking.itemId?.name || booking.itemId?.type || "Booked item",
      itemType: booking.itemType,
      totalAmount: booking.totalAmount,
      paidAt: booking.bookingDate,
      paymentStatus: booking.paymentStatus,
    };
    const text = [
      "Zentra Receipt",
      `Booking ID: ${receipt.bookingId}`,
      `Item: ${receipt.itemName}`,
      `Type: ${receipt.itemType}`,
      `Amount: INR ${money(receipt.totalAmount)}`,
      `Status: ${receipt.paymentStatus}`,
      `Date: ${new Date(receipt.paidAt).toLocaleString("en-IN")}`,
    ].join("\n");
    const blob = new Blob([text], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `zentra-receipt-${booking._id}.txt`;
    link.click();
    URL.revokeObjectURL(url);
  }

  return (
    <section>
      <SectionHeader
        eyebrow="Trips"
        title="My Bookings"
        description="Bookings are populated from the backend polymorphic booking model."
        action={user && <Button onClick={onRefresh}>Refresh</Button>}
      />
      {!user ? (
        <EmptyState icon={CalendarCheck} title="Login required" description="Log in to view your bookings." />
      ) : bookings.length ? (
        <div className="grid gap-4">
          {bookings.map((booking) => (
            <Card key={booking._id} className="p-5">
              <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">{booking.itemType}</p>
                  <h3 className="font-serif text-xl font-semibold">
                    {booking.itemId?.title || booking.itemId?.name || booking.itemId?.type || "Booked item"}
                  </h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  <Badge>{booking.bookingStatus}</Badge>
                  <Badge>{booking.paymentStatus}</Badge>
                  <Badge variant="primary">INR {money(booking.totalAmount)}</Badge>
                  <Button variant="outline" className="h-8 px-3" onClick={() => downloadReceipt(booking)}>
                    Receipt
                  </Button>
                </div>
              </div>
            </Card>
          ))}
        </div>
      ) : (
        <EmptyState icon={CalendarCheck} title="No bookings yet" description="Book a package, hotel, or transport route to see it here." />
      )}
    </section>
  );
}
