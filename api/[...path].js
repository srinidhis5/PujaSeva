const crypto = require("crypto");
const { MongoClient } = require("mongodb");

const samplePriest = {
  id: "sample-1",
  name: "Sankaran Vadhiyar",
  image: "",
  rating: 0,
  reviews: 0,
  location: "Mambalam, Chennai",
  address: "15 Venkateswaran Street, West Mambalam, Chennai - 600041",
  distance: "Nearby",
  experience: "18 years",
  specialties: ["Sri Ganesh / Sri Ganapathi Puja", "Sri Satyanarayana Puja / Katha", "Griha Pravesh / Griha Pravesam", "Sri Navagraha Shanti / Homam", "Ayush Homam / Ayushya Havan", "Upanayanam / Janeu / Poonal", "Vivah / Vivaham / Kalyanam"],
  serviceModes: ["In Person", "Virtual"],
  pujaCounts: {
    "Sri Ganesh / Sri Ganapathi Puja": 50,
    "Sri Satyanarayana Puja / Katha": 65,
    "Griha Pravesh / Griha Pravesam": 25,
    "Sri Navagraha Shanti / Homam": 40,
  },
  priceRange: "Rs. 2,000 - Rs. 15,000",
  available: true,
  bio: "Sankaran Vadhiyar conducts homams, havans, vrathams, Griha Pravesh, Sri Navagraha Shanti, Upanayanam, Janeu support, and family ceremonies with clear samagri guidance.",
  languages: ["Tamil", "Sanskrit", "Hindi", "English"],
  education: "Veda and Agama studies",
  phone: "9444412345",
  email: "sankaran.vadhiyar@pujaseva.com",
  createdAt: new Date().toISOString(),
};

const samplePriests = [
  samplePriest,
  {
    ...samplePriest,
    id: "sample-2",
    name: "Kumar Vadhiyar",
    location: "Adayar, Chennai",
    address: "26, Radhakrishnan Road, Adayar, Chennai - 600068",
    experience: "15 years",
    bio: "Kumar Vadhiyar serves families for Sri Ganesh Puja, Sri Satyanarayana Katha, Griha Pravesh, Ayushya Havan, Namakarana, and auspicious family functions.",
    languages: ["Tamil", "Sanskrit", "Hindi", "Telugu", "English"],
    phone: "9444412346",
    email: "kumar.vadhiyar@pujaseva.com",
  },
  {
    ...samplePriest,
    id: "sample-3",
    name: "Sathya Vadhiyar",
    location: "Tiruvanmiyur, Chennai",
    address: "65 Tiruvallur Street, Tiruvanmiyur, Chennai - 600071",
    experience: "16 years",
    bio: "Sathya Vadhiyar performs Sri Satyanarayana Puja, Griha Pravesam, Sri Navagraha Homam, Upakarma support, and samskaras with attention to family customs.",
    languages: ["Tamil", "Sanskrit", "Kannada", "English"],
    phone: "9444412347",
    email: "sathya.vadhiyar@pujaseva.com",
  },
  {
    ...samplePriest,
    id: "sample-4",
    name: "Mohan Vadhiyar",
    location: "Adambakkam, Chennai",
    address: "No.16 Muthyal Reddy Nagar, Adambakkam, Chennai - 600088",
    experience: "20 years",
    bio: "Mohan Vadhiyar supports homams and havans, Griha Pravesh, Sri Navagraha Shanti, Vivah, Kalyanam, Shashtiabdapoorthi, and other milestone ceremonies.",
    languages: ["Tamil", "Sanskrit", "Telugu", "Hindi", "English"],
    phone: "9444412348",
    email: "mohan.vadhiyar@pujaseva.com",
  },
  {
    ...samplePriest,
    id: "sample-5",
    name: "Narayanan Vadhiyar",
    location: "Velachery, Chennai",
    address: "42, 100 Feet Road, Velachery, Chennai - 600042",
    experience: "14 years",
    bio: "Narayanan Vadhiyar performs Sri Ganesh or Sri Ganapathi Puja, Sri Satyanarayana Vratham, Griha Pravesam, Upanayanam, Vidyarambham, and Ayush Homam with complete preparation guidance.",
    languages: ["Tamil", "Sanskrit", "Malayalam", "English"],
    phone: "9444412349",
    email: "narayanan.vadhiyar@pujaseva.com",
  },
];

const memoryDb = globalThis.__pujasevaDb || {
  users: [],
  priests: samplePriests,
  bookings: [],
};

globalThis.__pujasevaDb = memoryDb;

const id = (prefix) => `${prefix}_${crypto.randomBytes(8).toString("hex")}`;
const tokenFor = (userId) => Buffer.from(`${userId}:${Date.now()}`).toString("base64url");

const publicPriest = (priest) => ({
  id: priest.id,
  name: priest.name,
  image: priest.image,
  rating: priest.rating,
  reviews: priest.reviews,
  location: priest.location,
  address: priest.address,
  city: priest.city,
  pincode: priest.pincode,
  distance: priest.distance,
  experience: priest.experience,
  specialties: priest.specialties,
  serviceModes: priest.serviceModes || ["In Person", "Virtual"],
  pujaCounts: priest.pujaCounts,
  priceRange: priest.priceRange,
  available: priest.available,
  bio: priest.bio,
  languages: priest.languages,
  education: priest.education,
  phone: priest.phone,
  email: priest.email,
});

const priestColumns = [
  "id",
  "name",
  "image",
  "rating",
  "reviews",
  "location",
  "address",
  "distance",
  "experience",
  "specialties",
  "serviceModes",
  "pujaCounts",
  "priceRange",
  "available",
  "bio",
  "languages",
  "education",
  "phone",
  "email",
  "createdAt",
];

const userColumns = ["id", "name", "email", "phone", "role", "priestId", "createdAt"];
const bookingColumns = [
  "id",
  "priestId",
  "priestName",
  "ritualId",
  "ritualName",
  "price",
  "date",
  "time",
  "address",
  "customerName",
  "customerPhone",
  "status",
  "createdAt",
];

const pickColumns = (row, columns) =>
  Object.fromEntries(columns.filter((key) => row[key] !== undefined).map((key) => [key, row[key]]));

const userIdFromAuth = (req) => {
  const value = String(req.headers.authorization || "");
  const token = value.startsWith("Bearer ") ? value.slice(7) : "";
  if (!token) return "";
  try {
    return Buffer.from(token, "base64url").toString("utf8").split(":")[0] || "";
  } catch {
    return "";
  }
};

const normalizeArray = (value, fallback) => {
  if (Array.isArray(value)) return value.map(String).filter(Boolean);
  if (typeof value === "string") {
    return value
      .split(",")
      .map((item) => item.trim())
      .filter(Boolean);
  }
  return fallback;
};

const bodyFrom = (req) => {
  if (!req.body) return {};
  if (typeof req.body === "string") {
    try {
      return JSON.parse(req.body);
    } catch {
      return {};
    }
  }
  return req.body;
};

const createPriest = (data) => ({
  id: id("priest"),
  name: String(data.name || "").trim(),
  image: String(data.image || data.photoUrl || ""),
  rating: Number(data.rating || 0),
  reviews: Number(data.reviews || 0),
  location: String(data.location || data.city || "Location pending"),
  address: String(data.address || data.fullAddress || data.location || data.city || ""),
  city: String(data.city || ""),
  pincode: String(data.pincode || ""),
  distance: String(data.distance || "Nearby"),
  experience: String(data.experience || data.yearsOfExperience || "Experience pending"),
  specialties: normalizeArray(data.specialties || data.services, ["General Puja"]),
  serviceModes: normalizeArray(data.serviceModes || data.serviceMode || data.modes, ["In Person", "Virtual"]),
  pujaCounts: data.pujaCounts && typeof data.pujaCounts === "object" ? data.pujaCounts : undefined,
  priceRange: String(data.priceRange || data.pricing || "Pricing on request"),
  available: data.available === undefined ? true : Boolean(data.available),
  bio: String(data.bio || "Profile details are being reviewed."),
  languages: normalizeArray(data.languages, ["Hindi"]),
  education: String(data.education || data.training || "Verification pending"),
  phone: String(data.phone || data.phoneNumber || "").trim(),
  email: String(data.email || "").trim().toLowerCase(),
  createdAt: new Date().toISOString(),
});

let mongoPromise;

const getMongoDb = async () => {
  if (!process.env.MONGODB_URI) return null;
  if (!mongoPromise) {
    const client = new MongoClient(process.env.MONGODB_URI);
    mongoPromise = client.connect().then((connectedClient) => {
      return connectedClient.db(process.env.MONGODB_DB || "pujaseva");
    });
  }
  return mongoPromise;
};

const supabaseRequest = async (path, options = {}) => {
  const url = `${process.env.SUPABASE_URL.replace(/\/$/, "")}/rest/v1/${path}`;
  const response = await fetch(url, {
    ...options,
    headers: {
      apikey: process.env.SUPABASE_SERVICE_ROLE_KEY,
      Authorization: `Bearer ${process.env.SUPABASE_SERVICE_ROLE_KEY}`,
      "Content-Type": "application/json",
      Prefer: "return=representation",
      ...(options.headers || {}),
    },
  });

  const text = await response.text();
  const data = text ? JSON.parse(text) : null;
  if (!response.ok) {
    throw new Error(data?.message || data?.hint || "Supabase request failed");
  }
  return data;
};

const getSupabaseStore = async () => {
  if (!process.env.SUPABASE_URL || !process.env.SUPABASE_SERVICE_ROLE_KEY) return null;

  try {
    await supabaseRequest("priests?on_conflict=id", {
      method: "POST",
      headers: {
        Prefer: "resolution=ignore-duplicates,return=representation",
      },
      body: JSON.stringify(samplePriests),
    });
  } catch (error) {
    if (error?.message === "fetch failed") return null;
    // Older Supabase tables may not yet include the latest launch-profile columns.
    // The API still serves samplePriests below so the frontend and bookings work.
  }

  try {
    await supabaseRequest("priests?select=id&limit=1");
  } catch (error) {
    if (error?.message === "fetch failed") return null;
  }

  return {
    persistent: true,
    name: "supabase",
    async priests() {
      const rows = await supabaseRequest("priests?select=*&order=createdAt.desc");
      const seen = new Set();
      return [...samplePriests, ...rows].filter((priest) => {
        if (seen.has(priest.id)) return false;
        seen.add(priest.id);
        return true;
      });
    },
    async priestById(priestId) {
      const launchPriest = samplePriests.find((item) => item.id === priestId);
      if (launchPriest) return launchPriest;
      const rows = await supabaseRequest(`priests?id=eq.${encodeURIComponent(priestId)}&select=*&limit=1`);
      return rows[0];
    },
    async insertPriest(priest) {
      await supabaseRequest("priests", {
        method: "POST",
        body: JSON.stringify(pickColumns(priest, priestColumns)),
      });
    },
    async updatePriest(priestId, updates) {
      const rows = await supabaseRequest(`priests?id=eq.${encodeURIComponent(priestId)}`, {
        method: "PATCH",
        body: JSON.stringify(pickColumns(updates, priestColumns.filter((key) => key !== "id" && key !== "createdAt"))),
      });
      return rows[0];
    },
    async userByEmail(email) {
      const rows = await supabaseRequest(`app_users?email=eq.${encodeURIComponent(email)}&select=*&limit=1`);
      return rows[0];
    },
    async userById(userId) {
      const rows = await supabaseRequest(`app_users?id=eq.${encodeURIComponent(userId)}&select=*&limit=1`);
      return rows[0];
    },
    async insertUser(user) {
      await supabaseRequest("app_users", {
        method: "POST",
        body: JSON.stringify(pickColumns(user, userColumns)),
      });
    },
    async insertBooking(booking) {
      await supabaseRequest("bookings", {
        method: "POST",
        body: JSON.stringify(pickColumns(booking, bookingColumns)),
      });
    },
    async bookings() {
      return supabaseRequest("bookings?select=*&order=createdAt.desc");
    },
  };
};

const getStore = async () => {
  const supabaseStore = await getSupabaseStore();
  if (supabaseStore) return supabaseStore;

  const mongoDb = await getMongoDb();
  if (!mongoDb) {
    return {
      persistent: false,
      name: "memory",
      async priests() {
        return memoryDb.priests;
      },
      async priestById(priestId) {
        return memoryDb.priests.find((item) => item.id === priestId);
      },
      async insertPriest(priest) {
        memoryDb.priests.unshift(priest);
      },
      async updatePriest(priestId, updates) {
        const index = memoryDb.priests.findIndex((item) => item.id === priestId);
        if (index === -1) return null;
        memoryDb.priests[index] = { ...memoryDb.priests[index], ...updates };
        return memoryDb.priests[index];
      },
      async userByEmail(email) {
        return memoryDb.users.find((item) => item.email === email);
      },
      async userById(userId) {
        return memoryDb.users.find((item) => item.id === userId);
      },
      async insertUser(user) {
        memoryDb.users.push(user);
      },
      async insertBooking(booking) {
        memoryDb.bookings.push(booking);
      },
      async bookings() {
        return memoryDb.bookings;
      },
    };
  }

  const priests = mongoDb.collection("priests");
  const users = mongoDb.collection("users");
  const bookings = mongoDb.collection("bookings");

  if ((await priests.countDocuments({})) === 0) {
    await priests.insertMany(samplePriests);
  }

  return {
    persistent: true,
    name: "mongodb",
    async priests() {
      return priests.find({}, { projection: { _id: 0 } }).sort({ createdAt: -1 }).toArray();
    },
    async priestById(priestId) {
      return priests.findOne({ id: priestId }, { projection: { _id: 0 } });
    },
    async insertPriest(priest) {
      await priests.insertOne(priest);
    },
    async updatePriest(priestId, updates) {
      await priests.updateOne({ id: priestId }, { $set: updates });
      return priests.findOne({ id: priestId }, { projection: { _id: 0 } });
    },
    async userByEmail(email) {
      return users.findOne({ email }, { projection: { _id: 0 } });
    },
    async userById(userId) {
      return users.findOne({ id: userId }, { projection: { _id: 0 } });
    },
    async insertUser(user) {
      await users.insertOne(user);
    },
    async insertBooking(booking) {
      await bookings.insertOne(booking);
    },
    async bookings() {
      return bookings.find({}, { projection: { _id: 0 } }).sort({ createdAt: -1 }).toArray();
    },
  };
};

module.exports = async (req, res) => {
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "GET,POST,PUT,DELETE,OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type,Authorization");

  if (req.method === "OPTIONS") return res.status(204).json({});

  const url = new URL(req.url, `https://${req.headers.host || "localhost"}`);
  const pathname = url.pathname.replace(/^\/api/, "").replace(/\/+$/, "") || "/";

  try {
    const store = await getStore();

    if (pathname === "/health") {
      return res.status(200).json({ ok: true, database: store.name });
    }

    if (req.method === "POST" && pathname === "/auth/login") {
      const body = bodyFrom(req);
      const email = String(body.email || "").trim().toLowerCase();
      const password = String(body.password || "");
      if (!email.includes("@") || password.length < 4) {
        return res.status(400).json({ message: "Enter a valid email and password." });
      }

      let user = await store.userByEmail(email);
      if (!user) {
        user = { id: id("user"), name: email.split("@")[0], email, role: "user", createdAt: new Date().toISOString() };
        await store.insertUser(user);
      }
      return res.status(200).json({ user, token: tokenFor(user.id) });
    }

    if (req.method === "GET" && pathname === "/me") {
      const userId = userIdFromAuth(req);
      if (!userId) return res.status(401).json({ message: "Login required." });
      const user = await store.userById(userId);
      if (!user) return res.status(404).json({ message: "User not found." });
      const priest = user.role === "priest" && user.priestId ? await store.priestById(user.priestId) : null;
      return res.status(200).json({ user, priest: priest ? publicPriest(priest) : null });
    }

    if (req.method === "GET" && pathname === "/priests") {
      const priests = await store.priests();
      return res.status(200).json({ priests: priests.map(publicPriest) });
    }

    if (req.method === "GET" && pathname.startsWith("/priests/")) {
      const priestId = decodeURIComponent(pathname.split("/")[2] || "");
      const priest = await store.priestById(priestId);
      if (!priest) return res.status(404).json({ message: "Priest not found" });
      return res.status(200).json({ priest: publicPriest(priest) });
    }

    if (req.method === "PUT" && pathname.startsWith("/priests/")) {
      const userId = userIdFromAuth(req);
      if (!userId) return res.status(401).json({ message: "Login required." });
      const user = await store.userById(userId);
      const priestId = decodeURIComponent(pathname.split("/")[2] || "");
      if (!user || user.role !== "priest" || user.priestId !== priestId) {
        return res.status(403).json({ message: "You can edit only your own Vadhiyar profile." });
      }

      const current = await store.priestById(priestId);
      if (!current) return res.status(404).json({ message: "Priest not found" });

      const updates = createPriest({ ...current, ...bodyFrom(req) });
      updates.id = current.id;
      updates.createdAt = current.createdAt;
      const updated = await store.updatePriest(priestId, updates);
      return res.status(200).json({ priest: publicPriest(updated || updates) });
    }

    if (req.method === "POST" && pathname === "/priests") {
      const priest = createPriest(bodyFrom(req));
      if (!priest.name) return res.status(400).json({ message: "Priest name is required." });
      if (priest.phone.length < 6) return res.status(400).json({ message: "Valid phone number is required." });
      if (!priest.location || priest.location === "Location pending") return res.status(400).json({ message: "Location is required." });
      if (!priest.experience || priest.experience === "Experience pending") return res.status(400).json({ message: "Experience is required." });
      if (!priest.bio || priest.bio === "Profile details are being reviewed.") return res.status(400).json({ message: "Short bio is required." });
      if (!priest.specialties.length) return res.status(400).json({ message: "At least one puja category is required." });

      await store.insertPriest(priest);
      const user = {
        id: id("user"),
        name: priest.name,
        email: priest.email || undefined,
        phone: priest.phone,
        role: "priest",
        priestId: priest.id,
        createdAt: new Date().toISOString(),
      };
      await store.insertUser(user);
      return res.status(201).json({ user, priest: publicPriest(priest), token: tokenFor(user.id) });
    }

    if (req.method === "POST" && pathname === "/bookings") {
      const body = bodyFrom(req);
      const priest = await store.priestById(body.priestId);
      if (!priest) return res.status(404).json({ message: "Priest not found." });
      if (!body.ritualId || !body.ritualName || !body.date || !body.time || !body.address) {
        return res.status(400).json({ message: "Ritual, date, time, and address are required." });
      }

      const booking = {
        id: id("booking"),
        priestId: priest.id,
        priestName: priest.name,
        ritualId: String(body.ritualId),
        ritualName: String(body.ritualName),
        price: String(body.price || ""),
        date: String(body.date),
        time: String(body.time),
        address: String(body.address),
        customerName: String(body.customerName || ""),
        customerPhone: String(body.customerPhone || ""),
        status: "pending",
        createdAt: new Date().toISOString(),
      };
      await store.insertBooking(booking);
      return res.status(201).json({ booking });
    }

    if (req.method === "GET" && pathname === "/bookings") {
      return res.status(200).json({ bookings: await store.bookings() });
    }

    return res.status(404).json({ message: "Route not found" });
  } catch (error) {
    return res.status(500).json({ message: error.message || "Request failed" });
  }
};
