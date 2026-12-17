import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  AdvancedMarker,
  APIProvider,
  InfoWindow,
  Map as GoogleMap,
  Pin,
  useAdvancedMarkerRef,
  useMapsLibrary,
} from '@vis.gl/react-google-maps';
import { doc, serverTimestamp, setDoc } from 'firebase/firestore';
import {
  CheckCircle2,
  Clock,
  Loader2,
  MapPin,
  MessageCircle,
  Navigation,
  Phone,
  Send,
} from 'lucide-react';
import { STUDIO_INFO } from '../data/studioData';
import { db, handleFirestoreError, OperationType } from '../lib/firebase';

const GOOGLE_MAPS_API_KEY = import.meta.env.VITE_GOOGLE_MAPS_API_KEY as string | undefined;

interface LatLngLiteral {
  lat: number;
  lng: number;
}

interface ResolvedPlace {
  location: LatLngLiteral;
  displayName: string;
  formattedAddress: string;
}

const StudioMapInner: React.FC = () => {
  const placesLib = useMapsLibrary('places');
  const [markerRef, marker] = useAdvancedMarkerRef();
  const [infoOpen, setInfoOpen] = useState(true);
  const [resolvedPlace, setResolvedPlace] = useState<ResolvedPlace | null>(null);
  const [mapError, setMapError] = useState<string | null>(null);
  const hasRequestedRef = useRef(false);

  useEffect(() => {
    if (!placesLib || hasRequestedRef.current) return;
    hasRequestedRef.current = true;

    let cancelled = false;

    const lookupStudioLocation = async () => {
      try {
        const response = await placesLib.Place.searchByText({
          textQuery: 'Raikot Road, Sanghera, Barnala, Punjab, India',
          fields: ['location', 'displayName', 'formattedAddress'],
          maxResultCount: 1,
        });

        if (cancelled) return;
        const firstPlace = response.places?.[0];
        const loc = firstPlace?.location;
        if (loc) {
          setResolvedPlace({
            location: { lat: loc.lat(), lng: loc.lng() },
            displayName: firstPlace.displayName || STUDIO_INFO.brandName,
            formattedAddress: firstPlace.formattedAddress || STUDIO_INFO.address,
          });
        } else {
          setMapError('Location preview unavailable right now.');
        }
      } catch (err) {
        if (cancelled) return;
        const msg = err instanceof Error ? err.message : String(err);
        if (
          msg.includes('RESOURCE_EXHAUSTED') ||
          msg.includes('OVER_QUERY_LIMIT') ||
          msg.includes('429')
        ) {
          window.dispatchEvent(new CustomEvent('gmp-quota-exceeded'));
        }
        setMapError('Interactive map is temporarily unavailable. Use Get Directions below.');
      }
    };

    void lookupStudioLocation();

    return () => {
      cancelled = true;
    };
  }, [placesLib]);

  const handleMarkerClick = useCallback(() => {
    setInfoOpen(true);
  }, []);

  if (mapError) {
    return (
      <div className="h-[380px] sm:h-[440px] w-full bg-[#111111] border border-[#C6A15B]/25 flex flex-col items-center justify-center p-8 text-center">
        <MapPin className="w-8 h-8 text-[#D4AF65] mb-3" />
        <p className="font-serif text-xl text-[#F5F2EB] mb-2">{STUDIO_INFO.brandName}</p>
        <p className="text-xs text-[#88847D] max-w-sm mb-5">{mapError}</p>
        <a
          href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
            `${STUDIO_INFO.brandName}, ${STUDIO_INFO.address}`
          )}`}
          target="_blank"
          rel="noopener noreferrer"
          className="gold-metallic-btn px-5 py-2.5 text-xs font-semibold tracking-[0.16em] uppercase inline-flex items-center gap-2"
        >
          <Navigation className="w-3.5 h-3.5" />
          Open in Google Maps
        </a>
      </div>
    );
  }

  if (!resolvedPlace) {
    return (
      <div className="h-[380px] sm:h-[440px] w-full bg-[#111111] border border-[#C6A15B]/25 flex flex-col items-center justify-center gap-3 text-xs tracking-[0.18em] uppercase text-[#88847D]">
        <Loader2 className="w-5 h-5 text-[#D4AF65] animate-spin" />
        <span>Locating Barnala Studio...</span>
      </div>
    );
  }

  return (
    <div className="h-[380px] sm:h-[440px] w-full border border-[#C6A15B]/30 overflow-hidden bg-[#111111]">
      <GoogleMap
        mapId="DEMO_MAP_ID"
        defaultCenter={resolvedPlace.location}
        defaultZoom={15}
        gestureHandling="cooperative"
        internalUsageAttributionIds={['gmp_mcp_codeassist_v1_aistudio']}
        style={{ width: '100%', height: '100%' }}
      >
        <AdvancedMarker
          ref={markerRef}
          position={resolvedPlace.location}
          onClick={handleMarkerClick}
          title={STUDIO_INFO.brandName}
        >
          <Pin background="#C6A15B" borderColor="#080808" glyphColor="#080808" scale={1.15} />
        </AdvancedMarker>

        {infoOpen && marker && (
          <InfoWindow
            anchor={marker}
            maxWidth={260}
            onCloseClick={() => setInfoOpen(false)}
          >
            <div className="text-[#080808] p-1">
              <p className="font-semibold text-sm">{STUDIO_INFO.brandName}</p>
              <p className="text-xs text-neutral-700 mt-1">{resolvedPlace.formattedAddress}</p>
              <p className="text-xs font-medium text-neutral-900 mt-1">
                Hours: {STUDIO_INFO.hours}
              </p>
            </div>
          </InfoWindow>
        )}
      </GoogleMap>
    </div>
  );
};

export const ContactLocationSection: React.FC = () => {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [isSending, setIsSending] = useState(false);
  const [contactError, setContactError] = useState<string | null>(null);
  const [contactSent, setContactSent] = useState(false);

  const directionsUrl = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(
    `${STUDIO_INFO.brandName}, ${STUDIO_INFO.address}`
  )}`;

  const handleInquirySubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setContactError(null);

    const cleanName = name.trim().slice(0, 100);
    const cleanPhone = phone.trim().slice(0, 20);
    const cleanEmail = email.trim().slice(0, 120);
    const cleanSubject = subject.trim().slice(0, 120);
    const cleanMessage = message.trim().slice(0, 1000);

    if (cleanName.length < 2) {
      setContactError('Please enter your name (at least 2 characters).');
      return;
    }
    if (!/^[+0-9\s\-()]{7,20}$/.test(cleanPhone)) {
      setContactError('Please enter a valid 7–20 digit phone number.');
      return;
    }
    if (cleanSubject.length < 2) {
      setContactError('Please enter a vehicle or inquiry subject.');
      return;
    }
    if (cleanMessage.length < 5) {
      setContactError('Please enter a brief message (at least 5 characters).');
      return;
    }

    const inquiryId = `inq-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
    const payload: Record<string, unknown> = {
      name: cleanName,
      phone: cleanPhone,
      subject: cleanSubject,
      message: cleanMessage,
      status: 'New',
      createdAt: serverTimestamp(),
    };
    if (cleanEmail) {
      payload.email = cleanEmail;
    }

    setIsSending(true);
    try {
      await setDoc(doc(db, 'inquiries', inquiryId), payload);
      setContactSent(true);
      setName('');
      setPhone('');
      setEmail('');
      setSubject('');
      setMessage('');
    } catch (err) {
      try {
        handleFirestoreError(err, OperationType.CREATE, `inquiries/${inquiryId}`);
      } catch {
        setContactError(
          'Unable to send inquiry right now. Please reach us directly on 99214-00015.'
        );
      }
    } finally {
      setIsSending(false);
    }
  };

  return (
    <section
      id="contact"
      className="py-24 sm:py-32 bg-[#0B0B0B] border-t border-[#C6A15B]/20"
    >
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8">
        {/* Section Title */}
        <div className="max-w-2xl mb-14">
          <div className="flex items-center gap-3 mb-4">
            <span className="h-[1px] w-10 bg-[#C6A15B]" />
            <span className="text-xs tracking-[0.24em] uppercase text-[#D4AF65] font-medium">
              Visit Our Studio
            </span>
          </div>
          <h2 className="font-serif font-normal text-[clamp(2.1rem,4vw,3.4rem)] leading-[1.08] text-[#F5F2EB] text-balance">
            CONTACT &
            <br />
            <span className="gold-gradient-text italic">BARNALA LOCATION.</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left Location Info & Google Map */}
          <div className="lg:col-span-7 space-y-6">
            <div className="bg-[#111111] border border-[#C6A15B]/25 p-6 sm:p-8 grid grid-cols-1 sm:grid-cols-3 gap-6">
              <div>
                <div className="flex items-center gap-2 text-xs tracking-[0.16em] uppercase text-[#D4AF65] mb-2">
                  <MapPin className="w-3.5 h-3.5" />
                  <span>Address</span>
                </div>
                <p className="text-sm text-[#F5F2EB]/90 leading-relaxed">
                  {STUDIO_INFO.address}
                </p>
              </div>

              <div>
                <div className="flex items-center gap-2 text-xs tracking-[0.16em] uppercase text-[#D4AF65] mb-2">
                  <Phone className="w-3.5 h-3.5" />
                  <span>Booking Desk</span>
                </div>
                <div className="space-y-1 font-mono text-sm text-[#F5F2EB]/90 tabular-nums">
                  <a
                    href={`tel:${STUDIO_INFO.phones[0].raw}`}
                    className="block hover:text-[#D4AF65]"
                  >
                    {STUDIO_INFO.phones[0].display}
                  </a>
                  <a
                    href={`tel:${STUDIO_INFO.phones[1].raw}`}
                    className="block hover:text-[#D4AF65]"
                  >
                    {STUDIO_INFO.phones[1].display}
                  </a>
                </div>
              </div>

              <div>
                <div className="flex items-center gap-2 text-xs tracking-[0.16em] uppercase text-[#D4AF65] mb-2">
                  <Clock className="w-3.5 h-3.5" />
                  <span>Business Hours</span>
                </div>
                <p className="text-sm text-[#F5F2EB]/90">{STUDIO_INFO.hours}</p>
                <p className="text-xs text-[#88847D] mt-1">{STUDIO_INFO.daysOpen}</p>
              </div>
            </div>

            {/* Interactive Google Map */}
            {GOOGLE_MAPS_API_KEY ? (
              <APIProvider
                apiKey={GOOGLE_MAPS_API_KEY}
                libraries={['places', 'marker']}
                language="en"
                region="IN"
              >
                <StudioMapInner />
              </APIProvider>
            ) : (
              <div className="h-[380px] sm:h-[440px] w-full bg-[#111111] border border-[#C6A15B]/25 flex flex-col items-center justify-center p-8 text-center">
                <MapPin className="w-8 h-8 text-[#D4AF65] mb-3" />
                <p className="font-serif text-xl text-[#F5F2EB] mb-2">
                  {STUDIO_INFO.brandName}
                </p>
                <p className="text-xs text-[#88847D] mb-5">{STUDIO_INFO.address}</p>
                <a
                  href={directionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="gold-metallic-btn px-5 py-2.5 text-xs font-semibold tracking-[0.16em] uppercase inline-flex items-center gap-2"
                >
                  <Navigation className="w-3.5 h-3.5" />
                  Get Directions
                </a>
              </div>
            )}

            {/* Quick Location Action Strip */}
            <div className="flex flex-wrap items-center gap-3">
              <a
                href={directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="gold-metallic-btn inline-flex items-center gap-2 px-6 py-3 text-xs font-semibold tracking-[0.16em] uppercase"
              >
                <Navigation className="w-4 h-4" />
                Get Directions
              </a>
              <a
                href={`tel:${STUDIO_INFO.phones[0].raw}`}
                className="inline-flex items-center gap-2 px-6 py-3 text-xs font-semibold tracking-[0.16em] uppercase border border-[#C6A15B]/45 text-[#D4AF65] hover:bg-[#C6A15B]/10 transition-colors"
              >
                <Phone className="w-4 h-4" />
                Call Now
              </a>
              <a
                href={`${STUDIO_INFO.socials.whatsappBase}?text=${encodeURIComponent(
                  'Hello TRUE WIPE CAR WASH, I need directions and service details.'
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 text-xs font-semibold tracking-[0.16em] uppercase border border-[#C6A15B]/30 text-[#F5F2EB] hover:border-[#D4AF65] transition-colors"
              >
                <MessageCircle className="w-4 h-4 text-[#D4AF65]" />
                WhatsApp Us
              </a>
            </div>
          </div>

          {/* Right Contact / Inquiry Form */}
          <div className="lg:col-span-5 bg-[#111111] border border-[#C6A15B]/25 p-7 sm:p-9">
            <h3 className="font-serif text-2xl sm:text-3xl text-[#F5F2EB] mb-2">
              Send an Inquiry
            </h3>
            <p className="text-xs text-[#88847D] mb-6 leading-relaxed">
              Have a question about PPF coverage, multi-year ceramic packages, or fleet
              detailing? Our Barnala studio desk will reply promptly.
            </p>

            {contactSent ? (
              <div className="border border-[#D4AF65]/50 bg-[#080808] p-6 text-center space-y-3">
                <CheckCircle2 className="w-8 h-8 text-[#D4AF65] mx-auto" />
                <h4 className="font-serif text-2xl text-[#F5F2EB]">Inquiry Received</h4>
                <p className="text-xs text-[#88847D] leading-relaxed">
                  Thank you for contacting TRUE WIPE CAR WASH. Our team will reach out to
                  you shortly during studio hours ({STUDIO_INFO.hours}).
                </p>
                <button
                  type="button"
                  onClick={() => setContactSent(false)}
                  className="mt-2 px-5 py-2 text-xs uppercase tracking-[0.14em] border border-[#C6A15B]/40 text-[#D4AF65]"
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form onSubmit={handleInquirySubmit} noValidate className="space-y-4">
                <div>
                  <label
                    htmlFor="inq-name"
                    className="block text-xs tracking-[0.14em] uppercase text-[#88847D] mb-1.5"
                  >
                    Full Name *
                  </label>
                  <input
                    id="inq-name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    maxLength={100}
                    required
                    placeholder="Your name"
                    className="w-full bg-[#080808] border border-[#C6A15B]/30 focus:border-[#D4AF65] px-4 py-3 text-sm text-[#F5F2EB] placeholder:text-[#88847D]/60 outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="inq-phone"
                    className="block text-xs tracking-[0.14em] uppercase text-[#88847D] mb-1.5"
                  >
                    Phone Number *
                  </label>
                  <input
                    id="inq-phone"
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    maxLength={20}
                    required
                    placeholder="e.g. 99214-00015"
                    className="w-full bg-[#080808] border border-[#C6A15B]/30 focus:border-[#D4AF65] px-4 py-3 text-sm font-mono text-[#F5F2EB] placeholder:text-[#88847D]/60 outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="inq-email"
                    className="block text-xs tracking-[0.14em] uppercase text-[#88847D] mb-1.5"
                  >
                    Email (Optional)
                  </label>
                  <input
                    id="inq-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    maxLength={120}
                    placeholder="you@example.com"
                    className="w-full bg-[#080808] border border-[#C6A15B]/30 focus:border-[#D4AF65] px-4 py-3 text-sm text-[#F5F2EB] placeholder:text-[#88847D]/60 outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="inq-subject"
                    className="block text-xs tracking-[0.14em] uppercase text-[#88847D] mb-1.5"
                  >
                    Vehicle / Service Topic *
                  </label>
                  <input
                    id="inq-subject"
                    type="text"
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    maxLength={120}
                    required
                    placeholder="e.g. Ceramic Coating for Fortuner"
                    className="w-full bg-[#080808] border border-[#C6A15B]/30 focus:border-[#D4AF65] px-4 py-3 text-sm text-[#F5F2EB] placeholder:text-[#88847D]/60 outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="inq-message"
                    className="block text-xs tracking-[0.14em] uppercase text-[#88847D] mb-1.5"
                  >
                    Message *
                  </label>
                  <textarea
                    id="inq-message"
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    maxLength={1000}
                    required
                    placeholder="Share how our detailing specialists can assist you..."
                    className="w-full bg-[#080808] border border-[#C6A15B]/30 focus:border-[#D4AF65] px-4 py-3 text-sm text-[#F5F2EB] placeholder:text-[#88847D]/60 outline-none resize-none"
                  />
                </div>

                {contactError && (
                  <div
                    role="alert"
                    className="border border-red-500/40 bg-red-950/30 px-4 py-2.5 text-xs text-red-200"
                  >
                    {contactError}
                  </div>
                )}

                <button
                  type="submit"
                  disabled={isSending}
                  className="w-full gold-metallic-btn inline-flex items-center justify-center gap-2 py-3.5 text-xs font-semibold tracking-[0.18em] uppercase disabled:opacity-60"
                >
                  {isSending ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      Sending...
                    </>
                  ) : (
                    <>
                      <Send className="w-3.5 h-3.5" />
                      Send Message
                    </>
                  )}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
