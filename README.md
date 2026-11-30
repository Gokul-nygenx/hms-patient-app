# Hospital Management System – Patient Mobile Application (`hms-patient-app`)

> **Cross-Platform Mobile App for Patients** built with **React Native**, **Expo (SDK 58)**, **Expo Router (File-based navigation)**, **TypeScript**, and **Supabase Auth**.

---

## 1. Project Overview & Architecture

`hms-patient-app` is the dedicated patient-facing mobile application for the One Stop Hospital Management System. It enables patients to discover doctors, book and pay for consultations, access medical records and lab reports, manage prescriptions and refills, receive hospital notices and health camp offers, apply for careers, and trigger emergency ambulance assistance.

### Current Implementation State
- **Framework**: React Native 0.88 + Expo 58.1 + Expo Router 58.0 + TypeScript.
- **Navigation Shell**: Native bottom tab layout (`Home`, `Visits`, `Records`, `Payments`) with Expo stack navigation for module screens.
- **Existing Module Shells**: 12 placeholder modules implemented under `src/modules/`:
  - `auth`, `home`, `doctors`, `appointments`, `records`, `lab`, `pharmacy`, `emergency`, `payments`, `notices`, `offers`, and `careers`.
- **Infrastructure Clients**:
  - `src/lib/api.ts`: Centralized fetch client targeting `hms-backend-api` with Bearer token injection.
  - `src/lib/supabase.ts`: Supabase client configuration for patient identity and session management.
  - `.env.example`: Configuration for `EXPO_PUBLIC_API_URL`, `EXPO_PUBLIC_SUPABASE_URL`, `EXPO_PUBLIC_SUPABASE_ANON_KEY`, and `EXPO_PUBLIC_FIREBASE_CONFIG`.

---

## 2. Functional Requirements & Screen Specifications

Based on the **Integrated Hospital Management System Functional Requirements Specification**, the patient app covers the following core capabilities:

### 2.1 Sign-In, Registration & Account Recovery (§4.2)
- **Inputs**: Mobile number, User ID, Password, Email address, SMS/Email OTP code, Privacy/Consent checkbox.
- **Flow**:
  1. Patient enters mobile number/User ID and password or requests OTP sign-in.
  2. For registration: capture demographics, validate password policy, capture data processing consent with timestamp, and verify via OTP.
  3. Session is managed via Supabase Auth with persistent secure storage.
- **Business Rules**:
  - Duplicate mobile numbers/User IDs are prevented.
  - OTP attempt limits and 60-second resend cooldowns enforced.
  - Error messages must not disclose account existence.

### 2.2 Home Dashboard (§4.1)
- **Inputs**: Authenticated patient profile, next appointment, pending balance, unread diagnostic reports, published announcements.
- **Flow**:
  1. Personalized greeting with patient name.
  2. Prominent **Next Appointment Card** with doctor name, specialty, date/time, and appointment status.
  3. Actionable notification pills: **Pending Bill** (with quick pay deep-link) and **New Report Available** (with PDF view deep-link).
  4. Quick action shortcuts: *Book Appointment*, *Lab Tests*, *Medicines & Refills*, *Pay Bill*, *My Records*, *Emergency SOS*.
  5. Persistent bottom navigation bar: **Home**, **Visits**, **Records**, **Payments**.
- **Business Rules**:
  - **Emergency SOS** action must be visually distinct (red/critical styling) and **never obstructed** by promotional banners.
  - Clean empty states when there are no upcoming appointments or pending bills.

### 2.3 Find a Doctor & Specialty Directory (§4.3)
- **Inputs**: Hospital branch, medical specialty, doctor name (fuzzy search), availability day, consultation fee filter, video vs. in-person mode.
- **Flow**:
  1. Patient searches directory by doctor name or browses specialties (Cardiology, Pediatrics, Orthopedics, etc.).
  2. Filters: consultation fee range, OPD days, home-visit or video consultation availability.
  3. Doctor profile view: photo, qualification degrees, specialty training, years of experience, OPD schedule slots, consultation fee, and patient ratings.
  4. Direct trigger into slot selection.

### 2.4 Appointment Scheduling & Booking (§4.4)
- **Inputs**: Doctor ID, clinic branch, consultation date, time slot, consultation mode (In-person vs. Video), reason for visit.
- **Flow**:
  1. Real-time calendar slot picker highlighting available, fast-filling, and unavailable slots.
  2. On slot selection, an atomic 5-minute slot lock is held via Redis on `hms-backend-api` to prevent double booking.
  3. Review booking screen displaying doctor fee, branch address or video link info, and cancellation/reschedule policy.
  4. Payment checkout via Razorpay (UPI, Cards, Netbanking).
  5. Confirmation screen displaying unique Booking Reference (e.g., `APT-2026-1021`), "Add to Calendar" button, and download receipt option.

### 2.5 Medical Records & Health Wallet (§4.5)
- **Inputs**: Authenticated patient context, category filters, date ranges.
- **Tabs**:
  - **All Records**: Combined timeline of hospital visits, diagnoses, and discharge notes.
  - **Prescriptions**: Doctor-signed active and historical prescriptions with dosage, frequency, and duration.
  - **Lab Reports**: Pathology and diagnostic test results with normal reference ranges, specimen date, and pathologist sign-off.
  - **Radiology & Imaging**: X-Ray, MRI, CT scan reports with PACS/DICOM viewer links where integrated.
  - **Discharge Summaries**: Inpatient discharge notes, follow-up instructions, and medication plans.
  - **Vitals & Allergies**: Blood group, recorded vitals history (BP, Pulse, SpO2), and known drug/food allergies.
- **Capabilities**: Secure in-app viewing and high-resolution PDF download.

### 2.6 Billing, Payments & Receipts (§4.6)
- **Inputs**: Outstanding invoices, advance payment requests, promo codes, payment gateway transaction response.
- **Flow**:
  1. Summary card showing total outstanding hospital balance and due dates.
  2. Detailed invoice itemization (OPD charges, lab tests, pharmacy dispensing, room tariff).
  3. Promo code validation engine with instantaneous discount calculation.
  4. Razorpay checkout initiation with idempotent webhook and callback handling.
  5. Downloadable GST-compliant PDF receipts with payment transaction ID.

### 2.7 Laboratory Test Booking (§4.7)
- **Inputs**: Test/package name, collection mode (Home Collection vs. Hospital Lab Visit), address for home collection, date and time slot.
- **Flow**:
  1. Browse pathology and health checkup packages (e.g., CBC, Lipid Profile, Thyroid Panel).
  2. Select collection mode: Hospital walk-in or phlebotomist home collection.
  3. Slot booking and prepayment.
  4. Sample tracking timeline: *Order Placed* → *Sample Collected* → *In Lab Processing* → *Report Ready*.

### 2.8 Pharmacy, Prescriptions & Refill Orders (§4.8)
- **Inputs**: Active prescription list, refill request quantity, delivery address.
- **Flow**:
  1. View prescribed medications with dosage instructions (e.g., "1 tablet after breakfast for 7 days").
  2. Daily medication dosage reminders (push notifications at configured times).
  3. 1-tap "Request Refill" for eligible chronic prescriptions.
  4. Pharmacist verification tracking: *Requested* → *Under Pharmacist Review* → *Approved / Dispensed*.
  5. Allergy warning alerts when medications clash with recorded allergy profile.

### 2.9 Emergency SOS & Ambulance Request (§4.9)
- **Inputs**: Emergency type, callback phone number, GPS coordinates or manual pickup address.
- **Flow**:
  1. Dedicated, red-accented Emergency SOS interface.
  2. Instant 1-tap phone dialer fallback (`tel:108` or Hospital ER Hotline).
  3. GPS location detection with manual landmark override.
  4. Real-time ambulance request submission to the hospital case management queue.
  5. Live dispatch tracking: *Request Received* → *Ambulance Assigned* → *Driver En Route (ETA)*.

### 2.10 Patient Engagement Modules (§6)
- **Hospital Notices & Announcements (§6.2)**: OPD schedule changes, holiday advisories, and urgent health alerts with read-acknowledgement tracking.
- **Health Offers & Camp Packages (§6.3)**: Hospital-approved checkup packages and seasonal wellness offers with promo codes.
- **Hospital Careers (§6.1)**: Public hospital job openings, department filtering, and application submission with resume upload.

---

## 3. What to Build Next (Implementation Roadmap)

```mermaid
flowchart TD
    M1[Phase 1: Real Auth & State] --> M2[Phase 2: Doctor Booking & Razorpay]
    M2 --> M3[Phase 3: EMR Records & PDF Export]
    M3 --> M4[Phase 4: Lab, Pharmacy & Emergency]
    M4 --> M5[Phase 5: Push Notifications & Polish]
```

### Phase 1: Authentication & Patient Profile State
- [ ] Implement Supabase Phone Auth with SMS OTP verification in `src/modules/auth/AuthScreen.tsx`.
- [ ] Build global `useAuthStore` (Zustand or React Context) storing authenticated user, tokens, and patient profile metadata.
- [ ] Connect `src/lib/api.ts` to attach live Supabase Bearer tokens to all outbound requests.
- [ ] Build patient onboarding profile setup (Name, DOB, Gender, Blood Group, Emergency Contact, Consent).

### Phase 2: Doctor Directory, Slot Hold & Razorpay Booking
- [ ] Implement live Doctor search in `src/modules/doctors/DoctorsScreen.tsx` consuming `GET /api/v1/doctors/` with specialty and branch filters.
- [ ] Build Doctor Details & Slot Picker in `src/modules/appointments/AppointmentsScreen.tsx` consuming `GET /api/v1/doctors/{id}/slots`.
- [ ] Implement atomic slot reservation call `POST /api/v1/appointments/hold-slot` with 5-minute countdown timer.
- [ ] Integrate Razorpay React Native checkout / web checkout for appointment fee payment.
- [ ] Handle booking confirmation and add event to device native calendar via `expo-calendar`.

### Phase 3: Medical Records Viewer & PDF Download
- [ ] Build multi-tab Medical Records screen in `src/modules/records/RecordsScreen.tsx` consuming `GET /api/v1/emr/patient-records`.
- [ ] Implement PDF preview and download using `expo-file-system` and `expo-sharing`.
- [ ] Add known Allergies and Chronic Conditions banner at the top of the records overview.

### Phase 4: Pharmacy Refills, Lab Orders & Emergency SOS
- [ ] Connect `src/modules/pharmacy/PharmacyScreen.tsx` to display active e-prescriptions from `GET /api/v1/pharmacy/prescriptions`.
- [ ] Implement "Request Refill" button triggering `POST /api/v1/pharmacy/refill-request`.
- [ ] Build Lab Test catalog in `src/modules/lab/LabScreen.tsx` with Home vs. Hospital collection toggle.
- [ ] Implement Emergency SOS in `src/modules/emergency/EmergencyScreen.tsx` utilizing `expo-location` for GPS coordinates and dispatching to `POST /api/v1/external-coord/emergency-sos`.

### Phase 5: Push Notifications, In-App Notices & Offline Resilience
- [ ] Configure Expo Notifications / Firebase Cloud Messaging (FCM) for appointment reminders, lab report ready alerts, and refill approvals.
- [ ] Connect `src/modules/notices/NoticesScreen.tsx` with `POST /api/v1/notices-ads/acknowledge` for mandatory notices.
- [ ] Add offline caching with TanStack Query / MMKV for offline access to recent medical records and emergency numbers.

---

## 4. API Endpoints Consumed (Backend Dependencies)

| Module | Method | Endpoint | Description |
| :--- | :--- | :--- | :--- |
| **Auth** | `POST` | `/api/v1/auth/patient-sync` | Sync Supabase session with internal patient DB |
| **Doctors** | `GET` | `/api/v1/doctors/` | Search doctors with specialty, branch, fee filters |
| **Appointments** | `GET` | `/api/v1/doctors/{id}/slots` | Available OPD & video slots |
| **Appointments** | `POST` | `/api/v1/appointments/hold` | Acquire temporary 5-minute Redis slot lock |
| **Appointments** | `POST` | `/api/v1/appointments/book` | Confirm appointment & link Razorpay payment |
| **EMR** | `GET` | `/api/v1/emr/patient-records` | Prescriptions, discharge notes, and summaries |
| **Lab** | `GET` | `/api/v1/diagnostics/reports` | Completed lab results & report PDFs |
| **Pharmacy** | `GET` | `/api/v1/pharmacy/patient-prescriptions` | Active medication schedules |
| **Pharmacy** | `POST` | `/api/v1/pharmacy/refill-request` | Submit refill request to pharmacist queue |
| **Billing** | `GET` | `/api/v1/billing/invoices` | Patient unpaid and historical bills |
| **Payments** | `POST` | `/api/v1/billing/razorpay-order` | Create Razorpay order ID |
| **Emergency** | `POST` | `/api/v1/external-coord/emergency-sos` | Trigger ambulance dispatch with GPS |
| **Notices** | `GET` | `/api/v1/notices-ads/patient-notices` | Hospital announcements & health camp offers |

---

## 5. Development & Verification Commands

```bash
# Install dependencies
pnpm install

# Run TypeScript typecheck
pnpm exec tsc --noEmit

# Run Metro bundler for Web / Mobile preview
pnpm run web
pnpm run android
pnpm run ios
```
