# Project Tracker Mobile App

A small React Native application built with Expo that allows users to view and update the status of projects.

This project focuses on correctness, predictability, and maintainable architecture rather than visual design.

---

##  Features

### Project List
- Displays project name, client, and current status
- Pull to refresh
- Handles long names safely
- Loading, error and empty states

### Filters & Search
- Filter by status (`active`, `on_hold`, `completed`)
- Search by project name or client
- Filters work together
- Original dataset remains unchanged

### Project Detail
- Navigate from list to detail
- View complete project information
- Update project status
- Changes reflect immediately across screens

---

##  Architecture Decisions

### Routing
Uses **Expo Router** with file-based navigation.

app/
_layout.tsx
index.tsx -> Project list
project/[id].tsx -> Project detail
This removes the need for manual navigator setup and keeps routing predictable.

---

### State Management
A **React Context Provider** is used as the single source of truth.

Why:
- Both list and detail screens must stay in sync.
- Updating in one place should update everywhere.
- Avoids prop drilling.

---

### Data Layer
The app currently uses a **mock API** (local JSON data) to simulate asynchronous fetching.

The structure allows easy replacement with real HTTP calls.

---

### Separation of Responsibility

src/
components/ -> reusable UI pieces
context/ -> global state
mock/ -> fake backend
types/ -> models
Screens focus only on composition and behavior.

---

### Type Safety
Strict TypeScript mode is enabled.

This prevents:
- invalid navigation
- undefined states
- unsafe mutations

---

##  Running the App

### Prerequisites
- Node.js
- Expo Go app on your phone (Android/iOS)
- Same WiFi network

---

### Install
```bash
npm install

## to tun 

use : npm start

Edge Cases Covered

Initial loading

Pull-to-refresh loading

Empty API response

No results after search/filter

Invalid project id

API failure simulation

No crashes or frozen UI


Updating Status

Status updates are optimistic and immediately reflected in the UI via shared context state.

 Trade-offs & Simplifications

To keep the assignment focused:

No persistence after reload

No authentication

Minimal styling

Mock backend instead of real server

The structure supports adding these easily.

🛠 Possible Improvements

If extended further, I would add:

API client with caching (React Query)

Toast/snackbar feedback

Offline persistence

Unit tests

Better accessibility support

---

##  AI Usage Disclosure

I have used chatgpt as a AI tool during development to speed up setup, validate architectural choices, and help resolve TypeScript and routing issues.


### Where AI helped
- Initial project structure and folder organization
- Converting navigation from React Navigation to Expo Router
- Creating typed models and improving strict TypeScript usage
- Designing the global state approach using React Context
- Suggesting patterns for loading, error, and empty states

### What I modified or rejected
- Simplified navigation by removing unnecessary tab layouts from the default Expo template
- Adjusted examples to fit assignment constraints (no heavy UI libraries)
- Refactored suggested code to ensure shared state between screens
- Tightened types and removed any `any` usage

### What I fully understand
- How routing works via the file system
- How parameters are passed and read in detail screens
- Why global state is required for cross-screen updates
- How filtering and searching derive from the original dataset
- How loading/error states drive conditional rendering

### What I would review further with more time
- Advanced caching strategies
- Persisting updates to a real backend
- Performance optimizations for large lists
