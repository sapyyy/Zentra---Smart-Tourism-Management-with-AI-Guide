import { Plus, Trash2 } from "lucide-react";
import { useState } from "react";
import EmptyState from "../components/common/EmptyState";
import SectionHeader from "../components/common/SectionHeader";
import { Button, Card, FileUpload, Input, Select, Textarea } from "../components/ui";

export default function Create({
  user,
  destinations,
  busy,
  onDestination,
  onPackage,
  onHotel,
  onTransport,
}) {
  const roleConfig = {
    admin: {
      title: "Destination",
      description: "Create searchable destination records with optional galleries.",
      busy: busy === "destination",
      onSubmit: onDestination,
      fields: <DestinationFields />,
    },
    agency: {
      title: "Package",
      description: "Create package listings linked to approved destinations.",
      busy: busy === "package",
      onSubmit: onPackage,
      fields: <PackageFields destinations={destinations} />,
    },
    "hotel-owner": {
      title: "Hotel",
      description: "Create hotel listings, room types, features, and media.",
      busy: busy === "hotel",
      onSubmit: onHotel,
      fields: <HotelFields destinations={destinations} />,
    },
    "transport-owner": {
      title: "Transport",
      description: "Create bookable bus, cab, flight, or train routes.",
      busy: busy === "transport",
      onSubmit: onTransport,
      fields: <TransportFields />,
    },
  };

  const current = user ? roleConfig[user.role] : null;

  return (
    <section>
      <SectionHeader
        eyebrow="Manage"
        title="Create Listings"
        description="Only the form allowed by your backend role guard is shown here."
      />
      {!user ? (
        <EmptyState
          icon={Plus}
          title="Login required"
          description="Use a vendor or admin role to create inventory."
        />
      ) : !current ? (
        <EmptyState
          icon={Plus}
          title="No create access"
          description="Visitors can browse, book, review, and use the AI guide."
        />
      ) : (
        <Card className="mx-auto max-w-2xl p-5 sm:p-6">
          <div className="mb-5">
            <h3 className="font-serif text-2xl font-semibold">{current.title}</h3>
            <p className="mt-1 text-sm text-muted-foreground">{current.description}</p>
          </div>
          <form onSubmit={current.onSubmit} className="space-y-3">
            {current.fields}
            <Button busy={current.busy} className="w-full">
              <Plus className="h-4 w-4" /> Create {current.title.toLowerCase()}
            </Button>
          </form>
        </Card>
      )}
    </section>
  );
}

function DestinationFields() {
  return (
    <>
      <Input name="name" placeholder="Name" required />
      <Input name="country" placeholder="Country" required />
      <Textarea name="description" placeholder="Description" required />
      <div className="grid gap-2 sm:grid-cols-2">
        <Input name="bestTimeToVisit" placeholder="Best time" />
        <Input name="tags" placeholder="Primary tag" />
      </div>
      <div className="grid gap-2 sm:grid-cols-2">
        <Input name="lat" type="number" step="any" placeholder="Latitude" />
        <Input name="long" type="number" step="any" placeholder="Longitude" />
      </div>
      <FileUpload name="images" accept="image/*" multiple label="Upload destination images" />
    </>
  );
}

function PackageFields({ destinations }) {
  return (
    <>
      <Input name="title" placeholder="Title" required />
      <Select name="destination" required defaultValue="">
        <option value="" disabled>Select destination</option>
        {destinations.map((destination) => (
          <option key={destination._id} value={destination._id}>
            {destination.name}, {destination.country}
          </option>
        ))}
      </Select>
      <div className="grid gap-2 sm:grid-cols-3">
        <Input name="days" type="number" placeholder="Days" />
        <Input name="nights" type="number" placeholder="Nights" />
        <Input name="price" type="number" placeholder="Price" required />
      </div>
      <Textarea name="itinerary" placeholder="Morning trail: cafe, museum, sunset point" />
      <Input name="inclusions" placeholder="Inclusions, comma separated" />
      <Input name="exclusions" placeholder="Exclusions, comma separated" />
      <FileUpload name="images" accept="image/*" multiple label="Upload package images" />
      <Input name="availability" type="number" placeholder="Availability" />
    </>
  );
}

function HotelFields({ destinations }) {
  return (
    <>
      <Input name="name" placeholder="Name" required />
      <Select name="destination" required defaultValue="">
        <option value="" disabled>Select destination</option>
        {destinations.map((destination) => (
          <option key={destination._id} value={destination._id}>
            {destination.name}, {destination.country}
          </option>
        ))}
      </Select>
      <Input name="address" placeholder="Address" required />
      <Input name="features" placeholder="Features, comma separated" />
      <RoomTypesFields />
      <FileUpload name="images" accept="image/*" multiple label="Upload hotel images" />
    </>
  );
}

function RoomTypesFields({ initialRows = [{ type: "", pricePerNight: "", capacity: "", availableRooms: "" }] }) {
  const [rows, setRows] = useState(initialRows.length ? initialRows : [{ type: "", pricePerNight: "", capacity: "", availableRooms: "" }]);

  return (
    <div className="rounded-2xl border border-border p-3">
      <div className="mb-3 flex items-center justify-between gap-3">
        <p className="text-sm font-medium">Room types</p>
        <Button
          type="button"
          variant="outline"
          className="h-8 px-3"
          onClick={() => setRows((current) => [...current, { type: "", pricePerNight: "", capacity: "", availableRooms: "" }])}
        >
          <Plus className="h-3 w-3" /> Add room
        </Button>
      </div>
      <div className="space-y-3">
        {rows.map((row, index) => (
          <div key={index} className="rounded-xl bg-muted p-3">
            <div className="mb-2 flex items-center justify-between">
              <p className="text-xs font-medium text-muted-foreground">Room {index + 1}</p>
              {rows.length > 1 && (
                <button
                  type="button"
                  onClick={() => setRows((current) => current.filter((_, i) => i !== index))}
                  className="text-muted-foreground hover:text-destructive"
                  title="Remove room type"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              )}
            </div>
            <div className="grid gap-2 sm:grid-cols-2">
              <Input name="roomType" defaultValue={row.type} placeholder="Room name" />
              <Input name="roomPrice" defaultValue={row.pricePerNight} type="number" placeholder="Price per night" />
              <Input name="roomCapacity" defaultValue={row.capacity} type="number" placeholder="Capacity" />
              <Input name="roomAvailable" defaultValue={row.availableRooms} type="number" placeholder="Available rooms" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function TransportFields() {
  return (
    <>
      <Select name="type" required defaultValue="cab">
        <option value="cab">Cab</option>
        <option value="bus">Bus</option>
        <option value="flight">Flight</option>
        <option value="train">Train</option>
      </Select>
      <div className="grid gap-2 sm:grid-cols-2">
        <Input name="origin" placeholder="Origin" required />
        <Input name="destination" placeholder="Destination" required />
      </div>
      <div className="grid gap-2 sm:grid-cols-2">
        <Input name="departureTime" placeholder="Departure time" required />
        <Input name="arrivalTime" placeholder="Arrival time" required />
      </div>
      <div className="grid gap-2 sm:grid-cols-2">
        <Input name="price" type="number" placeholder="Price" required />
        <Input name="seatsAvailable" type="number" placeholder="Seats" />
      </div>
    </>
  );
}
