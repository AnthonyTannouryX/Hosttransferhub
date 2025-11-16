import { Navigation } from "@/components/Navigation";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { redPin } from "@/lib/leaflet-icons";

import {
  MapPin,
  Phone,
  Clock,
  Star,
  Search,
  Navigation as NavIcon,
  DollarSign,
  Zap,
  Shield,
  Globe,
} from "lucide-react";
import { useEffect, useMemo, useState } from "react";

// ✅ Leaflet imports
import { MapContainer, TileLayer, Marker, Popup, useMap } from "react-leaflet";
import L from "@/lib/leaflet-icons"; // fixes marker icons for Vite
// import "leaflet/dist/leaflet.css"; // if not already global

// --------------------------------------
// Types
// --------------------------------------
type Store = {
  id: string;
  store_name: string;
  address: string | null;
  city: string | null;
  country: string | null;
  latitude: number;
  longitude: number;
  phone: string | null;
  status: "active" | "inactive" | "pending";
};

type Suggestion = { id: string; store_name: string };

// --------------------------------------
// Small helpers (fetch + map center tracker)
// --------------------------------------
async function getStores(params: Record<string, string | number | boolean | undefined>) {
  const qs = new URLSearchParams();
  Object.entries(params).forEach(([k, v]) => {
    if (v !== undefined && v !== null && v !== "") qs.append(k, String(v));
  });
  const res = await fetch(`http://localhost:8000/api/public/stores?${qs.toString()}`);
  if (!res.ok) throw new Error("Failed to load stores");
  const json = await res.json();
  return (json?.data ?? []) as Store[];
}

async function getSuggestions(q: string): Promise<Suggestion[]> {
  const res = await fetch(
    `http://localhost:8000/api/public/store-suggestions?q=${encodeURIComponent(q)}`
  );
  if (!res.ok) return [];
  const json = await res.json();
  return (json?.data ?? []) as Suggestion[];
}

function FitToMarkers({ points }: { points: [number, number][] }) {
  const map = useMap();
  useEffect(() => {
      if (!points.length) return;
      const bounds = L.latLngBounds(points.map(([lat, lng]) => L.latLng(lat, lng)));
      map.fitBounds(bounds, { padding: [40, 40] });
      // No cleanup needed
    }, [points, map]);
  return null;
}

function TrackCenter({ onChange }: { onChange: (lat: number, lng: number) => void }) {
  const map = useMap();
  useEffect(() => {
    const handler = () => {
      const c = map.getCenter();
      onChange(c.lat, c.lng);
    };
    map.on("moveend", handler);
    handler(); // initial
    return () => map.off("moveend", handler);
  }, [map, onChange]);
  return null;
}

// --------------------------------------
// Page
// --------------------------------------
export default function AgentMap() {
  const [searchLocation, setSearchLocation] = useState("");
  const [selectedFilter, setSelectedFilter] = useState("all");

  // ✅ Real stores from backend for the MAP
  const [stores, setStores] = useState<Store[]>([]);
  const points = useMemo<[number, number][]>(() => stores.map((s) => [s.latitude, s.longitude]), [stores]);
  const initialCenter: [number, number] = points[0] ?? [40.7128, -74.006]; // NYC fallback

  // map center + radius for backend "near me"
  const [mapCenter, setMapCenter] = useState<[number, number]>(initialCenter);
  const [radiusKm] = useState(5);

  // suggestions state
  const [suggestions, setSuggestions] = useState<Suggestion[]>([]);
  const [showSuggestions, setShowSuggestions] = useState(false);

  // unified fetch based on current UI state
  const fetchAndSetStores = async () => {
    const [lat, lng] = mapCenter;

    const params: Record<string, string | number | boolean | undefined> = {
      q: searchLocation || undefined,
      lat,
      lng,
      radius_km: radiusKm,
      sort: "distance",
    };

    if (selectedFilter === "open") params.open_now = true;
    if (selectedFilter === "cash-in") params.type = "cash_in";
    if (selectedFilter === "cash-out") params.type = "cash_out";
    if (selectedFilter === "mobile") params.type = "mobile_wallet";

    try {
      const data = await getStores(params);
      setStores(data);
    } catch {
      setStores([]);
    }
  };

  // initial load
  useEffect(() => {
    fetchAndSetStores();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // refetch when the tab changes
  useEffect(() => {
    fetchAndSetStores();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedFilter]);

  // fetch suggestions as user types (debounced)
  useEffect(() => {
    if (searchLocation.trim().length < 2) {
      setSuggestions([]);
      setShowSuggestions(false);
      return;
    }
    const controller = new AbortController();
    const t = setTimeout(async () => {
      try {
        const items = await getSuggestions(searchLocation);
        setSuggestions(items);
        setShowSuggestions(true);
      } catch {
        setSuggestions([]);
      }
    }, 300);
    return () => {
      clearTimeout(t);
      controller.abort();
    };
  }, [searchLocation]);

  const agents = [
    {
      id: "1",
      name: "Downtown Store #1247",
      address: "123 Main Street, Downtown District",
      city: "New York, NY 10001",
      phone: "+1 (555) 123-4567",
      rating: 4.8,
      reviews: 127,
      distance: "0.3 miles",
      status: "open",
      hours: "9:00 AM - 8:00 PM",
      services: ["Cash In", "Cash Out", "Mobile Wallet"],
      commission: "2.5%",
      image: "🏪",
    },
    {
      id: "2",
      name: "Central Plaza Store",
      address: "456 Central Avenue",
      city: "New York, NY 10002",
      phone: "+1 (555) 234-5678",
      rating: 4.6,
      reviews: 89,
      distance: "0.8 miles",
      status: "open",
      hours: "8:00 AM - 9:00 PM",
      services: ["Cash In", "Cash Out", "Bank Transfer"],
      commission: "2.8%",
      image: "🏬",
    },
    {
      id: "3",
      name: "Westside Convenience",
      address: "789 West Street",
      city: "New York, NY 10003",
      phone: "+1 (555) 345-6789",
      rating: 4.4,
      reviews: 56,
      distance: "1.2 miles",
      status: "busy",
      hours: "10:00 AM - 7:00 PM",
      services: ["Cash In", "Mobile Wallet"],
      commission: "3.0%",
      image: "🏪",
    },
    {
      id: "4",
      name: "Financial District Store",
      address: "321 Wall Street",
      city: "New York, NY 10004",
      phone: "+1 (555) 456-7890",
      rating: 4.9,
      reviews: 203,
      distance: "1.5 miles",
      status: "open",
      hours: "7:00 AM - 10:00 PM",
      services: ["Cash In", "Cash Out", "Bank Transfer", "Mobile Wallet"],
      commission: "2.2%",
      image: "🏦",
    },
  ];

  const filters = [
    { value: "all", label: "All Stores", icon: Globe },
    { value: "open", label: "Open Now", icon: Clock },
    { value: "cash-in", label: "Cash In", icon: DollarSign },
    { value: "cash-out", label: "Cash Out", icon: DollarSign },
    { value: "mobile", label: "Mobile Wallet", icon: Zap },
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case "open":
        return "bg-success/10 text-success";
      case "busy":
        return "bg-warning/10 text-warning";
      case "closed":
        return "bg-destructive/10 text-destructive";
      default:
        return "bg-muted/10 text-muted-foreground";
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case "open":
        return "Open";
      case "busy":
        return "Busy";
      case "closed":
        return "Closed";
      default:
        return "Unknown";
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Navigation role="user" />

      <main className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">Find Agent Stores</h1>
          <p className="text-muted-foreground">Locate nearby agent stores for cash operations</p>
        </div>

        {/* Search and Filters */}
        <Card className="shadow-card border-none mb-6">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Search className="w-5 h-5 text-primary" />
              Search & Filter
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex gap-4 mb-4">
              <div className="flex-1">
                {/* Input with suggestions */}
                <div className="relative w-full">
                  <Input
                    placeholder="Enter your location or address"
                    value={searchLocation}
                    onChange={(e) => setSearchLocation(e.target.value)}
                    className="text-lg"
                    onFocus={() => setShowSuggestions(true)}
                    onBlur={() => setTimeout(() => setShowSuggestions(false), 200)}
                  />
                  {showSuggestions && suggestions.length > 0 && (
                    <div className="absolute z-50 bg-white border border-gray-200 rounded-md mt-1 w-full shadow-md">
                      {suggestions.map((s) => (
                        <div
                          key={s.id}
                          className="px-3 py-2 cursor-pointer hover:bg-gray-100 text-sm"
                          onClick={() => {
                            setSearchLocation(s.store_name);
                            setShowSuggestions(false);
                          }}
                        >
                          {s.store_name}
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
              <Button className="gradient-hero text-white border-0" onClick={fetchAndSetStores}>
                <Search className="w-4 h-4 mr-2" />
                Search
              </Button>
            </div>

            <div className="flex flex-wrap gap-2">
              {filters.map((filter) => {
                const Icon = filter.icon;
                return (
                  <Button
                    key={filter.value}
                    variant={selectedFilter === filter.value ? "default" : "outline"}
                    size="sm"
                    onClick={() => setSelectedFilter(filter.value)}
                    className="flex items-center gap-2"
                  >
                    <Icon className="w-4 h-4" />
                    {filter.label}
                  </Button>
                );
              })}
            </div>
          </CardContent>
        </Card>

        {/* ✅ Real Interactive Map */}
        <Card className="shadow-card border-none mb-6">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <MapPin className="w-5 h-5 text-primary" />
              Interactive Map
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div
              className="rounded-lg overflow-hidden"
              style={{ height: 384, width: "100%", border: "1px solid hsl(var(--border))" }}
            >
              <MapContainer center={initialCenter} zoom={13} scrollWheelZoom style={{ height: "100%", width: "100%" }}>
                <TileLayer
                  url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                  attribution="&copy; OpenStreetMap contributors"
                />

                <FitToMarkers points={points} />
                <TrackCenter onChange={(lat, lng) => setMapCenter([lat, lng])} />

                {stores.map((s) => (
                  <Marker key={s.id} position={[s.latitude, s.longitude]} icon={redPin}>
                    <Popup>
                      <div style={{ lineHeight: 1.3 }}>
                        <strong>{s.store_name}</strong>
                        <br />
                        {s.address ? `${s.address}, ` : ""}
                        {s.city}
                        {s.country ? `, ${s.country}` : ""}
                        <br />
                        {s.phone && (
                          <>
                            📞 {s.phone}
                            <br />
                          </>
                        )}
                        Status: <b>{s.status}</b>
                      </div>
                    </Popup>
                  </Marker>
                ))}
              </MapContainer>
            </div>
          </CardContent>
        </Card>

        {/* Agent List (your existing mock cards) */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {agents.map((agent) => (
            <Card key={agent.id} className="shadow-card hover:shadow-elegant transition-smooth border-none">
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-3">
                    <div className="text-2xl">{agent.image}</div>
                    <div>
                      <CardTitle className="text-lg">{agent.name}</CardTitle>
                      <div className="flex items-center gap-2 mt-1">
                        <Badge variant="secondary" className={getStatusColor(agent.status)}>
                          {getStatusText(agent.status)}
                        </Badge>
                        <span className="text-sm text-muted-foreground">{agent.distance}</span>
                      </div>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="flex items-center gap-1">
                      <Star className="w-4 h-4 text-warning fill-warning" />
                      <span className="font-semibold">{agent.rating}</span>
                    </div>
                    <p className="text-xs text-muted-foreground">{agent.reviews} reviews</p>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <div className="flex items-start gap-2">
                    <MapPin className="w-4 h-4 text-muted-foreground mt-1" />
                    <div>
                      <p className="text-sm font-medium">{agent.address}</p>
                      <p className="text-sm text-muted-foreground">{agent.city}</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <Phone className="w-4 h-4 text-muted-foreground" />
                    <span className="text-sm">{agent.phone}</span>
                  </div>

                  <div className="flex items-center gap-2">
                    <Clock className="w-4 h-4 text-muted-foreground" />
                    <span className="text-sm">{agent.hours}</span>
                  </div>
                </div>

                <div>
                  <p className="text-sm font-medium mb-2">Available Services</p>
                  <div className="flex flex-wrap gap-1">
                    {agent.services.map((service, index) => (
                      <Badge key={index} variant="outline" className="text-xs">
                        {service}
                      </Badge>
                    ))}
                  </div>
                </div>

                <div className="flex items-center justify-between pt-2 border-t">
                  <div className="text-sm">
                    <span className="text-muted-foreground">Commission: </span>
                    <span className="font-semibold">{agent.commission}</span>
                  </div>
                  <div className="flex gap-2">
                    <Button variant="outline" size="sm">
                      <Phone className="w-4 h-4 mr-1" />
                      Call
                    </Button>
                    <Button variant="outline" size="sm">
                      <NavIcon className="w-4 h-4 mr-1" />
                      Directions
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Quick Stats */}
        <Card className="shadow-card border-none mt-8">
          <CardHeader>
            <CardTitle>Agent Network Overview</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid gap-6 md:grid-cols-4">
              <div className="text-center">
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mx-auto mb-3">
                  <MapPin className="w-6 h-6 text-primary" />
                </div>
                <p className="text-2xl font-bold">847</p>
                <p className="text-sm text-muted-foreground">Active Agents</p>
              </div>
              <div className="text-center">
                <div className="w-12 h-12 rounded-xl bg-success/10 flex items-center justify-center mx-auto mb-3">
                  <Globe className="w-6 h-6 text-success" />
                </div>
                <p className="text-2xl font-bold">150+</p>
                <p className="text-sm text-muted-foreground">Countries</p>
              </div>
              <div className="text-center">
                <div className="w-12 h-12 rounded-xl bg-warning/10 flex items-center justify-center mx-auto mb-3">
                  <Clock className="w-6 h-6 text-warning" />
                </div>
                <p className="text-2xl font-bold">24/7</p>
                <p className="text-sm text-muted-foreground">Support</p>
              </div>
              <div className="text-center">
                <div className="w-12 h-12 rounded-xl bg-secondary/10 flex items-center justify-center mx-auto mb-3">
                  <Shield className="w-6 h-6 text-secondary" />
                </div>
                <p className="text-2xl font-bold">99.9%</p>
                <p className="text-sm text-muted-foreground">Success Rate</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </main>
    </div>
  );
}
