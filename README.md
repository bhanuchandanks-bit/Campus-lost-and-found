# CampusFind — Campus Lost & Found Portal

## Problem statement
Students frequently misplace belongings around campus, while people who find those items may not know how to identify or contact the owner. Information is often scattered across class groups and notice boards. CampusFind provides one searchable community board for reporting lost and found items, discovering possible matches, contacting reporters and tracking resolved listings.

## Level
Beginner to intermediate frontend project.

## Tech stack
- HTML5 for semantic page structure and accessible forms
- CSS3 for responsive layout, cards, grid, dialogs and visual states
- Vanilla JavaScript for DOM rendering, event handling, validation, search/filter logic and localStorage

## Features
- Create Lost or Found listings
- Search by item name, location, category or description
- Filter by listing type, category and active/resolved status
- Prevent a duplicate active listing with the same name, location and type
- Contact the reporter using the user's email application (`mailto:`)
- Mark a listing resolved after safe handover
- Dashboard statistics update automatically
- Browser localStorage persists listings on the same browser/device
- Responsive layout for desktop and mobile

## Run locally
1. Download and extract the project.
2. Open the folder in VS Code.
3. Open `index.html` with the VS Code Live Server extension, or open it directly in a modern browser.
4. Add a listing and refresh the page to verify localStorage persistence.

## Limitations
This is a frontend-only prototype. Data is stored in the current browser and is not shared between users or devices. Contact details in demo listings are fictional. A production version should use a backend API and database, authenticated accounts, verified campus email, privacy controls, moderation and secure claim verification.

## Suggested future improvements
- Connect a Django/FastAPI backend and MySQL/PostgreSQL database.
- Add user authentication and role-based moderation.
- Add image upload and item photo previews.
- Add a claim request workflow with private verification questions.
- Add admin review and audit history.
- Add notification support.

## Portfolio note
Run and test the application, customize the sample listings and design, and be prepared to explain the JavaScript logic and frontend-only storage limitation. Do not describe this prototype as a multi-user production system.
