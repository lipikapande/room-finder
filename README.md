# Room Finder

## Project

- Purpose: A responsive React + Vite app for finding rental rooms and for owners to add/manage listings. Supabase is used for authentication, the Postgres database, and image storage.

## Idea / User Flows

- Room Finder: search by location (highest priority), filter by price range, property type, tenant preference, and view listing details.
- Room Owner: add new listings with multiple images, edit images/details, delete listings, and view all owned rooms.

## Implementation

- Frontend: React with Vite. Main pages live in `src/pages`: Home, AddRoom, EditRoom, MyRooms.
- Components: `src/components` contains UI pieces like `RoomCard` and `Navbar`.
- Auth & Context: `src/context/AuthContext.jsx` and `src/hooks/useAuth.js` provide auth helpers.
- Supabase: client and env integration in `src/supabaseClient.js`.
  - Uses Supabase Auth for login/signup.
  - Stores room records in a `rooms` table with an `images` text[] column containing public URLs.
  - Uploads images to a public storage bucket named `room-images` and saves public URLs to the DB.

## Key Behaviors

- Location-priority search and client-side filters (see `src/pages/Home.jsx`).
- Multiple image upload with client preview, upload to Supabase storage, and saving public URLs (see `src/pages/AddRoom.jsx` and `src/pages/EditRoom.jsx`).
- Owner-only edit/delete flows and image removal (see `src/pages/MyRooms.jsx` and `src/pages/EditRoom.jsx`).
- Deletion removes storage files by deriving the storage path from the public URL.

## Run locally

1. Install dependencies:

```bash
npm install
```

2. Add environment variables in the project root (.env):

```
VITE_SUPABASE_URL=your-supabase-url
VITE_SUPABASE_ANON_KEY=your-supabase-anon-key
```

3. Run the dev server:

```bash
npm run dev
```

## Supabase notes

- Created a public storage bucket named `room-images`.
- Created a `rooms` table with columns such as: `id`, `title`, `location`, `rent_price` (integer), `property_type`, `tenant_preference`, `contact_number`, `description`, `user_id`, `images` (text[]), `created_at`.
- Added RLS policies so only owners can modify their rows.

## Why this fits the assignment

- Implements required flows: searching, filtering, listing display, owner CRUD for rooms, multiple image uploads, and Supabase integration.
- Code is modular and ready to extend with server-side validation, pagination, or deployment setup.
