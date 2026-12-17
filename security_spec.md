# TRUE WIPE CAR WASH — Security Specification (Phase 0)

## 1. Data Invariants
1. **Default-Deny Baseline**: Every path not explicitly matched is denied for all reads and writes.
2. **PII Isolation**: Customer names, phone numbers, registration numbers, and inquiry details in `/bookings` and `/inquiries` are never publicly readable or listable. Only verified studio administrators (`isAdmin()`) or the authenticated `customerUid` owner (for their own bookings) can read booking records.
3. **Initial State Enforcement**: Publicly submitted bookings MUST enter with `status == 'Pending'`, and inquiries MUST enter with `status == 'New'`. Clients cannot forge `Confirmed` or `Completed` status on creation.
4. **Temporal Integrity**: `createdAt` and `updatedAt` MUST match `request.time`.
5. **Identity Integrity**: If `customerUid` is supplied on a booking, it MUST match `request.auth.uid` and the user MUST be signed in with a verified account. Unauthenticated customers cannot claim someone else's `customerUid`.
6. **Immutable Fields**: `createdAt`, `referenceCode`, and `customerUid` cannot be modified after creation.
7. **Admin Verification**: `isAdmin()` requires `request.auth != null`, `request.auth.token.email_verified == true`, and either the bootstrapped owner email or presence in `/admins/$(request.auth.uid)`.
8. **Path & Field Size Bounds**: Every document ID must match `^[a-zA-Z0-9_\-]+$` (`<= 128` chars), and every string field has strict `.size()` bounds.

## 2. The "Dirty Dozen" Adversarial Payloads
1. **Shadow Field Injection on Booking**: Sending `{ ..., "isFreeVip": true }` -> Rejected (`keys().hasOnly(...)`).
2. **Status Bypass on Booking Create**: Sending `{ ..., "status": "Confirmed" }` -> Rejected (`status == 'Pending'`).
3. **Identity Spoofing on Booking**: Unauthenticated user sending `customerUid: "victim-uid"` -> Rejected.
4. **Fake Timestamp on Booking Create**: Sending `createdAt: "2020-01-01T00:00:00Z"` -> Rejected (`createdAt == request.time`).
5. **Document ID Poisoning**: Creating `/bookings/invalid id with spaces and 2kb...` -> Rejected (`isValidId(bookingId)`).
6. **Phone Pattern Violation**: Sending `phoneNumber: "DROP TABLE bookings;"` -> Rejected (`matches('^[+0-9\\s\\-()]{7,20}$')`).
7. **Public PII Scraping (`list /bookings`)**: Unauthenticated or non-admin user querying `/bookings` without `customerUid == auth.uid` -> Rejected.
8. **PII Single-Doc Get (`get /bookings/{id}`)**: Non-owner authenticated user attempting `get` on another customer's booking -> Rejected.
9. **Inquiry PII Scraping (`list /inquiries`)**: Non-admin user querying `/inquiries` -> Rejected.
10. **Admin Self-Elevation**: Non-admin user creating `/admins/{myUid}` -> Rejected.
11. **Immutable Reference Code Tampering**: Authenticated user updating `referenceCode` or `createdAt` -> Rejected.
12. **Email Spoofing Attack**: Unverified account (`email_verified: false`) attempting admin read/write -> Rejected.
