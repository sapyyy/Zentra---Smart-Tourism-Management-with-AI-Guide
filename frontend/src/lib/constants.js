import {
  BedDouble,
  Bus,
  CalendarCheck,
  ChartNoAxesCombined,
  Compass,
  Home,
  PackagePlus,
  Plus,
  Settings,
} from "lucide-react";

export const roles = [
  { value: "visitor", label: "Visitor" },
  { value: "agency", label: "Agency" },
  { value: "hotel-owner", label: "Hotel Owner" },
  { value: "transport-owner", label: "Transport Owner" },
];

export const navItems = [
  { path: "/", label: "Home", icon: Home },
  { path: "/destinations", label: "Destinations", icon: Compass },
  { path: "/packages", label: "Packages", icon: PackagePlus },
  { path: "/hotels", label: "Hotels", icon: BedDouble },
  { path: "/transport", label: "Transport", icon: Bus },
  { path: "/bookings", label: "Bookings", icon: CalendarCheck },
  { path: "/create", label: "Create", icon: Plus },
  { path: "/manage", label: "Manage", icon: Settings },
  { path: "/dashboard", label: "Stats", icon: ChartNoAxesCombined },
];

export const creatorRoles = {
  destination: "admin",
  package: "agency",
  hotel: "hotel-owner",
  transport: "transport-owner",
};

export const vendorFeatures = [
  {
    icon: Compass,
    title: "AI-Powered Planning",
    desc: "Get personalized itineraries crafted by the Zentra travel guide.",
  },
  {
    icon: Bus,
    title: "Verified Vendors",
    desc: "Hotels, agencies, and transport owners work from one ecosystem.",
  },
  {
    icon: PackagePlus,
    title: "Complete Inventory",
    desc: "Browse destinations, packages, stays, transit, bookings, and reviews.",
  },
];
