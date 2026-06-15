import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Compass,
  MapPin,
  Search,
  Sparkles,
  Star,
} from "lucide-react";
import DestinationCard from "../components/cards/DestinationCard";
import PackageCard from "../components/cards/PackageCard";
import SectionHeader from "../components/common/SectionHeader";
import { Badge, Button, Input } from "../components/ui";
import { vendorFeatures } from "../lib/constants";

const fadeUp = {
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
};

export default function Home({ destinations, packages }) {
  const [search, setSearch] = useState("");
  const navigate = useNavigate();
  const featuredDestinations = destinations.slice(0, 6);
  const featuredPackages = packages.slice(0, 4);

  function handleSearch(event) {
    event.preventDefault();
    if (search.trim()) {
      navigate(`/destinations?search=${encodeURIComponent(search.trim())}`);
    }
  }

  return (
    <div>
      <section className="relative flex min-h-[82vh] items-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/8 via-background to-accent/5" />
        <div className="absolute right-20 top-20 h-[500px] w-[500px] rounded-full bg-primary/5 blur-[100px]" />
        <div className="absolute bottom-20 left-10 h-[400px] w-[400px] rounded-full bg-accent/5 blur-[100px]" />

        <div className="section-shell relative w-full py-20">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-3xl"
          >
            <Badge className="mb-6 px-4 py-1.5 text-sm">
              <Sparkles className="h-3 w-3" />
              Smart Tourism Platform
            </Badge>
            <h1 className="font-serif text-4xl font-bold leading-[1.1] tracking-tight sm:text-5xl lg:text-7xl">
              Discover Your Next
              <span className="block text-primary">Adventure</span>
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted-foreground sm:text-xl">
              AI-driven travel planning with curated destinations, packages,
              hotels, and transport in one clean workspace.
            </p>

            <form onSubmit={handleSearch} className="mt-10 flex max-w-md gap-2">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <Input
                  placeholder="Search destinations..."
                  value={search}
                  onChange={(event) => setSearch(event.target.value)}
                  className="h-12 pl-10"
                />
              </div>
              <Button type="submit" size="lg">Explore</Button>
            </form>

            <div className="mt-8 flex flex-wrap items-center gap-6 text-sm text-muted-foreground">
              <div className="flex items-center gap-1.5">
                <MapPin className="h-4 w-4 text-primary" />
                <span>{destinations.length}+ Destinations</span>
              </div>
              <div className="flex items-center gap-1.5">
                <Star className="h-4 w-4 text-accent" />
                <span>{packages.length}+ Packages</span>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="border-t border-border/50 py-20">
        <div className="section-shell grid gap-8 sm:grid-cols-3">
          {vendorFeatures.map((feature, index) => (
            <motion.div
              key={feature.title}
              {...fadeUp}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              className="group"
            >
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 transition-colors group-hover:bg-primary/20">
                <feature.icon className="h-5 w-5 text-primary" />
              </div>
              <h3 className="text-lg font-semibold">{feature.title}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                {feature.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </section>

      {featuredDestinations.length > 0 && (
        <section className="py-20">
          <div className="section-shell">
            <SectionHeader
              title="Popular Destinations"
              description="Handpicked places worth exploring"
              action={
                <Link to="/destinations">
                  <Button variant="ghost">
                    View All <ArrowRight className="h-4 w-4" />
                  </Button>
                </Link>
              }
            />
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {featuredDestinations.map((destination) => (
                <DestinationCard key={destination._id} destination={destination} />
              ))}
            </div>
          </div>
        </section>
      )}

      {featuredPackages.length > 0 && (
        <section className="bg-card/50 py-20">
          <div className="section-shell">
            <SectionHeader
              title="Travel Packages"
              description="Curated experiences by verified agencies"
              action={
                <Link to="/packages">
                  <Button variant="ghost">
                    View All <ArrowRight className="h-4 w-4" />
                  </Button>
                </Link>
              }
            />
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {featuredPackages.map((pkg) => (
                <PackageCard key={pkg._id} pkg={pkg} />
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="py-24">
        <div className="section-shell">
          <motion.div
            {...fadeUp}
            className="relative overflow-hidden rounded-3xl bg-primary p-10 text-center text-primary-foreground sm:p-16"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-primary via-primary to-primary/80" />
            <div className="absolute right-0 top-0 h-80 w-80 rounded-full bg-white/5 blur-3xl" />
            <div className="relative">
              <h2 className="font-serif text-3xl font-bold sm:text-4xl">
                Ready to plan your trip?
              </h2>
              <p className="mx-auto mt-4 max-w-lg text-primary-foreground/80">
                Let Zentra create a personalized itinerary around your budget,
                destination, and interests.
              </p>
              <Link to="/ai-guide">
                <Button size="lg" variant="secondary" className="mt-8">
                  <Sparkles className="h-4 w-4" />
                  Try AI Guide
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      <footer className="border-t border-border py-12">
        <div className="section-shell flex flex-col items-center justify-between gap-4 sm:flex-row">
          <div className="flex items-center gap-2">
            <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-primary">
              <Compass className="h-3.5 w-3.5 text-primary-foreground" />
            </div>
            <span className="font-bold">Zentra</span>
          </div>
          <p className="text-sm text-muted-foreground">
            2026 Zentra. Smart Tourism Platform.
          </p>
        </div>
      </footer>
    </div>
  );
}
