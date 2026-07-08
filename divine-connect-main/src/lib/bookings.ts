const API_URL = (import.meta.env.VITE_API_URL as string | undefined)?.replace(/\/$/, "");

export type BookingPayload = {
  priestId: string;
  ritualId: string;
  ritualName: string;
  price: string;
  date: string;
  time: string;
  address: string;
  customerName?: string;
  customerPhone?: string;
};

export type Booking = BookingPayload & {
  id: string;
  priestName?: string;
  status: string;
  createdAt: string;
};

export const createBooking = async (payload: BookingPayload) => {
  const createLocalBooking = (): Booking => {
    const booking = {
      ...payload,
      id: `booking_${Date.now()}`,
      status: "pending",
      createdAt: new Date().toISOString(),
    };
    const existing = JSON.parse(localStorage.getItem("pujaseva_bookings") || "[]") as Booking[];
    localStorage.setItem("pujaseva_bookings", JSON.stringify([...existing, booking]));
    return booking;
  };

  if (!API_URL) return createLocalBooking();

  const response = await fetch(`${API_URL}/bookings`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  }).catch(() => undefined);

  if (!response) return createLocalBooking();

  const data = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(data?.message || "Unable to create booking.");
  return data.booking;
};
