import React from "react";
import { useNavigate } from "react-router-dom";

type User = {
  id: string;
  name: string;
  email?: string;
  phone?: string;
  role?: "priest" | "user";
  priestId?: string;
};

type AuthContextType = {
  user: User | null;
  token: string | null;
  login: (email: string, password: string) => Promise<User>;
  logout: () => void;
  registerPriest: (data: {
    name: string;
    phone: string;
    email?: string;
    bio?: string;
    location?: string;
    address?: string;
    city?: string;
    pincode?: string;
    experience?: string;
    specialties?: string;
    serviceModes?: string;
    languages?: string;
    education?: string;
    priceRange?: string;
    image?: string;
  }) => Promise<User>;
  authFetch: (input: RequestInfo, init?: RequestInit) => Promise<Response>;
  refreshMe: () => Promise<{ user: User; priest?: Record<string, unknown> | null } | null>;
};

const AuthContext = React.createContext<AuthContextType | undefined>(undefined);

const STORAGE_KEY = "pujaseva_auth_user";
const TOKEN_KEY = "pujaseva_auth_token";

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = React.useState<User | null>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? (JSON.parse(raw) as User) : null;
    } catch {
      return null;
    }
  });

  const navigate = useNavigate();

  const [token, setToken] = React.useState<string | null>(() => {
    try {
      return localStorage.getItem(TOKEN_KEY);
    } catch {
      return null;
    }
  });

  const persist = (u: User | null, t?: string | null) => {
    setUser(u);
    if (u) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(u));
    } else {
      localStorage.removeItem(STORAGE_KEY);
    }
    if (t) {
      setToken(t);
      localStorage.setItem(TOKEN_KEY, t);
    }
    if (t === null) {
      setToken(null);
      localStorage.removeItem(TOKEN_KEY);
    }
  };

  const authFetch = async (input: RequestInfo, init?: RequestInit) => {
    const base = import.meta.env.VITE_API_URL as string | undefined;
    let url: RequestInfo = input;
    if (typeof input === "string" && base && !/^https?:\/\//.test(input)) {
      url = `${base.replace(/\/$/, "")}${input.startsWith("/") ? "" : "/"}${input}`;
    }
    const headers = { ...(init && init.headers ? (init.headers as Record<string, string>) : {}), ...(token ? { Authorization: `Bearer ${token}` } : {}) };
    return fetch(url, { ...(init || {}), headers });
  };

  const login = async (email: string, password: string) => {
    const base = import.meta.env.VITE_API_URL as string | undefined;
    if (base) {
      // Attempt real backend auth
      const res = await fetch(`${base.replace(/\/$/, "")}/auth/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });
      if (!res.ok) {
        const err = await res.json().catch(() => ({}));
        throw new Error(err?.message || "Login failed");
      }
      const data = await res.json();
      const serverUser = data.user || data;
      const serverToken = data.token || data.accessToken || null;
      const u: User = {
        id: serverUser?.id || Date.now().toString(),
        name: serverUser?.name || email.split("@")[0],
        email,
        phone: serverUser?.phone,
        role: serverUser?.role || "user",
        priestId: serverUser?.priestId,
      };
      persist(u, serverToken);
      return u;
    }

    // Fallback to simple client-side mock auth logic
    return new Promise<User>((resolve, reject) => {
      setTimeout(() => {
        if (!email.includes("@") || password.length < 4) {
          reject(new Error("Invalid credentials"));
          return;
        }
      const u: User = { id: Date.now().toString(), name: email.split("@")[0], email, role: "user" };
        persist(u);
        resolve(u);
      }, 400);
    });
  };

  const logout = () => {
    persist(null, null);
    navigate("/");
  };

  const registerPriest = async (data: {
    name: string;
    phone: string;
    email?: string;
    bio?: string;
    location?: string;
    address?: string;
    city?: string;
    pincode?: string;
    experience?: string;
    specialties?: string;
    serviceModes?: string;
    languages?: string;
    education?: string;
    priceRange?: string;
    image?: string;
  }) => {
    const createLocalPriest = () => {
      const priestId = `priest_${Date.now()}`;
      const toList = (value?: string, fallback = "Hindi") =>
        (value || fallback)
          .split(",")
          .map((item) => item.trim())
          .filter(Boolean);
      const localPriest = {
        id: priestId,
        name: data.name,
        image: data.image || "",
        rating: 0,
        reviews: 0,
        location: data.location || "Location pending",
        address: data.address || data.location || "",
        distance: "Nearby",
        experience: data.experience || "Experience pending",
        specialties: toList(data.specialties, "General Puja"),
        serviceModes: toList(data.serviceModes, "In Person, Virtual"),
        priceRange: data.priceRange || "Pricing on request",
        available: true,
        bio: data.bio || "Profile details are being reviewed.",
        languages: toList(data.languages, "Hindi"),
        education: data.education || "Verification pending",
        phone: data.phone,
        email: data.email || "",
      };
      const existing = JSON.parse(localStorage.getItem("pujaseva_local_priests") || "[]");
      localStorage.setItem("pujaseva_local_priests", JSON.stringify([localPriest, ...existing]));
      const u: User = { id: `user_${Date.now()}`, name: data.name, phone: data.phone, email: data.email, role: "priest", priestId };
      persist(u);
      return u;
    };

    const base = import.meta.env.VITE_API_URL as string | undefined;
    if (base) {
      const res = await fetch(`${base.replace(/\/$/, "")}/priests`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      }).catch(() => undefined);
      if (!res) return createLocalPriest();
      if (!res.ok) {
        const err = await res.json().catch(() => ({}));
        throw new Error(err?.message || "Registration failed");
      }
      const resp = await res.json();
      const serverUser = resp.user || resp;
      const serverToken = resp.token || resp.accessToken || null;
      if (resp.priest) {
        try {
          const existing = JSON.parse(localStorage.getItem("pujaseva_local_priests") || "[]") as Array<Record<string, unknown>>;
          localStorage.setItem(
            "pujaseva_local_priests",
            JSON.stringify([resp.priest, ...existing.filter((item) => item?.id !== resp.priest.id)]),
          );
        } catch {
          localStorage.setItem("pujaseva_local_priests", JSON.stringify([resp.priest]));
        }
      }
      const u: User = {
        id: serverUser?.id || Date.now().toString(),
        name: serverUser?.name || data.name,
        email: serverUser?.email || data.email,
        phone: serverUser?.phone || data.phone,
        role: serverUser?.role || "priest",
        priestId: serverUser?.priestId || resp.priest?.id,
      };
      persist(u, serverToken);
      return u;
    }

    return new Promise<User>((resolve, reject) => {
      setTimeout(() => {
        if (!data.name || data.phone.length < 6) {
          reject(new Error("Invalid registration data"));
          return;
        }
        resolve(createLocalPriest());
      }, 500);
    });
  };

  const refreshMe = async () => {
    const base = import.meta.env.VITE_API_URL as string | undefined;
    if (!base || !token) return null;
    const res = await authFetch("/me");
    if (!res.ok) return null;
    const data = await res.json();
    if (data.user) {
      persist(
        {
          id: data.user.id,
          name: data.user.name,
          email: data.user.email,
          phone: data.user.phone,
          role: data.user.role || "user",
          priestId: data.user.priestId,
        },
        token,
      );
    }
    return data;
  };

  return <AuthContext.Provider value={{ user, token, login, logout, registerPriest, authFetch, refreshMe }}>{children}</AuthContext.Provider>;
};

export function useAuth() {
  const ctx = React.useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}
