import { useQuery } from "@tanstack/react-query";
import { samplePriests } from "@/data/priests";
import type { Priest } from "@/types/priest";

const API_URL = (import.meta.env.VITE_API_URL as string | undefined)?.replace(/\/$/, "");

const toStringArray = (value: unknown, fallback: string[] = []) => {
  if (Array.isArray(value)) return value.map(String).filter(Boolean);
  if (typeof value === "string") {
    return value
      .split(",")
      .map((item) => item.trim())
      .filter(Boolean);
  }
  return fallback;
};

const normalizePriest = (raw: Record<string, unknown>): Priest => ({
  id: String(raw.id ?? raw._id ?? crypto.randomUUID()),
  name: String(raw.name ?? "Registered Priest"),
  image: String(raw.image ?? raw.photoUrl ?? raw.avatarUrl ?? samplePriests[0].image),
  rating: Number(raw.rating ?? 0),
  reviews: Number(raw.reviews ?? raw.reviewCount ?? 0),
  location: String(raw.location ?? raw.city ?? "Location pending"),
  address: String(raw.address ?? raw.fullAddress ?? raw.location ?? raw.city ?? ""),
  distance: String(raw.distance ?? "Nearby"),
  experience: String(raw.experience ?? raw.yearsOfExperience ?? "Experience pending"),
  specialties: toStringArray(raw.specialties ?? raw.services, ["General Puja"]),
  serviceModes: toStringArray(raw.serviceModes ?? raw.serviceMode ?? raw.modes, ["In Person", "Virtual"]),
  pujaCounts:
    raw.pujaCounts && typeof raw.pujaCounts === "object"
      ? Object.fromEntries(
          Object.entries(raw.pujaCounts as Record<string, unknown>).map(([key, value]) => [key, Number(value) || 0]),
        )
      : undefined,
  priceRange: String(raw.priceRange ?? raw.pricing ?? "Pricing on request"),
  available: Boolean(raw.available ?? raw.isAvailable ?? true),
  bio: String(raw.bio ?? raw.about ?? "This priest has registered and profile details are being completed."),
  languages: toStringArray(raw.languages, ["Hindi"]),
  education: String(raw.education ?? raw.training ?? "Verification pending"),
  phone: String(raw.phone ?? raw.phoneNumber ?? ""),
  email: String(raw.email ?? ""),
});

const mergePriests = (primary: Priest[], secondary: Priest[]) => {
  const seen = new Set<string>();
  return [...primary, ...secondary].filter((priest) => {
    if (seen.has(priest.id)) return false;
    seen.add(priest.id);
    return true;
  });
};

const extractPriests = (data: unknown) => {
  if (Array.isArray(data)) return data;
  if (data && typeof data === "object") {
    const obj = data as Record<string, unknown>;
    if (Array.isArray(obj.priests)) return obj.priests;
    if (Array.isArray(obj.data)) return obj.data;
    if (Array.isArray(obj.results)) return obj.results;
  }
  return [];
};

const getLocalPriests = (): Priest[] => {
  try {
    const rows = JSON.parse(localStorage.getItem("pujaseva_local_priests") || "[]");
    return Array.isArray(rows)
      ? rows
          .filter((row): row is Record<string, unknown> => Boolean(row) && typeof row === "object")
          .map(normalizePriest)
      : [];
  } catch {
    return [];
  }
};

export const fetchPriests = async (): Promise<Priest[]> => {
  const localPriests = getLocalPriests();
  if (!API_URL) return mergePriests([...localPriests, ...samplePriests], []);

  const response = await fetch(`${API_URL}/priests`).catch(() => undefined);
  if (!response?.ok) return mergePriests([...localPriests, ...samplePriests], []);

  const rows = extractPriests(await response.json());
  const priests = rows
    .filter((row): row is Record<string, unknown> => Boolean(row) && typeof row === "object")
    .map(normalizePriest);

  return mergePriests([...localPriests, ...samplePriests], priests);
};

export const fetchPriestById = async (id: string): Promise<Priest | undefined> => {
  const localPriests = getLocalPriests();
  const launchPriest = [...localPriests, ...samplePriests].find((priest) => priest.id === id);
  if (launchPriest || !API_URL) return launchPriest;

  const response = await fetch(`${API_URL}/priests/${id}`).catch(() => undefined);
  if (!response) return [...localPriests, ...samplePriests].find((priest) => priest.id === id);
  if (response.status === 404) return undefined;
  if (!response.ok) throw new Error("Unable to load priest profile");

  const data = await response.json();
  const row = data && typeof data === "object" && "priest" in data ? (data as { priest: unknown }).priest : data;
  return row && typeof row === "object" ? normalizePriest(row as Record<string, unknown>) : undefined;
};

export const usePriests = () =>
  useQuery({
    queryKey: ["priests"],
    queryFn: fetchPriests,
    staleTime: 60_000,
  });

export const usePriest = (id?: string) =>
  useQuery({
    queryKey: ["priests", id],
    queryFn: () => fetchPriestById(id as string),
    enabled: Boolean(id),
    staleTime: 60_000,
  });
