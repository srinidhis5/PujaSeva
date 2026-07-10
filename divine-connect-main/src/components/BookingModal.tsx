import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "./ui/dialog";
import { Button } from "./ui/button";
import { Calendar, Clock, MapPin, CheckCircle, IndianRupee, CreditCard, WalletCards, ExternalLink } from "lucide-react";
import { Badge } from "./ui/badge";
import { toast } from "@/hooks/use-toast";
import { createBooking, type Booking } from "@/lib/bookings";
import { useAuth } from "@/context/AuthContext";

interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
  priest: {
    id: string;
    name: string;
    image: string;
    priceRange: string;
    serviceModes?: string[];
  } | null;
}

const timeSlots = [
  "6:00 AM", "7:00 AM", "8:00 AM", "9:00 AM", "10:00 AM", "11:00 AM",
  "2:00 PM", "3:00 PM", "4:00 PM", "5:00 PM", "6:00 PM"
];

const rituals = [
  { id: "ganapathi-homam", name: "Sri Ganesh / Sri Ganapathi Puja", price: "2,500" },
  { id: "satyanarayana-vratham", name: "Sri Satyanarayana Puja / Katha", price: "3,500" },
  { id: "griha-pravesam", name: "Griha Pravesh / Griha Pravesam", price: "5,500" },
  { id: "navagraha-homam", name: "Sri Navagraha Shanti / Homam", price: "4,500" },
  { id: "ayush-homam", name: "Ayush Homam / Ayushya Havan", price: "4,500" },
  { id: "upanayanam-poonal", name: "Upanayanam / Janeu / Poonal", price: "12,000" },
  { id: "namakarana-naamkaran", name: "Namakarana / Naamkaran", price: "2,500" },
  { id: "aksharabhyasam-vidyarambham", name: "Aksharabhyasam / Vidyarambham", price: "2,500" },
  { id: "vivaham-kalyanam", name: "Vivah / Vivaham / Kalyanam", price: "15,000" },
  { id: "shashtiabdapoorthi", name: "Shashtiabdapoorthi / Ugraratha Shanti", price: "12,000" },
  { id: "sathabhishekam", name: "Sathabhishekam / Bhima Ratha Shanti", price: "12,000" },
];

const modeOptions = ["Physical", "Virtual", "Both"];

const bookingSteps = [
  { number: 1, label: "Ritual" },
  { number: 2, label: "Date" },
  { number: 3, label: "Time" },
  { number: 4, label: "Location" },
  { number: 5, label: "Gateway" },
  { number: 6, label: "Pay" },
];

const gateways = ["BillDesk", "Razorpay"];
const paymentMethods = ["Debit Card / Credit Card", "GPay / PhonePe / Amazon Pay"];

const toLocalDateValue = (date: Date) => {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
};

const buildAvailability = (priestId: string) => {
  const seed = priestId.split("").reduce((total, char) => total + char.charCodeAt(0), 0);
  const today = new Date();
  return Array.from({ length: 21 }, (_, index) => {
    const date = new Date(today);
    date.setDate(today.getDate() + index);
    const value = toLocalDateValue(date);
    const booked = (index + seed) % 5 === 0 || (index + seed) % 9 === 0;
    return {
      value,
      label: date.toLocaleDateString("en-IN", { day: "2-digit", month: "short" }),
      weekday: date.toLocaleDateString("en-IN", { weekday: "short" }),
      booked,
    };
  });
};

const BookingModal = ({ isOpen, onClose, priest }: BookingModalProps) => {
  const [step, setStep] = useState(1);
  const [selectedDate, setSelectedDate] = useState("");
  const [selectedTime, setSelectedTime] = useState("");
  const [selectedRitual, setSelectedRitual] = useState("");
  const [serviceMode, setServiceMode] = useState("");
  const [address, setAddress] = useState("");
  const { user } = useAuth();
  const [customerName, setCustomerName] = useState(user?.name || "");
  const [customerPhone, setCustomerPhone] = useState(user?.phone || "");
  const [paymentGateway, setPaymentGateway] = useState("");
  const [paymentMethod, setPaymentMethod] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [confirmedBooking, setConfirmedBooking] = useState<Booking | null>(null);
  const [paymentComplete, setPaymentComplete] = useState(false);

  const selectedRitualDetails = rituals.find((ritual) => ritual.id === selectedRitual);
  const mapUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`;
  const availability = priest ? buildAvailability(priest.id) : [];
  const selectedAvailability = availability.find((date) => date.value === selectedDate);
  const availableDates = availability.filter((date) => !date.booked).length;
  const bookedDates = availability.filter((date) => date.booked).length;
  const isDateBooked = Boolean(selectedAvailability?.booked);
  const bookedTimeSlots = selectedDate
    ? timeSlots.filter((_, index) => ((index + selectedDate.charCodeAt(9) + priest.id.length) % 4 === 0))
    : [];

  const handleNext = () => {
    if (step < 6) setStep(step + 1);
  };

  const handleBack = () => {
    if (step > 1) setStep(step - 1);
  };

  const resetForm = () => {
    setStep(1);
    setSelectedDate("");
    setSelectedTime("");
    setSelectedRitual("");
    setServiceMode("");
    setAddress("");
    setCustomerName(user?.name || "");
    setCustomerPhone(user?.phone || "");
    setPaymentGateway("");
    setPaymentMethod("");
    setConfirmedBooking(null);
    setPaymentComplete(false);
  };

  const handleConfirmBooking = async () => {
    if (!selectedRitualDetails || !priest) return;

    try {
      setIsSubmitting(true);
      const booking = await createBooking({
        priestId: priest.id,
        ritualId: selectedRitualDetails.id,
        ritualName: selectedRitualDetails.name,
        price: selectedRitualDetails.price,
        date: selectedDate,
        time: selectedTime,
        address: `${serviceMode}: ${address}`,
        customerName,
        customerPhone,
      });
      setConfirmedBooking({
        ...booking,
        priestName: booking.priestName || priest.name,
      });
      setStep(5);
      toast({
        title: "Booking confirmed",
        description: "Choose a payment gateway to complete payment.",
      });
    } catch (err: any) {
      toast({
        title: "Booking failed",
        description: err?.message || "Unable to create booking.",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const completePayment = () => {
    setPaymentComplete(true);
    toast({
      title: "Payment page completed",
      description: "Your booking and payment selection are ready.",
    });
  };

  if (!priest) return null;

  return (
    <Dialog open={isOpen} onOpenChange={(open) => {
      if (!open) {
        resetForm();
        onClose();
      }
    }}>
      <DialogContent className="sm:max-w-[560px] max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="font-serif text-2xl">Book {priest.name}</DialogTitle>
          <DialogDescription>
            Select the puja, confirm function details, and continue to payment.
          </DialogDescription>
        </DialogHeader>

        <div className="grid grid-cols-6 gap-2 mb-6">
          {bookingSteps.map((item) => (
            <div key={item.number} className="flex flex-col items-center text-center">
              <div
                className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium transition-all ${
                  step >= item.number
                    ? "gradient-primary text-primary-foreground"
                    : "bg-muted text-muted-foreground"
                }`}
              >
                {step > item.number ? <CheckCircle className="w-4 h-4" /> : item.number}
              </div>
              <span className={`mt-1 text-[10px] font-medium ${step >= item.number ? "text-saffron" : "text-muted-foreground"}`}>
                {item.label}
              </span>
            </div>
          ))}
        </div>

        {step === 1 && (
          <div className="space-y-4">
            <div>
              <h3 className="mb-3 font-medium">Mode</h3>
              <div className="grid grid-cols-3 gap-3">
                {modeOptions.map((mode) => (
                  <button
                    key={mode}
                    onClick={() => setServiceMode(mode)}
                    className={`rounded-xl border-2 p-3 text-sm font-semibold transition-all ${
                      serviceMode === mode ? "border-primary bg-primary/5 text-saffron" : "border-border hover:border-primary/50"
                    }`}
                  >
                    {mode}
                  </button>
                ))}
              </div>
            </div>
            <h3 className="font-medium">Select Puja Type</h3>
            <div className="grid gap-3">
              {rituals.map((ritual) => (
                <button
                  key={ritual.id}
                  onClick={() => setSelectedRitual(ritual.id)}
                  className={`p-4 rounded-xl border-2 text-left transition-all ${
                    selectedRitual === ritual.id
                      ? "border-primary bg-primary/5"
                      : "border-border hover:border-primary/50"
                  }`}
                >
                  <div className="flex items-center justify-between gap-3">
                    <span className="font-medium">{ritual.name}</span>
                    <Badge variant="gold" className="flex items-center gap-1">
                      <IndianRupee className="w-3 h-3" />
                      {ritual.price}
                    </Badge>
                  </div>
                </button>
              ))}
            </div>
          </div>
        )}

        {step === 2 && (
          <div className="space-y-4">
            <h3 className="font-medium flex items-center gap-2">
              <Calendar className="w-5 h-5 text-primary" />
              Availability Calendar
            </h3>
            <div className="grid grid-cols-2 gap-3">
              <div className="rounded-xl border border-green-600/20 bg-green-50 p-3 text-green-800">
                <p className="text-xs font-medium">Available</p>
                <p className="text-2xl font-bold">{availableDates}</p>
              </div>
              <div className="rounded-xl border border-red-600/20 bg-red-50 p-3 text-red-800">
                <p className="text-xs font-medium">Booked</p>
                <p className="text-2xl font-bold">{bookedDates}</p>
              </div>
            </div>
            <div className="grid grid-cols-3 gap-2 sm:grid-cols-7">
              {availability.map((date) => (
                <button
                  type="button"
                  key={date.value}
                  onClick={() => {
                    if (!date.booked) setSelectedDate(date.value);
                  }}
                  disabled={date.booked}
                  className={`rounded-xl border p-2 text-center text-xs transition-all ${
                    selectedDate === date.value
                      ? "border-primary bg-primary text-primary-foreground"
                      : date.booked
                        ? "border-red-200 bg-red-50 text-red-700 opacity-70"
                        : "border-green-200 bg-green-50 text-green-800 hover:border-primary/50"
                  }`}
                >
                  <span className="block font-semibold">{date.weekday}</span>
                  <span className="block">{date.label}</span>
                  <span className="mt-1 block text-[10px]">{date.booked ? "Booked" : "Open"}</span>
                </button>
              ))}
            </div>
            <input
              type="date"
              value={selectedDate}
              onChange={(e) => setSelectedDate(e.target.value)}
              min={new Date().toISOString().split("T")[0]}
              className="w-full p-3 rounded-xl border-2 border-border focus:border-primary outline-none transition-colors"
            />
            {isDateBooked && (
              <p className="text-sm font-medium text-red-700">This date is already booked. Please choose an open date.</p>
            )}
          </div>
        )}

        {step === 3 && (
          <div className="space-y-4">
            <h3 className="font-medium flex items-center gap-2">
              <Clock className="w-5 h-5 text-primary" />
              Select Time Slot
            </h3>
            <div className="grid grid-cols-3 gap-2">
              {timeSlots.map((time) => (
                <button
                  key={time}
                  onClick={() => setSelectedTime(time)}
                  disabled={bookedTimeSlots.includes(time)}
                  className={`p-3 rounded-lg text-sm font-medium transition-all ${
                    bookedTimeSlots.includes(time)
                      ? "bg-red-50 text-red-700 opacity-70"
                      : selectedTime === time
                      ? "gradient-primary text-primary-foreground"
                      : "bg-muted hover:bg-muted/80"
                  }`}
                >
                  {time}
                  {bookedTimeSlots.includes(time) && <span className="mt-1 block text-[10px]">Booked</span>}
                </button>
              ))}
            </div>
          </div>
        )}

        {step === 4 && (
          <div className="space-y-4">
            <h3 className="font-medium flex items-center gap-2">
              <MapPin className="w-5 h-5 text-primary" />
              {serviceMode === "Virtual" ? "Virtual Puja Details" : serviceMode === "Both" ? "Function Location and Virtual Details" : "Function Location"}
            </h3>
            <textarea
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              placeholder={
                serviceMode === "Virtual"
                  ? "Enter meeting link, WhatsApp number, or online puja contact detail"
                  : serviceMode === "Both"
                    ? "Enter function address plus virtual meeting/contact details"
                  : "Enter complete function address. Example: street, area, Chennai, pincode"
              }
              className="w-full p-3 rounded-xl border-2 border-border focus:border-primary outline-none transition-colors min-h-[100px] resize-none"
            />
            <div className="grid gap-3 sm:grid-cols-2">
              <input
                value={customerName}
                onChange={(e) => setCustomerName(e.target.value)}
                placeholder="Your name"
                className="w-full rounded-xl border-2 border-border p-3 outline-none transition-colors focus:border-primary"
              />
              <input
                value={customerPhone}
                onChange={(e) => setCustomerPhone(e.target.value)}
                placeholder="Your mobile number"
                className="w-full rounded-xl border-2 border-border p-3 outline-none transition-colors focus:border-primary"
              />
            </div>
            {serviceMode !== "Virtual" && address.trim() && (
              <a
                href={mapUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 text-sm font-semibold text-saffron hover:text-primary"
              >
                Check this address on Google Maps
                <ExternalLink className="w-4 h-4" />
              </a>
            )}
            <BookingSummary
              priestName={priest.name}
              ritualName={selectedRitualDetails?.name}
              date={selectedDate}
              time={selectedTime}
              address={address}
              serviceMode={serviceMode || "-"}
              price={selectedRitualDetails?.price}
            />
          </div>
        )}

        {step === 5 && (
          <div className="space-y-4">
            <div className="rounded-2xl border border-saffron/30 bg-saffron/10 p-4">
              <p className="text-sm text-muted-foreground">Booking No.</p>
              <p className="font-semibold text-foreground">{confirmedBooking?.id}</p>
            </div>
            <h3 className="font-medium">Select Payment Gateway</h3>
            <div className="grid grid-cols-2 gap-3">
              {gateways.map((gateway) => (
                <button
                  key={gateway}
                  onClick={() => setPaymentGateway(gateway)}
                  className={`rounded-xl border-2 p-4 text-center font-semibold transition-all ${
                    paymentGateway === gateway ? "border-primary bg-primary/5 text-saffron" : "border-border hover:border-primary/50"
                  }`}
                >
                  {gateway}
                </button>
              ))}
            </div>
            <AmountBar price={selectedRitualDetails?.price} />
          </div>
        )}

        {step === 6 && (
          <div className="space-y-4">
            {!paymentMethod && (
              <>
                <h3 className="font-medium">Pay through {paymentGateway}</h3>
                <div className="grid gap-3">
                  {paymentMethods.map((method) => (
                    <button
                      key={method}
                      onClick={() => setPaymentMethod(method)}
                      className="rounded-xl border-2 border-border p-4 text-left transition-all hover:border-primary/50"
                    >
                      <div className="flex items-center gap-3">
                        {method.includes("Card") ? <CreditCard className="w-5 h-5 text-saffron" /> : <WalletCards className="w-5 h-5 text-saffron" />}
                        <span className="font-semibold text-foreground">{method}</span>
                      </div>
                    </button>
                  ))}
                </div>
              </>
            )}

            {paymentMethod.includes("Card") && (
              <PaymentCardForm price={selectedRitualDetails?.price} onPay={completePayment} />
            )}

            {paymentMethod.includes("GPay") && (
              <UpiPaymentPanel price={selectedRitualDetails?.price} onPay={completePayment} />
            )}

            {paymentComplete && (
              <div className="rounded-2xl border border-green-600/20 bg-green-50 p-4 text-green-800">
                <div className="flex items-center gap-2 font-semibold">
                  <CheckCircle className="w-5 h-5" />
                  Payment option completed
                </div>
                <p className="mt-1 text-sm">
                  Booking No. {confirmedBooking?.id} is ready with {paymentGateway}.
                </p>
              </div>
            )}
          </div>
        )}

        {selectedRitualDetails && step < 5 && (
          <AmountBar price={selectedRitualDetails.price} />
        )}

        <div className="flex gap-3 mt-6">
          {step > 1 && !paymentComplete && (
            <Button variant="outline" onClick={handleBack} className="flex-1">
              Back
            </Button>
          )}
          {step < 4 && (
            <Button
              variant="hero"
              onClick={handleNext}
              className="flex-1"
              disabled={
                (step === 1 && !selectedRitual) ||
                (step === 1 && !serviceMode) ||
                (step === 2 && (!selectedDate || isDateBooked)) ||
                (step === 3 && !selectedTime)
              }
            >
              Continue
            </Button>
          )}
          {step === 4 && (
            <Button
              variant="hero"
              onClick={handleConfirmBooking}
              className="flex-1"
              disabled={!serviceMode || !address.trim() || !customerName.trim() || customerPhone.trim().length < 6 || isSubmitting}
            >
              {isSubmitting ? "Saving..." : "Confirm Booking"}
            </Button>
          )}
          {step === 5 && (
            <Button
              variant="hero"
              onClick={handleNext}
              className="flex-1"
              disabled={!paymentGateway}
            >
              Continue to Pay
            </Button>
          )}
          {paymentComplete && (
            <Button
              variant="hero"
              className="flex-1"
              onClick={() => {
                resetForm();
                onClose();
              }}
            >
              Done
            </Button>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
};

const AmountBar = ({ price }: { price?: string }) => (
  <div className="mt-4 flex items-center justify-between rounded-2xl border border-saffron/30 bg-saffron/10 p-4">
    <span className="font-semibold text-foreground">Amount payable</span>
    <span className="flex items-center gap-1 text-xl font-bold text-saffron">
      <IndianRupee className="w-5 h-5" />
      {price || "Select puja"}
    </span>
  </div>
);

const BookingSummary = ({
  priestName,
  ritualName,
  date,
  time,
  address,
  serviceMode,
  price,
}: {
  priestName: string;
  ritualName?: string;
  date: string;
  time: string;
  address: string;
  serviceMode: string;
  price?: string;
}) => (
  <div className="bg-muted rounded-xl p-4 space-y-3">
    <h4 className="font-medium">Booking Summary</h4>
    <div className="space-y-2 text-sm">
      <SummaryRow label="Vadhiyar" value={priestName} />
      <SummaryRow label="Puja" value={ritualName || "-"} />
      <SummaryRow label="Date" value={date} />
      <SummaryRow label="Time" value={time} />
      <SummaryRow label="Service Mode" value={serviceMode} />
      <SummaryRow label={serviceMode === "Virtual" ? "Virtual Details" : "Function Location"} value={address || "-"} />
      <div className="border-t border-border pt-2 flex justify-between">
        <span className="font-medium">Total</span>
        <span className="font-bold text-primary flex items-center gap-1">
          <IndianRupee className="w-4 h-4" />
          {price}
        </span>
      </div>
    </div>
  </div>
);

const SummaryRow = ({ label, value }: { label: string; value: string }) => (
  <div className="flex justify-between gap-4">
    <span className="text-muted-foreground">{label}</span>
    <span className="font-medium text-right">{value}</span>
  </div>
);

const PaymentCardForm = ({ price, onPay }: { price?: string; onPay: () => void }) => (
  <div className="space-y-3">
    <h3 className="font-medium">Debit Card / Credit Card</h3>
    <input className="w-full rounded-xl border-2 border-border p-3 outline-none focus:border-primary" placeholder="Card number" inputMode="numeric" />
    <div className="grid grid-cols-2 gap-3">
      <input className="rounded-xl border-2 border-border p-3 outline-none focus:border-primary" placeholder="MM/YY" />
      <input className="rounded-xl border-2 border-border p-3 outline-none focus:border-primary" placeholder="CVV" inputMode="numeric" />
    </div>
    <input className="w-full rounded-xl border-2 border-border p-3 outline-none focus:border-primary" placeholder="Name on card" />
    <Button variant="hero" className="w-full" onClick={onPay}>
      Pay Rs. {price}
    </Button>
  </div>
);

const UpiPaymentPanel = ({ price, onPay }: { price?: string; onPay: () => void }) => (
  <div className="space-y-3">
    <h3 className="font-medium">GPay / PhonePe / Amazon Pay</h3>
    <div className="grid grid-cols-3 gap-2">
      {["GPay", "PhonePe", "Amazon Pay"].map((app) => (
        <button key={app} className="rounded-xl border-2 border-border p-3 text-sm font-semibold hover:border-primary/50">
          {app}
        </button>
      ))}
    </div>
    <input className="w-full rounded-xl border-2 border-border p-3 outline-none focus:border-primary" placeholder="Enter UPI ID or mobile number" />
    <Button variant="hero" className="w-full" onClick={onPay}>
      Pay Rs. {price}
    </Button>
  </div>
);

export default BookingModal;
