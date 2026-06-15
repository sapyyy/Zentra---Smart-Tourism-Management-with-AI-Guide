import { useEffect, useState } from "react";
import { Navigate, Route, Routes, useLocation } from "react-router-dom";
import AppLayout from "./components/layout/AppLayout";
import BookingModal from "./components/common/BookingModal";
import PageTransition from "./components/common/PageTransition";
import ReviewModal from "./components/common/ReviewModal";
import AiGuide from "./pages/AiGuide";
import Bookings from "./pages/Bookings";
import Create from "./pages/Create";
import Dashboard from "./pages/Dashboard";
import DestinationDetails from "./pages/DestinationDetails";
import Destinations from "./pages/Destinations";
import Home from "./pages/Home";
import HotelDetails from "./pages/HotelDetails";
import Hotels from "./pages/Hotels";
import Manage from "./pages/Manage";
import Notifications from "./pages/Notifications";
import PackageDetails from "./pages/PackageDetails";
import Packages from "./pages/Packages";
import Profile from "./pages/Profile";
import SignIn from "./pages/SignIn";
import SignOut from "./pages/SignOut";
import TransportDetails from "./pages/TransportDetails";
import Transport from "./pages/Transport";
import { createQuery, request } from "./lib/api";
import {
  formValue,
  parseItinerary,
  parseRooms,
  splitList,
} from "./lib/utils";

const emptyData = {
  destinations: [],
  packages: [],
  hotels: [],
  transports: [],
};

const emptyNotifications = {
  unreadCount: 0,
  notifications: [],
};

function normalizeUser(user) {
  if (!user || typeof user !== "object") return null;
  return {
    email: user.email || "",
    firstName: user.firstName || "",
    lastName: user.lastName || "",
    role: user.role || "visitor",
    profilePicture: user.profilePicture || "",
  };
}

function normalizeNotifications(payload) {
  if (!payload || typeof payload !== "object") return emptyNotifications;
  return {
    unreadCount: Number(payload.unreadCount || 0),
    notifications: Array.isArray(payload.notifications) ? payload.notifications : [],
  };
}

export default function App() {
  const location = useLocation();
  const [data, setData] = useState(emptyData);
  const [loading, setLoading] = useState(true);
  const [busy, setBusy] = useState("");
  const [toast, setToast] = useState(null);
  const [theme, setTheme] = useState(() => localStorage.getItem("zentra-theme") || "light");
  const [search, setSearch] = useState({ search: "", country: "" });
  const [transportFilter, setTransportFilter] = useState({
    origin: "",
    destination: "",
    type: "",
  });
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem("zentra-user");
    try {
      return saved ? normalizeUser(JSON.parse(saved)) : null;
    } catch {
      localStorage.removeItem("zentra-user");
      return null;
    }
  });
  const [pendingEmail, setPendingEmail] = useState("");
  const [bookings, setBookings] = useState([]);
  const [notifications, setNotifications] = useState(emptyNotifications);
  const [reviews, setReviews] = useState(null);
  const [selectedTarget, setSelectedTarget] = useState(null);
  const [bookingDraft, setBookingDraft] = useState(null);
  const [dashboard, setDashboard] = useState(null);
  const [chatMessages, setChatMessages] = useState([]);
  const [itinerary, setItinerary] = useState([]);
  const [lastItineraryMeta, setLastItineraryMeta] = useState(null);
  const [receipts, setReceipts] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("zentra-receipts") || "{}");
    } catch {
      return {};
    }
  });

  useEffect(() => {
    loadPublicData();
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", theme === "dark");
    localStorage.setItem("zentra-theme", theme);
  }, [theme]);

  useEffect(() => {
    if (user) {
      loadPrivateData();
    }
  }, [user]);

  useEffect(() => {
    setSelectedTarget(null);
    setReviews(null);
  }, [location.pathname]);

  function showToast(message, type = "success") {
    setToast({ message, type });
    window.setTimeout(() => setToast(null), 3200);
  }

  async function runTask(key, task, success) {
    try {
      setBusy(key);
      const result = await task();
      if (success) showToast(success);
      return result;
    } catch (error) {
      showToast(error.message, "error");
      return null;
    } finally {
      setBusy("");
    }
  }

  async function loadPublicData(
    nextSearch = search,
    nextTransport = transportFilter,
  ) {
    setLoading(true);
    try {
      const results = await Promise.allSettled([
        request(`/destinations/${createQuery(nextSearch)}`),
        request("/packages/"),
        request("/hotels/"),
        request(`/transports/${createQuery(nextTransport)}`),
      ]);

      const [destinations, packages, hotels, transports] = results;
      const failed = results
        .map((result, index) => ({ result, name: ["destinations", "packages", "hotels", "transports"][index] }))
        .filter(({ result }) => result.status === "rejected");

      setData((current) => ({
        destinations:
          destinations.status === "fulfilled"
            ? destinations.value.destinations || []
            : current.destinations,
        packages:
          packages.status === "fulfilled"
            ? packages.value.packages || []
            : current.packages,
        hotels:
          hotels.status === "fulfilled" ? hotels.value.hotels || [] : current.hotels,
        transports:
          transports.status === "fulfilled"
            ? transports.value.transports || []
            : current.transports,
      }));

      if (failed.length) {
        showToast(
          `Could not fetch: ${failed.map(({ name }) => name).join(", ")}`,
          "error",
        );
        console.error(
          "Zentra public data fetch failed",
          failed.map(({ name, result }) => ({ name, error: result.reason })),
        );
      }
    } catch (error) {
      showToast(error.message, "error");
  } finally {
      setLoading(false);
    }
  }

  async function loadPrivateData() {
    const [bookingData, notificationData] = await Promise.allSettled([
      request("/bookings/my-bookings"),
      request("/notifications/"),
    ]);

    if (bookingData.status === "fulfilled") {
      setBookings(Array.isArray(bookingData.value?.bookings) ? bookingData.value.bookings : []);
    }
    if (notificationData.status === "fulfilled") {
      setNotifications(normalizeNotifications(notificationData.value));
    }
  }

  function saveUser(nextUser) {
    const normalized = normalizeUser(nextUser);
    if (!normalized) {
      showToast("Login succeeded, but the backend did not return user details.", "error");
      return;
    }
    setUser(normalized);
    localStorage.setItem("zentra-user", JSON.stringify(normalized));
  }

  async function handleRegister(event) {
    event.preventDefault();
    const formEl = event.currentTarget;
    const form = new FormData(event.currentTarget);
    await runTask(
      "register",
      async () => {
        const payload = await request("/auth/register", {
          method: "POST",
          body: form,
        });
        saveUser(payload.user);
        formEl.reset();
      },
      "Account created and session cookie set.",
    );
  }

  async function handleLogin(event) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    await runTask(
      "login",
      async () => {
        const payload = await request("/auth/login", {
          method: "POST",
          body: JSON.stringify({
            email: formValue(form, "email"),
            password: formValue(form, "password"),
          }),
        });
        setPendingEmail(payload.email);
      },
      "OTP sent to email.",
    );
  }

  async function handleOtp(event) {
    event.preventDefault();
    const formEl = event.currentTarget;
    const form = new FormData(event.currentTarget);
    await runTask(
      "otp",
      async () => {
        const payload = await request("/auth/verify-otp", {
          method: "POST",
          body: JSON.stringify({
            email: pendingEmail,
            otp: formValue(form, "otp"),
          }),
        });
        saveUser(payload.user);
        setPendingEmail("");
        formEl.reset();
      },
      "Logged in.",
    );
  }

  function logoutLocal() {
    localStorage.removeItem("zentra-user");
    setUser(null);
    setBookings([]);
    setNotifications(emptyNotifications);
    showToast("Local session cleared.");
  }

  async function submitDestination(event) {
    event.preventDefault();
    const formEl = event.currentTarget;
    const form = new FormData(formEl);
    const lat = formValue(form, "lat");
    const long = formValue(form, "long");

    if (lat || long) {
      form.set(
        "coordinates",
        JSON.stringify({ lat: Number(lat), long: Number(long) }),
      );
    }

    form.delete("lat");
    form.delete("long");

    await runTask(
      "destination",
      async () => {
        await request("/destinations/", { method: "POST", body: form });
        formEl.reset();
        await loadPublicData();
      },
      "Destination created.",
    );
  }

  async function submitPackage(event) {
    event.preventDefault();
    const formEl = event.currentTarget;
    const form = new FormData(formEl);
    const body = {
      title: formValue(form, "title"),
      destination: formValue(form, "destination"),
      price: Number(formValue(form, "price", "0")),
      duration: {
        days: Number(formValue(form, "days", "0")),
        nights: Number(formValue(form, "nights", "0")),
      },
      itinerary: parseItinerary(formValue(form, "itinerary")),
      inclusions: splitList(formValue(form, "inclusions")),
      exclusions: splitList(formValue(form, "exclusions")),
      availability: Number(formValue(form, "availability", "0")),
    };
    const upload = new FormData();
    Object.entries(body).forEach(([key, value]) => {
      upload.set(key, typeof value === "object" ? JSON.stringify(value) : String(value));
    });
    for (const file of form.getAll("images")) {
      if (file instanceof File && file.size > 0) upload.append("images", file);
    }

    await runTask(
      "package",
      async () => {
        await request("/packages/", { method: "POST", body: upload });
        formEl.reset();
        await loadPublicData();
      },
      "Package created.",
    );
  }

  async function submitHotel(event) {
    event.preventDefault();
    const formEl = event.currentTarget;
    const form = new FormData(formEl);
    const roomTypes = form.getAll("roomType").map((_, index) => ({
      type: form.getAll("roomType")[index]?.toString().trim(),
      pricePerNight: Number(form.getAll("roomPrice")[index] || 0),
      capacity: Number(form.getAll("roomCapacity")[index] || 0),
      availableRooms: Number(form.getAll("roomAvailable")[index] || 0),
    })).filter((room) => room.type);
    form.delete("roomType");
    form.delete("roomPrice");
    form.delete("roomCapacity");
    form.delete("roomAvailable");
    form.set("features", JSON.stringify(splitList(formValue(form, "features"))));
    form.set("roomTypes", JSON.stringify(roomTypes));

    await runTask(
      "hotel",
      async () => {
        await request("/hotels/", { method: "POST", body: form });
        formEl.reset();
        await loadPublicData();
      },
      "Hotel created.",
    );
  }

  async function submitTransport(event) {
    event.preventDefault();
    const formEl = event.currentTarget;
    const form = new FormData(formEl);
    const body = Object.fromEntries(form.entries());
    body.price = Number(body.price);
    body.seatsAvailable = Number(body.seatsAvailable || 0);

    await runTask(
      "transport",
      async () => {
        await request("/transports/", { method: "POST", body: JSON.stringify(body) });
        formEl.reset();
        await loadPublicData();
      },
      "Transport added.",
    );
  }

  function openBookingModal(itemType, item) {
    setSelectedTarget(null);
    setReviews(null);
    setBookingDraft({ itemType, item });
  }

  async function confirmBooking({ itemType, item, guests, totalAmount }) {
    await runTask(
      `book-${item._id}`,
      async () => {
        const payload = await request("/bookings/", {
          method: "POST",
          body: JSON.stringify({
            itemType,
            itemId: item._id,
            guests: Number(guests),
            totalAmount: Number(totalAmount),
            travelDates: {},
          }),
        });
        const booking = payload.booking;
        if (booking?._id) {
          const receipt = {
            bookingId: booking._id,
            itemName: item.title || item.name || `${item.origin} to ${item.destination}`,
            itemType,
            guests,
            totalAmount,
            paidAt: new Date().toISOString(),
            paymentStatus: "completed",
          };
          setReceipts((current) => {
            const next = { ...current, [booking._id]: receipt };
            localStorage.setItem("zentra-receipts", JSON.stringify(next));
            return next;
          });
        }
        await loadPrivateData();
        setBookingDraft(null);
      },
      "Payment bypassed and receipt generated.",
    );
  }

  async function loadReviews(targetType, target, open = true) {
    if (open) setSelectedTarget({ targetType, target });
    const payload = await runTask("reviews", () => request(`/reviews/${target._id}`));
    if (payload) setReviews(payload);
  }

  async function submitReview({ rating, comment }) {
    if (!selectedTarget) return;
    await runTask(
      "review",
      async () => {
        await request("/reviews/", {
          method: "POST",
          body: JSON.stringify({
            targetType: selectedTarget.targetType,
            targetId: selectedTarget.target._id,
            rating: Number(rating || 5),
            comment: comment || "",
          }),
        });
        await loadReviews(selectedTarget.targetType, selectedTarget.target);
      },
      "Review posted.",
    );
  }

  async function markNotification(id) {
    await runTask(
      `note-${id}`,
      async () => {
        await request(`/notifications/${id}/read`, { method: "PATCH" });
        await loadPrivateData();
      },
      "Notification marked read.",
    );
  }

  async function deleteListing(collection, id) {
    await runTask(
      `delete-${id}`,
      async () => {
        await request(`/${collection}/${id}`, { method: "DELETE" });
        await loadPublicData();
      },
      "Listing deleted.",
    );
  }

  async function loadDashboard() {
    const path = user?.role === "admin" ? "/dashboard/stats" : "/dashboard/vendor-stats";
    const payload = await runTask("dashboard", () => request(path));
    if (payload) setDashboard(payload);
  }

  function toggleTheme() {
    setTheme((current) => (current === "dark" ? "light" : "dark"));
  }

  async function askGuide(message) {
    const userMessage = { role: "user", content: message };
    setChatMessages((current) => [...current, userMessage]);
    await runTask("chat", async () => {
      const payload = await request("/ai/chat", {
        method: "POST",
        body: JSON.stringify({ message }),
      });
      setChatMessages((current) => [
        ...current,
        { role: "assistant", content: payload.reply || "I couldn't process that." },
      ]);
    });
  }

  async function generateItinerary(payload) {
    await runTask("itinerary", async () => {
      const response = await request("/ai/generate-itinerary", {
        method: "POST",
        body: JSON.stringify(payload),
      });
      setItinerary(response.itinerary || []);
      setLastItineraryMeta(payload);
    });
  }

  async function saveGeneratedItinerary() {
    if (!lastItineraryMeta || itinerary.length === 0) return;
    await runTask(
      "save-itinerary",
      () =>
        request("/itineraries/", {
          method: "POST",
          body: JSON.stringify({
            destination: lastItineraryMeta.destination,
            title: `${lastItineraryMeta.destination} itinerary`,
            duration: `${lastItineraryMeta.days} Days`,
            budgetLevel: lastItineraryMeta.budget || "moderate",
            days: itinerary.map((day) => ({
              dayNumber: day.day,
              theme: day.title,
              activities: (day.activities || []).map((activity) => ({
                time: "",
                activity,
                location: "",
                costEstimate: "",
              })),
            })),
          }),
        }),
      "Itinerary saved.",
    );
  }

  return (
    <AppLayout
      user={user}
      toast={toast}
      notifications={notifications}
      theme={theme}
      onToggleTheme={toggleTheme}
    >
      <BookingModal
        booking={bookingDraft}
        busy={busy}
        onClose={() => setBookingDraft(null)}
        onConfirm={confirmBooking}
      />
      <ReviewModal
        user={user}
        selectedTarget={selectedTarget}
        reviews={reviews}
        busy={busy}
        onClose={() => setSelectedTarget(null)}
        onSubmit={submitReview}
      />
      <PageTransition>
        {loading ? (
          <div className="grid min-h-[420px] place-items-center text-muted-foreground">
            Loading Zentra...
          </div>
        ) : (
          <Routes>
            <Route
              path="/"
              element={<Home destinations={data.destinations} packages={data.packages} />}
            />
            <Route
              path="/sign-in"
              element={
                <SignIn
                  user={user}
                  pendingEmail={pendingEmail}
                  busy={busy}
                  onLogin={handleLogin}
                  onRegister={handleRegister}
                  onOtp={handleOtp}
                />
              }
            />
            <Route
              path="/sign-out"
              element={<SignOut user={user} onLogout={logoutLocal} />}
            />
            <Route
              path="/profile"
              element={<Profile user={user} onUserUpdate={saveUser} onLogout={logoutLocal} />}
            />
            <Route
              path="/notifications"
              element={
                <Notifications
                  user={user}
                  notifications={notifications}
                  busy={busy}
                  onMark={markNotification}
                />
              }
            />
            <Route
              path="/destinations"
              element={
                <Destinations
                  destinations={data.destinations}
                  search={search}
                  setSearch={setSearch}
                  refresh={loadPublicData}
                  user={user}
                  busy={busy}
                  selectedTarget={selectedTarget}
                  reviews={reviews}
                  onReview={loadReviews}
                  onSubmitReview={submitReview}
                />
              }
            />
            <Route
              path="/destinations/:id"
              element={
                <DestinationDetails
                  destinations={data.destinations}
                  user={user}
                  reviews={reviews}
                  onReview={loadReviews}
                  onLoadReviews={(destination) => loadReviews("Destination", destination, false)}
                />
              }
            />
            <Route
              path="/packages"
              element={
                <Packages
                  packages={data.packages}
                  user={user}
                  busy={busy}
                  selectedTarget={selectedTarget}
                  reviews={reviews}
                  onBook={openBookingModal}
                  onReview={loadReviews}
                  onSubmitReview={submitReview}
                />
              }
            />
            <Route
              path="/packages/:id"
              element={
                <PackageDetails
                  packages={data.packages}
                  user={user}
                  reviews={reviews}
                  busy={busy}
                  onBook={openBookingModal}
                  onReview={loadReviews}
                  onLoadReviews={(pkg) => loadReviews("Package", pkg, false)}
                />
              }
            />
            <Route
              path="/hotels"
              element={
                <Hotels
                  hotels={data.hotels}
                  user={user}
                  busy={busy}
                  selectedTarget={selectedTarget}
                  reviews={reviews}
                  onBook={openBookingModal}
                  onReview={loadReviews}
                  onSubmitReview={submitReview}
                />
              }
            />
            <Route
              path="/hotels/:id"
              element={
                <HotelDetails
                  hotels={data.hotels}
                  user={user}
                  reviews={reviews}
                  busy={busy}
                  onBook={openBookingModal}
                  onReview={loadReviews}
                  onLoadReviews={(hotel) => loadReviews("Hotel", hotel, false)}
                />
              }
            />
            <Route
              path="/transport"
              element={
                <Transport
                  transports={data.transports}
                  filter={transportFilter}
                  setFilter={setTransportFilter}
                  refresh={loadPublicData}
                  user={user}
                  busy={busy}
                  onBook={openBookingModal}
                />
              }
            />
            <Route
              path="/transport/:id"
              element={
                <TransportDetails
                  transports={data.transports}
                  user={user}
                  busy={busy}
                  onBook={openBookingModal}
                />
              }
            />
            <Route
              path="/bookings"
              element={<Bookings user={user} bookings={bookings} receipts={receipts} onRefresh={loadPrivateData} />}
            />
            <Route
              path="/create"
              element={
                <Create
                  user={user}
                  destinations={data.destinations}
                  busy={busy}
                  onDestination={submitDestination}
                  onPackage={submitPackage}
                  onHotel={submitHotel}
                  onTransport={submitTransport}
                />
              }
            />
            <Route
              path="/manage"
              element={<Manage user={user} data={data} busy={busy} onDelete={deleteListing} />}
            />
            <Route
              path="/ai-guide"
              element={
                <AiGuide
                  user={user}
                  busy={busy}
                  messages={chatMessages}
                  itinerary={itinerary}
                  onChat={askGuide}
                  onItinerary={generateItinerary}
                  onSaveItinerary={saveGeneratedItinerary}
                />
              }
            />
            <Route
              path="/dashboard"
              element={
                <Dashboard
                  user={user}
                  dashboard={dashboard}
                  busy={busy}
                  onLoad={loadDashboard}
                />
              }
            />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        )}
      </PageTransition>
    </AppLayout>
  );
}
