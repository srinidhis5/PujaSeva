const http = require("http");
const fs = require("fs");
const path = require("path");
const crypto = require("crypto");

const PORT = Number(process.env.PORT || 3001);
const DATA_DIR = path.join(__dirname, "data");
const DB_FILE = path.join(DATA_DIR, "db.json");

const commonPujaCounts = {
  "Sri Ganesh / Sri Ganapathi Puja": 50,
  "Sri Satyanarayana Puja / Katha": 65,
  "Griha Pravesh / Griha Pravesam": 25,
  "Sri Navagraha Shanti / Homam": 40,
};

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
  pujaCounts: commonPujaCounts,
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

const emptyDb = {
  users: [],
  priests: samplePriests,
  bookings: [],
};

const ensureDb = () => {
  if (!fs.existsSync(DATA_DIR)) fs.mkdirSync(DATA_DIR, { recursive: true });
  if (!fs.existsSync(DB_FILE)) fs.writeFileSync(DB_FILE, JSON.stringify(emptyDb, null, 2));
};

const readDb = () => {
  ensureDb();
  try {
    const db = { ...emptyDb, ...JSON.parse(fs.readFileSync(DB_FILE, "utf8")) };
    const seen = new Set();
    db.priests = [...samplePriests, ...(Array.isArray(db.priests) ? db.priests : [])].filter((priest) => {
      if (seen.has(priest.id)) return false;
      seen.add(priest.id);
      return true;
    });
    return db;
  } catch {
    return { ...emptyDb };
  }
};

const writeDb = (db) => {
  ensureDb();
  fs.writeFileSync(DB_FILE, JSON.stringify(db, null, 2));
};

const send = (res, status, body) => {
  res.writeHead(status, {
    "Content-Type": "application/json",
    "Access-Control-Allow-Origin": process.env.CORS_ORIGIN || "*",
    "Access-Control-Allow-Methods": "GET,POST,PUT,DELETE,OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type,Authorization",
  });
  res.end(JSON.stringify(body));
};

const parseBody = (req) =>
  new Promise((resolve, reject) => {
    let body = "";
    req.on("data", (chunk) => {
      body += chunk;
      if (body.length > 1_000_000) {
        req.destroy();
        reject(new Error("Request body too large"));
      }
    });
    req.on("end", () => {
      if (!body) return resolve({});
      try {
        resolve(JSON.parse(body));
      } catch {
        reject(new Error("Invalid JSON body"));
      }
    });
  });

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
  distance: priest.distance,
  experience: priest.experience,
  specialties: priest.specialties,
  serviceModes: priest.serviceModes || ["In Person", "Virtual"],
  priceRange: priest.priceRange,
  available: priest.available,
  bio: priest.bio,
  languages: priest.languages,
  education: priest.education,
  phone: priest.phone,
  email: priest.email,
});

const normalizeArray = (value, fallback) => {
  if (Array.isArray(value)) return value.map(String).filter(Boolean);
  if (typeof value === "string") return value.split(",").map((item) => item.trim()).filter(Boolean);
  return fallback;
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
  priceRange: String(data.priceRange || data.pricing || "Pricing on request"),
  available: data.available === undefined ? true : Boolean(data.available),
  bio: String(data.bio || "Profile details are being reviewed."),
  languages: normalizeArray(data.languages, ["Hindi"]),
  education: String(data.education || data.training || "Verification pending"),
  phone: String(data.phone || data.phoneNumber || "").trim(),
  email: String(data.email || "").trim().toLowerCase(),
  createdAt: new Date().toISOString(),
});

const route = async (req, res) => {
  const url = new URL(req.url, `http://${req.headers.host}`);
  const pathname = url.pathname.replace(/\/+$/, "") || "/";

  if (req.method === "OPTIONS") return send(res, 204, {});
  if (pathname === "/health") return send(res, 200, { ok: true });

  const db = readDb();

  try {
    if (req.method === "POST" && pathname === "/auth/login") {
      const body = await parseBody(req);
      const email = String(body.email || "").trim().toLowerCase();
      const password = String(body.password || "");
      if (!email.includes("@") || password.length < 4) {
        return send(res, 400, { message: "Enter a valid email and password." });
      }

      let user = db.users.find((item) => item.email === email);
      if (!user) {
        user = { id: id("user"), name: email.split("@")[0], email, role: "user", createdAt: new Date().toISOString() };
        db.users.push(user);
        writeDb(db);
      }
      return send(res, 200, { user, token: tokenFor(user.id) });
    }

    if (req.method === "GET" && pathname === "/priests") {
      return send(res, 200, { priests: db.priests.map(publicPriest) });
    }

    if (req.method === "GET" && pathname.startsWith("/priests/")) {
      const priestId = decodeURIComponent(pathname.split("/")[2] || "");
      const priest = db.priests.find((item) => item.id === priestId) || samplePriests.find((item) => item.id === priestId);
      if (!priest) return send(res, 404, { message: "Priest not found" });
      return send(res, 200, { priest: publicPriest(priest) });
    }

    if (req.method === "POST" && pathname === "/priests") {
      const body = await parseBody(req);
      const priest = createPriest(body);
      if (!priest.name) return send(res, 400, { message: "Priest name is required." });
      if (priest.phone.length < 6) return send(res, 400, { message: "Valid phone number is required." });
      if (!priest.location || priest.location === "Location pending") return send(res, 400, { message: "Location is required." });
      if (!priest.experience || priest.experience === "Experience pending") return send(res, 400, { message: "Experience is required." });
      if (!priest.bio || priest.bio === "Profile details are being reviewed.") return send(res, 400, { message: "Short bio is required." });
      if (!priest.specialties.length) return send(res, 400, { message: "At least one puja category is required." });

      db.priests.push(priest);
      const user = {
        id: id("user"),
        name: priest.name,
        email: priest.email || undefined,
        phone: priest.phone,
        role: "priest",
        priestId: priest.id,
        createdAt: new Date().toISOString(),
      };
      db.users.push(user);
      writeDb(db);

      return send(res, 201, { user, priest: publicPriest(priest), token: tokenFor(user.id) });
    }

    if (req.method === "POST" && pathname === "/bookings") {
      const body = await parseBody(req);
      const priest = db.priests.find((item) => item.id === body.priestId) || samplePriests.find((item) => item.id === body.priestId);
      if (!priest) return send(res, 404, { message: "Priest not found." });
      if (!body.ritualId || !body.ritualName || !body.date || !body.time || !body.address) {
        return send(res, 400, { message: "Ritual, date, time, and address are required." });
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
      db.bookings.push(booking);
      writeDb(db);
      return send(res, 201, { booking });
    }

    if (req.method === "GET" && pathname === "/bookings") {
      return send(res, 200, { bookings: db.bookings });
    }

    return send(res, 404, { message: "Route not found" });
  } catch (error) {
    return send(res, 400, { message: error.message || "Request failed" });
  }
};

http.createServer(route).listen(PORT, () => {
  console.log(`Divine Connect API running on http://localhost:${PORT}`);
});
