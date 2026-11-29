# PanaHome — Implementation Breakdown (UI / Backend / Features)

## 1. UI (Frontend / Screens / Components)

### A. Auth & Onboarding
- `app/index.tsx` — splash/entry
- `app/role-select.tsx` — role picker (buyer/seller)
- `app/(auth)/login.tsx` — email/password login
- `app/(auth)/signup.tsx` — signup with role + name + phone
- `app/(auth)/forgot-password.tsx` — reset password

### B. Buyer UI
- `app/(buyer)/home.tsx` — property list + search + filters + voice search button
- `app/(buyer)/property-details.tsx` — details, images, favorite, schedule appointment
- `app/(buyer)/favorites.tsx` — saved properties
- `app/(buyer)/history.tsx` — recently viewed
- `app/(buyer)/schedule-appointment.tsx` — booking form
- `app/(buyer)/complaint-centre.tsx` — file complaint
- `app/(buyer)/ar-walkthrough.tsx` — AR viewport (UI; real scene Phase-II)
- `app/(buyer)/ar-furniture-placement.tsx` — furniture placement UI
- `app/(buyer)/profile.tsx` — buyer profile
- `app/(buyer)/ai-assistant.tsx` — chat UI

### C. Seller UI
- `app/(seller)/dashboard.tsx` — stats + quick actions
- `app/(seller)/add-property/step-1-basic.tsx` — title, type, price, area
- `app/(seller)/add-property/step-2-rooms.tsx` — floors + rooms structure
- `app/(seller)/add-property/step-3-capture.tsx` — capture checklist
- `app/(seller)/add-property/step-4-location.tsx` — address + map
- `app/(seller)/add-property/step-5-review.tsx` — review & submit
- `app/(seller)/edit-property.tsx` — edit listing
- `app/(seller)/analytics.tsx` — charts (UI)
- `app/(seller)/availability-settings.tsx` — available days/hours
- `app/(seller)/capture-checklist.tsx` — room/spot progress (green status)
- `app/(seller)/ar-capture.tsx` — camera capture screen
- `app/(seller)/history.tsx` — seller history
- `app/(seller)/profile.tsx` — seller profile

### D. Admin UI
- `app/(admin)/dashboard.tsx` — overview stats
- `app/(admin)/property-approvals.tsx` — approve/reject listings
- `app/(admin)/user-management.tsx` — suspend/reactivate users
- `app/(admin)/complaint-management.tsx` — resolve/dismiss
- `app/(admin)/profile.tsx` — admin profile

### E. Shared UI Components
- `components/common/Button.tsx`, `Card.tsx`, `Input.tsx`, `Loader.tsx`
- `components/property/PropertyCard.tsx`, `PropertyList.tsx`
- `components/ar/ARCaptureGuide.tsx`, `ARControls.tsx`, `ARCubeViewer.tsx`, `ARFurnitureModel.tsx`, `ARRoomSelector.tsx`, `CameraView.tsx`
- `components/charts/AnalyticsChart.tsx`

### F. UI State & Styling
- `contexts/SettingsContext.tsx` — theme/settings
- `store/uiStore.ts` — UI state (modals, toasts)
- `tailwind.config.js`, `global.css`, `nativewind-env.d.ts`
- `metro.config.js`, `babel.config.js`

---

## 2. Backend (Services / Data / Infra)

### A. Core Infra
- `services/supabase.ts` — Supabase client (URL + anon key from env)
- `.env` / `.env.example` — config
- `supabase/migrations/*.sql` — schema + RLS (10 files)

### B. Authentication Backend
- `services/authService.ts` — signIn, signUp, signOut, getCurrentUser, onAuthStateChange, resetPassword
- `store/authStore.ts` — user state
- DB: `profiles` table + trigger `handle_new_user`
- RLS: profiles policies

### C. Property Backend
- `services/propertyService.ts` — CRUD, search, favorites, structure (floors/rooms), property structure fetch
- DB: `properties`, `property_images`, `property_floors`, `property_rooms`
- RLS: properties, property_images, floors, rooms

### D. AR Capture Backend
- `services/blurDetectionService.ts` — OpenCV.js blur score
- `services/fakeImageService.ts` — Google Vision (or alt)
- DB: `capture_spots`, `photos`
- RLS: capture_spots, photos

### E. Appointments & Availability Backend
- `services/appointmentService.ts` — create/list/update appointments
- DB: `appointments`, `seller_availability`
- RLS: appointments, seller_availability

### F. Complaints Backend
- `services/complaintService.ts` — file/list/resolve complaints
- DB: `complaints`
- RLS: complaints

### G. AI / Price / Voice Backend
- `services/priceApiService.ts` — getPriceRecommendation, getPriceTrend (axios → Flask)
- `services/voiceSearchService.ts` — speech recognition wrapper
- Backend (separate): scikit-learn model + Flask API (host on Render/Railway)
- (Optional) In-app messaging via Supabase Realtime

### H. Utilities
- `utils/validators.ts`, `formatters.ts`, `constants.ts`, `logger.ts`, `imageCompressor.ts`, `roomDataManager.ts`, `cubeMapGenerator.ts`

---

## 3. Features (Functional Requirements)

### F1. Authentication & Roles
- Signup/login with buyer/seller role
- Session persistence
- Role-based navigation
- Profile management

### F2. Property Listings
- Seller create/edit/delete property
- Multi-step add-property wizard (basic → rooms → capture → location → review)
- Buyer browse/search/filter
- Property details view
- Status workflow: pending → available/sold

### F3. Favorites
- Add/remove favorite
- Favorites list

### F4. Viewing History
- Auto-track viewed properties
- History list

### F5. Schedule Appointment
- Seller set available days/hours
- Buyer book appointment
- Status: pending/confirmed/cancelled/completed

### F6. Complaint Centre
- Buyer file complaint (fake/misleading listing)
- Admin resolve/dismiss

### F7. AR Capture (Seller)
- Multi-floor/room structure definition
- Per-room capture spots
- Multi-photo per spot (blur check)
- Green status when spot complete
- Quality tier (basic/enhanced/full) by spot count

### F8. AR Walkthrough (Buyer)
- View property photos in AR viewport
- Room navigation
- (Phase-II: real ViroScene with photos)

### F9. AR Furniture Placement (Buyer)
- Place 3D furniture models in AR
- Scale/orientation adjust
- (Phase-II: real AR with models)

### F10. AI Price Recommendation
- Predict price from property features
- Show trend by location/type

### F11. Fake Image Detection
- Validate uploaded images
- Flag suspicious listings

### F12. Voice Search
- Search by voice input

### F13. Admin Panel
- Dashboard stats
- Property approvals (approve/reject with reason)
- User management (suspend/reactivate)
- Complaint management

### F14. Analytics (Seller)
- View counts, inquiry counts
- Peak activity, popular properties
- Charts

### F15. Settings & Profile
- Edit profile, avatar, phone
- App settings (theme, etc.)

---

## Phase-I (30%) — What must be working
| Layer | Must be done |
|-------|--------------|
| UI | All screens present & navigable (already) |
| Backend | Auth + Property CRUD + Favorites (real DB) |
| Features | F1, F2 (partial), F3 working end-to-end |
| AR/AI/Voice | UI + stubs only |

## Phase-II — Full implementation
- F7 real capture (blur integration)
- F8, F9 real AR
- F10 model training + API
- F11 fake detection
- F12 voice recognition
- F13, F14 full backend
- F15 complete