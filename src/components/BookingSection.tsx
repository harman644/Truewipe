import React, { useEffect, useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { doc, serverTimestamp, setDoc } from 'firebase/firestore';
import type { User } from 'firebase/auth';
import {
  Calendar,
  Car,
  CheckCircle2,
  Clock,
  Loader2,
  MapPin,
  MessageCircle,
  Phone,
  Shield,
  User as UserIcon,
} from 'lucide-react';
import {
  SERVICE_CATEGORIES,
  SERVICE_MODES,
  SERVICES_CATALOG,
  STUDIO_INFO,
  TIME_SLOTS,
  VEHICLE_BRANDS,
  VEHICLE_CATEGORIES,
} from '../data/studioData';
import { db, handleFirestoreError, OperationType, signInWithGoogle } from '../lib/firebase';
import { BrandEmblem } from './BrandEmblem';

interface BookingSectionProps {
  selectedServiceId: string;
  onSelectServiceId: (id: string) => void;
  currentUser: User | null;
  onOpenPortal: () => void;
}

interface ConfirmedBooking {
  referenceCode: string;
  serviceName: string;
  serviceCategory: string;
  vehicleBrand: string;
  vehicleModel: string;
  vehicleCategory: string;
  bookingDate: string;
  timeSlot: string;
  serviceMode: string;
  customerName: string;
  phoneNumber: string;
  registrationNumber?: string;
}

function getTodayDateString(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

function generateReferenceCode(): string {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let suffix = '';
  for (let i = 0; i < 6; i += 1) {
    suffix += chars[Math.floor(Math.random() * chars.length)];
  }
  return `TW-${suffix}`;
}

export const BookingSection: React.FC<BookingSectionProps> = ({
  selectedServiceId,
  onSelectServiceId,
  currentUser,
  onOpenPortal,
}) => {
  const todayStr = useMemo(() => getTodayDateString(), []);

  const [brandOption, setBrandOption] = useState<string>('Mercedes-Benz');
  const [customBrand, setCustomBrand] = useState<string>('');
  const [modelOption, setModelOption] = useState<string>('E-Class');
  const [customModel, setCustomModel] = useState<string>('');
  const [vehicleCategory, setVehicleCategory] = useState<string>('Sedan');
  const [bookingDate, setBookingDate] = useState<string>(todayStr);
  const [timeSlot, setTimeSlot] = useState<string>(TIME_SLOTS[1]);
  const [serviceMode, setServiceMode] = useState<string>(SERVICE_MODES[0]);
  const [customerName, setCustomerName] = useState<string>('');
  const [phoneNumber, setPhoneNumber] = useState<string>('');
  const [registrationNumber, setRegistrationNumber] = useState<string>('');
  const [notes, setNotes] = useState<string>('');

  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [formError, setFormError] = useState<string | null>(null);
  const [confirmedBooking, setConfirmedBooking] = useState<ConfirmedBooking | null>(null);

  const selectedService = useMemo(
    () => SERVICES_CATALOG.find((s) => s.id === selectedServiceId) || SERVICES_CATALOG[0],
    [selectedServiceId]
  );

  const availableModels = useMemo(() => {
    return VEHICLE_BRANDS[brandOption] || ['Custom Model'];
  }, [brandOption]);

  useEffect(() => {
    if (brandOption === 'Other / Custom') {
      setModelOption('Custom Model');
    } else if (!availableModels.includes(modelOption)) {
      setModelOption(availableModels[0] || 'Custom Model');
    }
  }, [brandOption, availableModels, modelOption]);

  useEffect(() => {
    if (currentUser?.displayName && !customerName) {
      setCustomerName(currentUser.displayName);
    }
  }, [currentUser, customerName]);

  const handleResetForNewBooking = () => {
    setConfirmedBooking(null);
    setFormError(null);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormError(null);

    const resolvedBrand =
      brandOption === 'Other / Custom' ? customBrand.trim() : brandOption.trim();
    const resolvedModel =
      brandOption === 'Other / Custom' || modelOption === 'Custom Model'
        ? customModel.trim()
        : modelOption.trim();

    const cleanName = customerName.trim().slice(0, 100);
    const cleanPhone = phoneNumber.trim().slice(0, 20);
    const cleanReg = registrationNumber.trim().slice(0, 24);
    const cleanNotes = notes.trim().slice(0, 500);

    if (resolvedBrand.length < 2 || resolvedBrand.length > 60) {
      setFormError('Please select or enter a valid vehicle brand (2–60 characters).');
      return;
    }
    if (resolvedModel.length < 1 || resolvedModel.length > 80) {
      setFormError('Please select or enter your vehicle model.');
      return;
    }
    if (!/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/.test(bookingDate)) {
      setFormError('Please choose a valid appointment date.');
      return;
    }
    if (bookingDate < todayStr) {
      setFormError('Please select today or an upcoming date.');
      return;
    }
    if (cleanName.length < 2) {
      setFormError('Please enter your full name (at least 2 characters).');
      return;
    }
    if (!/^[+0-9\s\-()]{7,20}$/.test(cleanPhone)) {
      setFormError('Please enter a valid 7–20 digit phone number (e.g., 99214-00015).');
      return;
    }

    const referenceCode = generateReferenceCode();
    const bookingId = `${referenceCode.toLowerCase()}-${Date.now()}`;

    const payload: Record<string, unknown> = {
      referenceCode,
      serviceId: selectedService.id,
      serviceName: selectedService.name.slice(0, 120),
      serviceCategory: selectedService.category.slice(0, 80),
      vehicleBrand: resolvedBrand,
      vehicleModel: resolvedModel,
      vehicleCategory,
      bookingDate,
      timeSlot,
      serviceMode,
      customerName: cleanName,
      phoneNumber: cleanPhone,
      status: 'Pending',
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    };

    if (cleanReg) {
      payload.registrationNumber = cleanReg;
    }
    if (cleanNotes) {
      payload.notes = cleanNotes;
    }
    if (currentUser && currentUser.emailVerified) {
      payload.customerUid = currentUser.uid;
    }

    setIsSubmitting(true);
    try {
      await setDoc(doc(db, 'bookings', bookingId), payload);
      setConfirmedBooking({
        referenceCode,
        serviceName: selectedService.name,
        serviceCategory: selectedService.category,
        vehicleBrand: resolvedBrand,
        vehicleModel: resolvedModel,
        vehicleCategory,
        bookingDate,
        timeSlot,
        serviceMode,
        customerName: cleanName,
        phoneNumber: cleanPhone,
        registrationNumber: cleanReg || undefined,
      });
      setNotes('');
      setRegistrationNumber('');
    } catch (err) {
      try {
        handleFirestoreError(err, OperationType.CREATE, `bookings/${bookingId}`);
      } catch {
        setFormError(
          'Unable to save your booking right now. Please verify your connection or call us directly at 99214-00015.'
        );
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section
      id="booking"
      className="py-24 sm:py-32 bg-[#080808] border-t border-[#C6A15B]/20 relative overflow-hidden"
    >
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Luxury Studio Booking Guide */}
          <div className="lg:col-span-5">
            <div className="flex items-center gap-3 mb-4">
              <span className="h-[1px] w-10 bg-[#C6A15B]" />
              <span className="text-xs tracking-[0.24em] uppercase text-[#D4AF65] font-medium">
                Studio Reservations
              </span>
            </div>

            <h2 className="font-serif font-normal text-[clamp(2.1rem,3.8vw,3.3rem)] leading-[1.08] text-[#F5F2EB] text-balance mb-6">
              RESERVE YOUR
              <br />
              <span className="gold-gradient-text italic">DETAILING BAY.</span>
            </h2>

            <p className="text-sm sm:text-base text-[#F5F2EB]/75 leading-relaxed mb-8">
              Schedule your visit at our Raikot Road, Sanghera studio or request an
              on-site service where available. Every reservation is recorded directly in
              our studio system with an instant booking reference.
            </p>

            {/* Selected Service Preview Card */}
            <div className="bg-[#111111] border border-[#C6A15B]/30 p-6 mb-6">
              <p className="text-[11px] tracking-[0.2em] uppercase text-[#C6A15B] mb-2">
                Selected Treatment
              </p>
              <h3 className="font-serif text-2xl text-[#F5F2EB] mb-2">
                {selectedService.name}
              </h3>
              <p className="text-xs text-[#88847D] mb-4 leading-relaxed">
                {selectedService.shortDescription}
              </p>
              <div className="flex items-center gap-3 text-xs text-[#F5F2EB]/80 pt-3 border-t border-[#C6A15B]/15">
                <Clock className="w-3.5 h-3.5 text-[#D4AF65]" />
                <span className="tabular-nums">{selectedService.durationEstimate}</span>
                <span aria-hidden="true" className="text-[#C6A15B]">·</span>
                <span>{selectedService.category}</span>
              </div>
            </div>

            {/* Direct Phone & Studio Portal Box */}
            <div className="bg-[#111111] border border-[#C6A15B]/20 p-6 space-y-4">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <p className="text-xs tracking-[0.16em] uppercase text-[#88847D] mb-1">
                    Direct Studio Desk
                  </p>
                  <div className="flex flex-wrap items-center gap-x-4 gap-y-1 font-mono text-sm text-[#D4AF65] tabular-nums">
                    <a href={`tel:${STUDIO_INFO.phones[0].raw}`} className="hover:underline">
                      {STUDIO_INFO.phones[0].display}
                    </a>
                    <span className="text-[#88847D]">/</span>
                    <a href={`tel:${STUDIO_INFO.phones[1].raw}`} className="hover:underline">
                      {STUDIO_INFO.phones[1].display}
                    </a>
                  </div>
                </div>
                <Phone className="w-5 h-5 text-[#C6A15B] shrink-0" />
              </div>

              <div className="pt-4 border-t border-[#C6A15B]/15 flex flex-wrap items-center justify-between gap-3">
                <span className="text-xs text-[#88847D]">
                  {currentUser
                    ? `Signed in as ${currentUser.email}`
                    : 'Manage appointments or studio schedule'}
                </span>
                <div className="flex items-center gap-3">
                  {!currentUser && (
                    <button
                      type="button"
                      onClick={() => void signInWithGoogle()}
                      className="text-xs tracking-[0.14em] uppercase text-[#F5F2EB] hover:text-[#D4AF65] underline underline-offset-4"
                    >
                      Sign In
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={onOpenPortal}
                    className="inline-flex items-center gap-1.5 text-xs font-medium tracking-[0.14em] uppercase text-[#D4AF65] border border-[#C6A15B]/40 px-3.5 py-2 hover:bg-[#C6A15B] hover:text-[#080808] transition-colors"
                  >
                    <Shield className="w-3.5 h-3.5" />
                    Studio Portal
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Right Booking Form or Verified Confirmation Receipt */}
          <div className="lg:col-span-7">
            {confirmedBooking ? (
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35 }}
                className="bg-[#111111] border border-[#D4AF65]/60 p-7 sm:p-10"
              >
                <div className="flex items-start justify-between gap-4 border-b border-[#C6A15B]/25 pb-6 mb-6">
                  <div>
                    <div className="flex items-center gap-2 text-xs tracking-[0.2em] uppercase text-[#D4AF65] mb-2">
                      <CheckCircle2 className="w-4 h-4" />
                      <span>Reservation Recorded</span>
                    </div>
                    <h3 className="font-serif text-3xl text-[#F5F2EB]">
                      Booking Confirmed
                    </h3>
                  </div>
                  <BrandEmblem size={52} className="shrink-0" />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-8">
                  <div>
                    <p className="text-[11px] tracking-[0.18em] uppercase text-[#88847D] mb-1">
                      Booking Reference
                    </p>
                    <p className="font-mono text-lg text-[#D4AF65] font-medium tabular-nums">
                      {confirmedBooking.referenceCode}
                    </p>
                  </div>

                  <div>
                    <p className="text-[11px] tracking-[0.18em] uppercase text-[#88847D] mb-1">
                      Customer Name
                    </p>
                    <p className="text-base text-[#F5F2EB]">
                      {confirmedBooking.customerName}
                    </p>
                  </div>

                  <div>
                    <p className="text-[11px] tracking-[0.18em] uppercase text-[#88847D] mb-1">
                      Selected Service
                    </p>
                    <p className="text-base text-[#F5F2EB]">
                      {confirmedBooking.serviceName}
                    </p>
                    <p className="text-xs text-[#88847D]">
                      {confirmedBooking.serviceCategory}
                    </p>
                  </div>

                  <div>
                    <p className="text-[11px] tracking-[0.18em] uppercase text-[#88847D] mb-1">
                      Vehicle Details
                    </p>
                    <p className="text-base text-[#F5F2EB]">
                      {confirmedBooking.vehicleBrand} {confirmedBooking.vehicleModel}
                    </p>
                    <p className="text-xs text-[#88847D]">
                      {confirmedBooking.vehicleCategory}
                      {confirmedBooking.registrationNumber
                        ? ` · ${confirmedBooking.registrationNumber}`
                        : ''}
                    </p>
                  </div>

                  <div>
                    <p className="text-[11px] tracking-[0.18em] uppercase text-[#88847D] mb-1">
                      Appointment Date & Time
                    </p>
                    <p className="text-base text-[#F5F2EB] font-mono tabular-nums">
                      {confirmedBooking.bookingDate} · {confirmedBooking.timeSlot}
                    </p>
                  </div>

                  <div>
                    <p className="text-[11px] tracking-[0.18em] uppercase text-[#88847D] mb-1">
                      Service Mode & Contact
                    </p>
                    <p className="text-base text-[#F5F2EB]">
                      {confirmedBooking.serviceMode}
                    </p>
                    <p className="text-xs text-[#D4AF65] font-mono tabular-nums">
                      {confirmedBooking.phoneNumber}
                    </p>
                  </div>
                </div>

                <div className="bg-[#080808] border border-[#C6A15B]/20 p-4 mb-6 text-xs text-[#88847D] leading-relaxed">
                  Studio Location: {STUDIO_INFO.address} ({STUDIO_INFO.hours}). Desk Contact:{' '}
                  {STUDIO_INFO.phones[0].display} / {STUDIO_INFO.phones[1].display}.
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  <a
                    href={`${STUDIO_INFO.socials.whatsappBase}?text=${encodeURIComponent(
                      `Hello TRUE WIPE CAR WASH! My booking reference is ${confirmedBooking.referenceCode} for ${confirmedBooking.serviceName} (${confirmedBooking.vehicleBrand} ${confirmedBooking.vehicleModel}) on ${confirmedBooking.bookingDate} at ${confirmedBooking.timeSlot}.`
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="gold-metallic-btn inline-flex items-center gap-2 px-6 py-3 text-xs font-semibold tracking-[0.16em] uppercase"
                  >
                    <MessageCircle className="w-4 h-4" />
                    Send Summary via WhatsApp
                  </a>
                  <button
                    type="button"
                    onClick={handleResetForNewBooking}
                    className="px-5 py-3 text-xs font-semibold tracking-[0.16em] uppercase border border-[#C6A15B]/40 text-[#F5F2EB] hover:border-[#D4AF65] transition-colors"
                  >
                    Book Another Vehicle
                  </button>
                </div>
              </motion.div>
            ) : (
              <form
                onSubmit={handleSubmit}
                noValidate
                className="bg-[#111111] border border-[#C6A15B]/25 p-6 sm:p-9 space-y-7"
              >
                {/* Step 1: Service & Service Mode */}
                <div className="space-y-4">
                  <h3 className="font-serif text-xl text-[#D4AF65] flex items-center gap-2">
                    <span>01.</span>
                    <span>Treatment & Location</span>
                  </h3>

                  <div>
                    <label
                      htmlFor="booking-service"
                      className="block text-xs tracking-[0.14em] uppercase text-[#88847D] mb-2"
                    >
                      Select Service *
                    </label>
                    <select
                      id="booking-service"
                      value={selectedServiceId}
                      onChange={(e) => onSelectServiceId(e.target.value)}
                      className="w-full bg-[#080808] border border-[#C6A15B]/30 focus:border-[#D4AF65] px-4 py-3 text-sm text-[#F5F2EB] outline-none"
                    >
                      {SERVICE_CATEGORIES.map((category) => (
                        <optgroup key={category} label={category} className="bg-[#111111]">
                          {SERVICES_CATALOG.filter((s) => s.category === category).map(
                            (service) => (
                              <option key={service.id} value={service.id}>
                                {service.name} ({service.durationEstimate})
                              </option>
                            )
                          )}
                        </optgroup>
                      ))}
                    </select>
                  </div>

                  <div>
                    <span className="block text-xs tracking-[0.14em] uppercase text-[#88847D] mb-2">
                      Service Preference *
                    </span>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {SERVICE_MODES.map((mode) => {
                        const active = serviceMode === mode;
                        return (
                          <button
                            key={mode}
                            type="button"
                            onClick={() => setServiceMode(mode)}
                            className={`flex items-center gap-2.5 px-4 py-3 text-xs font-medium tracking-wide border text-left transition-all ${
                              active
                                ? 'bg-[#C6A15B]/15 border-[#D4AF65] text-[#F5F2EB]'
                                : 'bg-[#080808] border-[#C6A15B]/20 text-[#88847D] hover:border-[#C6A15B]/50'
                            }`}
                          >
                            <MapPin className="w-4 h-4 text-[#D4AF65] shrink-0" />
                            <span>{mode}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>

                {/* Step 2: Vehicle Details */}
                <div className="space-y-4 pt-5 border-t border-[#C6A15B]/15">
                  <h3 className="font-serif text-xl text-[#D4AF65] flex items-center gap-2">
                    <Car className="w-4 h-4" />
                    <span>02. Vehicle Details</span>
                  </h3>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="vehicle-brand"
                        className="block text-xs tracking-[0.14em] uppercase text-[#88847D] mb-2"
                      >
                        Vehicle Brand *
                      </label>
                      <select
                        id="vehicle-brand"
                        value={brandOption}
                        onChange={(e) => setBrandOption(e.target.value)}
                        className="w-full bg-[#080808] border border-[#C6A15B]/30 focus:border-[#D4AF65] px-4 py-3 text-sm text-[#F5F2EB] outline-none"
                      >
                        {Object.keys(VEHICLE_BRANDS).map((brand) => (
                          <option key={brand} value={brand}>
                            {brand}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="vehicle-model"
                        className="block text-xs tracking-[0.14em] uppercase text-[#88847D] mb-2"
                      >
                        Vehicle Model *
                      </label>
                      {brandOption === 'Other / Custom' ? (
                        <input
                          id="vehicle-model"
                          type="text"
                          value={customModel}
                          onChange={(e) => setCustomModel(e.target.value)}
                          placeholder="e.g. Bentley Continental GT"
                          maxLength={80}
                          required
                          className="w-full bg-[#080808] border border-[#C6A15B]/30 focus:border-[#D4AF65] px-4 py-3 text-sm text-[#F5F2EB] placeholder:text-[#88847D]/60 outline-none"
                        />
                      ) : (
                        <select
                          id="vehicle-model"
                          value={modelOption}
                          onChange={(e) => setModelOption(e.target.value)}
                          className="w-full bg-[#080808] border border-[#C6A15B]/30 focus:border-[#D4AF65] px-4 py-3 text-sm text-[#F5F2EB] outline-none"
                        >
                          {availableModels.map((m) => (
                            <option key={m} value={m}>
                              {m}
                            </option>
                          ))}
                          <option value="Custom Model">Other Model (Enter Below)</option>
                        </select>
                      )}
                    </div>
                  </div>

                  {brandOption === 'Other / Custom' && (
                    <div>
                      <label
                        htmlFor="custom-brand"
                        className="block text-xs tracking-[0.14em] uppercase text-[#88847D] mb-2"
                      >
                        Specify Brand Name *
                      </label>
                      <input
                        id="custom-brand"
                        type="text"
                        value={customBrand}
                        onChange={(e) => setCustomBrand(e.target.value)}
                        placeholder="Enter vehicle manufacturer"
                        maxLength={60}
                        required
                        className="w-full bg-[#080808] border border-[#C6A15B]/30 focus:border-[#D4AF65] px-4 py-3 text-sm text-[#F5F2EB] placeholder:text-[#88847D]/60 outline-none"
                      />
                    </div>
                  )}

                  {brandOption !== 'Other / Custom' && modelOption === 'Custom Model' && (
                    <div>
                      <label
                        htmlFor="custom-model-name"
                        className="block text-xs tracking-[0.14em] uppercase text-[#88847D] mb-2"
                      >
                        Specify {brandOption} Model *
                      </label>
                      <input
                        id="custom-model-name"
                        type="text"
                        value={customModel}
                        onChange={(e) => setCustomModel(e.target.value)}
                        placeholder={`Enter ${brandOption} model`}
                        maxLength={80}
                        required
                        className="w-full bg-[#080808] border border-[#C6A15B]/30 focus:border-[#D4AF65] px-4 py-3 text-sm text-[#F5F2EB] placeholder:text-[#88847D]/60 outline-none"
                      />
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="vehicle-category"
                        className="block text-xs tracking-[0.14em] uppercase text-[#88847D] mb-2"
                      >
                        Vehicle Category *
                      </label>
                      <select
                        id="vehicle-category"
                        value={vehicleCategory}
                        onChange={(e) => setVehicleCategory(e.target.value)}
                        className="w-full bg-[#080808] border border-[#C6A15B]/30 focus:border-[#D4AF65] px-4 py-3 text-sm text-[#F5F2EB] outline-none"
                      >
                        {VEHICLE_CATEGORIES.map((cat) => (
                          <option key={cat} value={cat}>
                            {cat}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="reg-number"
                        className="block text-xs tracking-[0.14em] uppercase text-[#88847D] mb-2"
                      >
                        Registration Number (Optional)
                      </label>
                      <input
                        id="reg-number"
                        type="text"
                        value={registrationNumber}
                        onChange={(e) => setRegistrationNumber(e.target.value.toUpperCase())}
                        placeholder="e.g. PB-19-X-0001"
                        maxLength={24}
                        className="w-full bg-[#080808] border border-[#C6A15B]/30 focus:border-[#D4AF65] px-4 py-3 text-sm font-mono text-[#F5F2EB] placeholder:text-[#88847D]/60 outline-none"
                      />
                    </div>
                  </div>
                </div>

                {/* Step 3: Schedule */}
                <div className="space-y-4 pt-5 border-t border-[#C6A15B]/15">
                  <h3 className="font-serif text-xl text-[#D4AF65] flex items-center gap-2">
                    <Calendar className="w-4 h-4" />
                    <span>03. Preferred Date & Time</span>
                  </h3>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="booking-date"
                        className="block text-xs tracking-[0.14em] uppercase text-[#88847D] mb-2"
                      >
                        Booking Date *
                      </label>
                      <input
                        id="booking-date"
                        type="date"
                        min={todayStr}
                        value={bookingDate}
                        onChange={(e) => setBookingDate(e.target.value)}
                        required
                        className="w-full bg-[#080808] border border-[#C6A15B]/30 focus:border-[#D4AF65] px-4 py-3 text-sm font-mono text-[#F5F2EB] outline-none [color-scheme:dark]"
                      />
                    </div>

                    <div>
                      <span className="block text-xs tracking-[0.14em] uppercase text-[#88847D] mb-2">
                        Available Studio Slot *
                      </span>
                      <div className="grid grid-cols-3 gap-2">
                        {TIME_SLOTS.map((slot) => {
                          const active = timeSlot === slot;
                          return (
                            <button
                              key={slot}
                              type="button"
                              onClick={() => setTimeSlot(slot)}
                              className={`py-2.5 px-1.5 text-[11px] font-mono tabular-nums border transition-colors ${
                                active
                                  ? 'bg-[#C6A15B] text-[#080808] border-[#C6A15B] font-semibold'
                                  : 'bg-[#080808] text-[#F5F2EB]/80 border-[#C6A15B]/25 hover:border-[#D4AF65]'
                              }`}
                            >
                              {slot}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Step 4: Owner Contact & Notes */}
                <div className="space-y-4 pt-5 border-t border-[#C6A15B]/15">
                  <h3 className="font-serif text-xl text-[#D4AF65] flex items-center gap-2">
                    <UserIcon className="w-4 h-4" />
                    <span>04. Contact Information</span>
                  </h3>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="customer-name"
                        className="block text-xs tracking-[0.14em] uppercase text-[#88847D] mb-2"
                      >
                        Full Name *
                      </label>
                      <input
                        id="customer-name"
                        type="text"
                        value={customerName}
                        onChange={(e) => setCustomerName(e.target.value)}
                        placeholder="Your full name"
                        minLength={2}
                        maxLength={100}
                        required
                        className="w-full bg-[#080808] border border-[#C6A15B]/30 focus:border-[#D4AF65] px-4 py-3 text-sm text-[#F5F2EB] placeholder:text-[#88847D]/60 outline-none"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="customer-phone"
                        className="block text-xs tracking-[0.14em] uppercase text-[#88847D] mb-2"
                      >
                        Phone Number *
                      </label>
                      <input
                        id="customer-phone"
                        type="tel"
                        value={phoneNumber}
                        onChange={(e) => setPhoneNumber(e.target.value)}
                        placeholder="e.g. +91 99214-00015"
                        maxLength={20}
                        required
                        className="w-full bg-[#080808] border border-[#C6A15B]/30 focus:border-[#D4AF65] px-4 py-3 text-sm font-mono text-[#F5F2EB] placeholder:text-[#88847D]/60 outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="booking-notes"
                      className="block text-xs tracking-[0.14em] uppercase text-[#88847D] mb-2"
                    >
                      Additional Notes (Optional)
                    </label>
                    <textarea
                      id="booking-notes"
                      rows={3}
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      maxLength={500}
                      placeholder="Specific paint concerns, stain locations, or pickup/on-site address notes..."
                      className="w-full bg-[#080808] border border-[#C6A15B]/30 focus:border-[#D4AF65] px-4 py-3 text-sm text-[#F5F2EB] placeholder:text-[#88847D]/60 outline-none resize-none"
                    />
                  </div>
                </div>

                {formError && (
                  <div
                    role="alert"
                    className="border border-red-500/40 bg-red-950/30 px-4 py-3 text-xs text-red-200"
                  >
                    {formError}
                  </div>
                )}

                <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <p className="text-xs text-[#88847D]">
                    Studio hours: {STUDIO_INFO.hours} · Barnala, Punjab
                  </p>
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="gold-metallic-btn inline-flex items-center justify-center gap-2 px-8 py-4 text-xs font-semibold tracking-[0.18em] uppercase disabled:opacity-60 transition-all"
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" />
                        Confirming Reservation...
                      </>
                    ) : (
                      'Confirm Studio Booking'
                    )}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
