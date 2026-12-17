import React, { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  collection,
  deleteDoc,
  doc,
  limit,
  onSnapshot,
  orderBy,
  query,
  serverTimestamp,
  updateDoc,
  where,
} from 'firebase/firestore';
import type { User } from 'firebase/auth';
import { LogOut, Shield, Trash2, X } from 'lucide-react';
import {
  BOOTSTRAPPED_ADMIN_EMAIL,
  db,
  handleFirestoreError,
  OperationType,
  signInWithGoogle,
  signOutUser,
} from '../lib/firebase';
import { TIME_SLOTS } from '../data/studioData';
import { BrandEmblem } from './BrandEmblem';

interface StudioPortalModalProps {
  isOpen: boolean;
  onClose: () => void;
  currentUser: User | null;
  authReady: boolean;
}

interface BookingRecord {
  id: string;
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
  notes?: string;
  status: 'Pending' | 'Confirmed' | 'In Progress' | 'Completed' | 'Cancelled';
}

interface InquiryRecord {
  id: string;
  name: string;
  phone: string;
  email?: string;
  subject: string;
  message: string;
  status: 'New' | 'Contacted' | 'Resolved';
}

const BOOKING_STATUSES: BookingRecord['status'][] = [
  'Pending',
  'Confirmed',
  'In Progress',
  'Completed',
  'Cancelled',
];

export const StudioPortalModal: React.FC<StudioPortalModalProps> = ({
  isOpen,
  onClose,
  currentUser,
  authReady,
}) => {
  const [activeTab, setActiveTab] = useState<'bookings' | 'inquiries'>('bookings');
  const [statusFilter, setStatusFilter] = useState<'All' | BookingRecord['status']>('All');
  const [bookings, setBookings] = useState<BookingRecord[]>([]);
  const [inquiries, setInquiries] = useState<InquiryRecord[]>([]);
  const [loadingBookings, setLoadingBookings] = useState<boolean>(false);
  const [pendingDeleteId, setPendingDeleteId] = useState<string | null>(null);
  const [portalError, setPortalError] = useState<string | null>(null);

  const isAdmin = useMemo(() => {
    return Boolean(
      currentUser &&
        currentUser.emailVerified &&
        currentUser.email?.toLowerCase() === BOOTSTRAPPED_ADMIN_EMAIL.toLowerCase()
    );
  }, [currentUser]);

  useEffect(() => {
    if (!isOpen || !authReady || !currentUser) {
      setBookings([]);
      setInquiries([]);
      return;
    }

    setLoadingBookings(true);
    setPortalError(null);

    const bookingsPath = 'bookings';
    const bookingsQuery = isAdmin
      ? query(collection(db, bookingsPath), orderBy('createdAt', 'desc'), limit(50))
      : query(
          collection(db, bookingsPath),
          where('customerUid', '==', currentUser.uid),
          orderBy('createdAt', 'desc'),
          limit(25)
        );

    const unsubBookings = onSnapshot(
      bookingsQuery,
      (snapshot) => {
        const list: BookingRecord[] = snapshot.docs.map((d) => ({
          id: d.id,
          ...(d.data() as Omit<BookingRecord, 'id'>),
        }));
        setBookings(list);
        setLoadingBookings(false);
      },
      (error) => {
        setLoadingBookings(false);
        try {
          handleFirestoreError(error, OperationType.LIST, bookingsPath);
        } catch {
          setPortalError('Unable to load bookings. Please sign in with a verified account.');
        }
      }
    );

    let unsubInquiries: (() => void) | undefined;
    if (isAdmin) {
      const inquiriesPath = 'inquiries';
      const inquiriesQuery = query(
        collection(db, inquiriesPath),
        orderBy('createdAt', 'desc'),
        limit(50)
      );
      unsubInquiries = onSnapshot(
        inquiriesQuery,
        (snapshot) => {
          const list: InquiryRecord[] = snapshot.docs.map((d) => ({
            id: d.id,
            ...(d.data() as Omit<InquiryRecord, 'id'>),
          }));
          setInquiries(list);
        },
        (error) => {
          try {
            handleFirestoreError(error, OperationType.LIST, inquiriesPath);
          } catch {
            setPortalError('Unable to load inquiries.');
          }
        }
      );
    }

    return () => {
      unsubBookings();
      if (unsubInquiries) unsubInquiries();
    };
  }, [isOpen, authReady, currentUser, isAdmin]);

  const filteredBookings = useMemo(() => {
    if (statusFilter === 'All') return bookings;
    return bookings.filter((b) => b.status === statusFilter);
  }, [bookings, statusFilter]);

  const handleUpdateBookingStatus = async (
    bookingId: string,
    newStatus: BookingRecord['status']
  ) => {
    try {
      await updateDoc(doc(db, 'bookings', bookingId), {
        status: newStatus,
        updatedAt: serverTimestamp(),
      });
    } catch (error) {
      try {
        handleFirestoreError(error, OperationType.UPDATE, `bookings/${bookingId}`);
      } catch {
        setPortalError('Could not update booking status.');
      }
    }
  };

  const handleRescheduleSlot = async (bookingId: string, newSlot: string) => {
    if (!isAdmin) return;
    try {
      await updateDoc(doc(db, 'bookings', bookingId), {
        timeSlot: newSlot,
        updatedAt: serverTimestamp(),
      });
    } catch (error) {
      try {
        handleFirestoreError(error, OperationType.UPDATE, `bookings/${bookingId}`);
      } catch {
        setPortalError('Could not update time slot.');
      }
    }
  };

  const handleDeleteBooking = async (bookingId: string) => {
    if (!isAdmin) return;
    try {
      await deleteDoc(doc(db, 'bookings', bookingId));
      setPendingDeleteId(null);
    } catch (error) {
      try {
        handleFirestoreError(error, OperationType.DELETE, `bookings/${bookingId}`);
      } catch {
        setPortalError('Could not remove booking.');
      }
    }
  };

  const handleUpdateInquiryStatus = async (
    inquiryId: string,
    newStatus: InquiryRecord['status']
  ) => {
    if (!isAdmin) return;
    try {
      await updateDoc(doc(db, 'inquiries', inquiryId), {
        status: newStatus,
      });
    } catch (error) {
      try {
        handleFirestoreError(error, OperationType.UPDATE, `inquiries/${inquiryId}`);
      } catch {
        setPortalError('Could not update inquiry status.');
      }
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-50 bg-[#080808]/90 backdrop-blur-md flex items-center justify-center p-4 sm:p-6"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 12 }}
            transition={{ duration: 0.25 }}
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-label="TRUE WIPE Studio Booking Portal"
            className="bg-[#111111] border border-[#C6A15B]/40 w-full max-w-5xl max-h-[88vh] flex flex-col overflow-hidden"
          >
            {/* Header */}
            <div className="px-6 py-5 border-b border-[#C6A15B]/25 flex items-center justify-between gap-4 bg-[#0B0B0B]">
              <div className="flex items-center gap-3">
                <BrandEmblem size={36} />
                <div>
                  <h2 className="font-serif text-xl sm:text-2xl text-[#F5F2EB]">
                    {isAdmin ? 'Studio Management Console' : 'My Reservations'}
                  </h2>
                  <p className="text-xs text-[#88847D]">
                    {currentUser
                      ? `${currentUser.email}${isAdmin ? ' · Studio Administrator' : ''}`
                      : 'Sign in with Google to view your bookings or manage studio bays'}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                {currentUser && (
                  <button
                    type="button"
                    onClick={() => void signOutUser()}
                    className="inline-flex items-center gap-1.5 px-3 py-2 text-xs uppercase tracking-wider border border-[#C6A15B]/30 text-[#F5F2EB]/80 hover:text-[#D4AF65]"
                  >
                    <LogOut className="w-3.5 h-3.5" />
                    <span className="hidden sm:inline">Sign Out</span>
                  </button>
                )}
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close portal"
                  className="w-10 h-10 flex items-center justify-center border border-[#C6A15B]/30 text-[#F5F2EB] hover:text-[#D4AF65]"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Body */}
            <div className="p-6 overflow-y-auto flex-1">
              {!currentUser ? (
                <div className="max-w-md mx-auto py-12 text-center">
                  <Shield className="w-10 h-10 text-[#D4AF65] mx-auto mb-4" />
                  <h3 className="font-serif text-2xl text-[#F5F2EB] mb-3">
                    Access Your Studio Portal
                  </h3>
                  <p className="text-sm text-[#88847D] mb-6 leading-relaxed">
                    Sign in to track your personal detailing bookings or, for studio
                    management, sign in with the authorized TRUE WIPE administrator account.
                  </p>
                  <button
                    type="button"
                    onClick={() => void signInWithGoogle()}
                    className="gold-metallic-btn px-7 py-3 text-xs font-semibold tracking-[0.18em] uppercase"
                  >
                    Continue with Google
                  </button>
                </div>
              ) : (
                <div className="space-y-6">
                  {portalError && (
                    <div className="border border-red-500/40 bg-red-950/30 px-4 py-3 text-xs text-red-200">
                      {portalError}
                    </div>
                  )}

                  {/* Admin Tab Switcher */}
                  {isAdmin && (
                    <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#C6A15B]/20 pb-4">
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => setActiveTab('bookings')}
                          className={`px-4 py-2 text-xs font-semibold tracking-[0.14em] uppercase border ${
                            activeTab === 'bookings'
                              ? 'bg-[#C6A15B] text-[#080808] border-[#C6A15B]'
                              : 'bg-[#080808] text-[#F5F2EB]/80 border-[#C6A15B]/25'
                          }`}
                        >
                          Bookings ({bookings.length})
                        </button>
                        <button
                          type="button"
                          onClick={() => setActiveTab('inquiries')}
                          className={`px-4 py-2 text-xs font-semibold tracking-[0.14em] uppercase border ${
                            activeTab === 'inquiries'
                              ? 'bg-[#C6A15B] text-[#080808] border-[#C6A15B]'
                              : 'bg-[#080808] text-[#F5F2EB]/80 border-[#C6A15B]/25'
                          }`}
                        >
                          Customer Inquiries ({inquiries.length})
                        </button>
                      </div>

                      {activeTab === 'bookings' && (
                        <div className="flex flex-wrap items-center gap-1.5">
                          {(['All', ...BOOKING_STATUSES] as const).map((status) => (
                            <button
                              key={status}
                              type="button"
                              onClick={() => setStatusFilter(status)}
                              className={`px-3 py-1.5 text-[11px] uppercase tracking-wider border ${
                                statusFilter === status
                                  ? 'border-[#D4AF65] text-[#D4AF65] bg-[#C6A15B]/15'
                                  : 'border-[#C6A15B]/20 text-[#88847D] hover:text-[#F5F2EB]'
                              }`}
                            >
                              {status}
                            </button>
                          ))}
                        </div>
                      )}
                    </div>
                  )}

                  {/* Bookings List */}
                  {activeTab === 'bookings' && (
                    <>
                      {loadingBookings ? (
                        <p className="text-sm text-[#88847D] py-10 text-center">
                          Loading reservations...
                        </p>
                      ) : filteredBookings.length === 0 ? (
                        <div className="border border-[#C6A15B]/20 bg-[#080808] p-10 text-center">
                          <p className="font-serif text-xl text-[#F5F2EB] mb-2">
                            No reservations found
                          </p>
                          <p className="text-xs text-[#88847D]">
                            {isAdmin
                              ? 'New customer bookings will appear here automatically in real time.'
                              : 'Bookings submitted while signed in will appear here.'}
                          </p>
                        </div>
                      ) : (
                        <div className="space-y-4">
                          {filteredBookings.map((booking) => (
                            <div
                              key={booking.id}
                              className="bg-[#080808] border border-[#C6A15B]/25 p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-5"
                            >
                              <div className="space-y-1.5">
                                <div className="flex flex-wrap items-center gap-2 text-xs">
                                  <span className="font-mono text-[#D4AF65] tabular-nums">
                                    {booking.referenceCode}
                                  </span>
                                  <span aria-hidden="true" className="text-[#88847D]">·</span>
                                  <span className="text-[#F5F2EB] font-medium">
                                    {booking.serviceName}
                                  </span>
                                  <span aria-hidden="true" className="text-[#88847D]">·</span>
                                  <span className="text-[#88847D]">{booking.serviceMode}</span>
                                </div>

                                <p className="text-sm text-[#F5F2EB]/90">
                                  {booking.customerName} ({booking.phoneNumber}) —{' '}
                                  <span className="text-[#D4AF65]">
                                    {booking.vehicleBrand} {booking.vehicleModel}
                                  </span>{' '}
                                  ({booking.vehicleCategory}
                                  {booking.registrationNumber
                                    ? ` · ${booking.registrationNumber}`
                                    : ''}
                                  )
                                </p>

                                <p className="text-xs font-mono text-[#88847D] tabular-nums">
                                  Date: {booking.bookingDate} · Slot: {booking.timeSlot}
                                </p>

                                {booking.notes && (
                                  <p className="text-xs text-[#88847D] italic">
                                    Note: “{booking.notes}”
                                  </p>
                                )}
                              </div>

                              <div className="flex flex-wrap items-center gap-3 shrink-0">
                                {isAdmin ? (
                                  <>
                                    <select
                                      aria-label={`Change time slot for ${booking.referenceCode}`}
                                      value={booking.timeSlot}
                                      onChange={(e) =>
                                        void handleRescheduleSlot(booking.id, e.target.value)
                                      }
                                      className="bg-[#111111] border border-[#C6A15B]/30 px-2.5 py-2 text-xs font-mono text-[#F5F2EB] outline-none"
                                    >
                                      {TIME_SLOTS.map((slot) => (
                                        <option key={slot} value={slot}>
                                          {slot}
                                        </option>
                                      ))}
                                    </select>

                                    <select
                                      aria-label={`Change status for ${booking.referenceCode}`}
                                      value={booking.status}
                                      onChange={(e) =>
                                        void handleUpdateBookingStatus(
                                          booking.id,
                                          e.target.value as BookingRecord['status']
                                        )
                                      }
                                      className="bg-[#111111] border border-[#D4AF65]/50 px-3 py-2 text-xs text-[#D4AF65] outline-none"
                                    >
                                      {BOOKING_STATUSES.map((st) => (
                                        <option key={st} value={st}>
                                          {st}
                                        </option>
                                      ))}
                                    </select>

                                    {pendingDeleteId === booking.id ? (
                                      <div className="flex items-center gap-2">
                                        <button
                                          type="button"
                                          onClick={() => void handleDeleteBooking(booking.id)}
                                          className="px-3 py-2 text-[11px] uppercase bg-red-600 text-white"
                                        >
                                          Confirm Delete
                                        </button>
                                        <button
                                          type="button"
                                          onClick={() => setPendingDeleteId(null)}
                                          className="px-2 py-2 text-[11px] text-[#88847D]"
                                        >
                                          Cancel
                                        </button>
                                      </div>
                                    ) : (
                                      <button
                                        type="button"
                                        onClick={() => setPendingDeleteId(booking.id)}
                                        aria-label={`Delete booking ${booking.referenceCode}`}
                                        className="p-2 border border-[#C6A15B]/25 text-[#88847D] hover:text-red-400 hover:border-red-400/50 transition-colors"
                                      >
                                        <Trash2 className="w-4 h-4" />
                                      </button>
                                    )}
                                  </>
                                ) : (
                                  <div className="flex items-center gap-3">
                                    <span className="text-xs uppercase tracking-wider text-[#D4AF65]">
                                      Status: {booking.status}
                                    </span>
                                    {booking.status === 'Pending' && (
                                      <button
                                        type="button"
                                        onClick={() =>
                                          void handleUpdateBookingStatus(booking.id, 'Cancelled')
                                        }
                                        className="px-3 py-1.5 text-xs border border-red-400/40 text-red-300 hover:bg-red-950/40"
                                      >
                                        Cancel
                                      </button>
                                    )}
                                  </div>
                                )}
                              </div>
                            </div>
                          ))}
                        </div>
                      )}
                    </>
                  )}

                  {/* Admin Inquiries Tab */}
                  {isAdmin && activeTab === 'inquiries' && (
                    <div className="space-y-4">
                      {inquiries.length === 0 ? (
                        <div className="border border-[#C6A15B]/20 bg-[#080808] p-10 text-center text-sm text-[#88847D]">
                          No customer inquiries submitted yet.
                        </div>
                      ) : (
                        inquiries.map((inq) => (
                          <div
                            key={inq.id}
                            className="bg-[#080808] border border-[#C6A15B]/25 p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                          >
                            <div className="space-y-1">
                              <div className="flex items-center gap-2 text-xs text-[#D4AF65]">
                                <span className="font-medium">{inq.name}</span>
                                <span aria-hidden="true">·</span>
                                <span className="font-mono tabular-nums">{inq.phone}</span>
                                {inq.email && (
                                  <>
                                    <span aria-hidden="true">·</span>
                                    <span className="text-[#88847D]">{inq.email}</span>
                                  </>
                                )}
                              </div>
                              <p className="text-sm font-medium text-[#F5F2EB]">{inq.subject}</p>
                              <p className="text-xs text-[#88847D] leading-relaxed">
                                {inq.message}
                              </p>
                            </div>
                            <select
                              aria-label={`Status for inquiry from ${inq.name}`}
                              value={inq.status}
                              onChange={(e) =>
                                void handleUpdateInquiryStatus(
                                  inq.id,
                                  e.target.value as InquiryRecord['status']
                                )
                              }
                              className="bg-[#111111] border border-[#D4AF65]/50 px-3 py-2 text-xs text-[#D4AF65] outline-none shrink-0"
                            >
                              <option value="New">New</option>
                              <option value="Contacted">Contacted</option>
                              <option value="Resolved">Resolved</option>
                            </select>
                          </div>
                        ))
                      )}
                    </div>
                  )}
                </div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
