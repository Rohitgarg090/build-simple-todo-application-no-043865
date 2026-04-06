```json
{
  "summary": "A minimal personal mobile todo app built with Expo (React Native) on the frontend and Django REST Framework on the backend, using Supabase-hosted PostgreSQL as the database. Designed for single-user personal use with straightforward CRUD operations — no over-engineering, no unnecessary features. Token-based authentication provides secure access with a one-time login flow persisted via Expo SecureStore.",
  "mvpFeatures": [
    "Feature: Token Authentication — One-time login with username/password, token stored in SecureStore, persists across app sessions",
    "Feature: List Todos — Fetch and display all todo items from the API in a clean scrollable list",
    "Feature: Create Todo — Add a new todo item via an inline text input with a submit action",
    "Feature: Toggle Todo Completion — Mark a todo as done or undone with a single tap, synced via PATCH to the API",
    "Feature: Delete Todo — Remove a todo item permanently via swipe or delete button, confirmed by DELETE API call",
    "Feature: Persistent Session — Token persisted in Expo SecureStore so user never has to log in again on the same device",
    "Feature: Loading & Error States — Basic feedback for network requests: loading indicators and error messages on failure"
  ],
  "pages": [
    "/login: One-time login screen — collects username/password, calls POST /api/auth/login/, stores token, redirects to todo list",
    "/: Root todo list screen — displays all todos, supports add, toggle complete, and delete actions inline"
  ],
  "screens": [
    "LoginScreen: Full-screen login form with username/password fields and a login button; shown only on first launch or if token is missing",
    "TodoListScreen: Primary app screen showing scrollable list of todos, an add-todo input bar at the bottom, and per-item toggle/delete controls",
    "TodoItem (Component): Individual todo row displaying title, completion checkbox/toggle, and delete affordance",
    "AddTodoInput (Component): Sticky bottom input field with text entry and submit button for creating new todos",
    "LoadingScreen: Minimal splash/loading indicator shown during token check on app launch before routing is resolved"
  ],
  "userStories": [
    "As a personal user, I want to log in once with my credentials so that my todos are protected and I don't have to log in again",
    "As a personal user, I want to see all my todos in a list when I open the app so that I know what I need to do",
    "As a personal user, I want to add a new todo by typing and submitting so that I can capture tasks quickly",
    "As a personal user, I want to tap a todo to mark it as complete so that I can track what I've finished",
    "As a personal user, I want to mark a completed todo as incomplete so that I can reopen tasks if needed",
    "As a personal user, I want to delete a todo so that I can remove tasks I no longer need",
    "As a personal user, I want the app to remember my login token so that I don't have to re-authenticate every time I open the app",
    "As a personal user, I want to see a loading indicator during API calls so that I know the app is working",
    "As a personal user, I want to see an error message if an API call fails so that I understand something went wrong"
  ],
  "outOfScope": [
    "Multi-user support — no user accounts beyond the single personal superuser",
    "Real-time sync — no WebSockets or live updates",
    "Push notifications — no reminders or alerts",
    "Due dates or deadlines on todos",
    "Categories, tags, labels, or priorities",
    "Search or filter functionality",
    "Sorting or reordering of todos",
    "Offline mode or local caching beyond what React Native provides",
    "Edit todo title after creation",
    "App Store or Play Store submission — Expo Go or personal build only",
    "Logout functionality — token persists indefinitely on personal device",
    "Dark mode or theme customization",
    "Animations or advanced gestures beyond basic swipe-to-delete"
  ],
  "featuresMarkdown": "# Features — Simple Todo App (MVP)\n\n## Overview\n\nA minimal personal todo mobile application. Single user, single device, straightforward CRUD. No unnecessary complexity.\n\n---\n\n## MVP Feature Set\n\n### 1. Token Authentication\n\n- One-time login screen with username and password fields\n- Calls `POST /api/auth/login/` on submit\n- Received token stored securely in **Expo SecureStore**\n- On every app launch, token is checked from SecureStore\n  - If token exists → route directly to Todo List screen\n  - If no token → route to Login screen\n- No logout required — personal device, token persists indefinitely\n\n**Acceptance Criteria:**\n- [ ] User can enter credentials and log in\n- [ ] Token is stored in SecureStore after successful login\n- [ ] App routes to todo list automatically on relaunch if token exists\n- [ ] Invalid credentials show an error message\n\n---\n\n### 2. List Todos\n\n- On app load (after auth), fetch all todos via `GET /api/todos/`\n- Display todos in a scrollable list, ordered by `created_at` descending\n- Each todo item shows: title text, completion status indicator (checkbox or strikethrough)\n- Empty state message shown when no todos exist\n\n**Acceptance Criteria:**\n- [ ] Todos are fetched and displayed on screen load\n- [ ] Empty state is shown when list is empty\n- [ ] Completed todos are visually distinct from incomplete todos\n\n---\n\n### 3. Create Todo\n\n- Sticky input bar at the bottom of the Todo List screen\n- User types a title and submits (button tap or keyboard return)\n- Calls `POST /api/todos/` with `{ \"title\": \"...\" }`\n- New todo appears in the list immediately after successful response\n- Input field clears after submission\n\n**Acceptance Criteria:**\n- [ ] User can type a todo title and submit\n- [ ] New todo appears in list after creation\n- [ ] Input clears after successful submit\n- [ ] Empty input cannot be submitted\n\n---\n\n### 4. Toggle Todo Completion\n\n- Tapping the checkbox/toggle on a todo item flips its `is_done` status\n- Calls `PATCH /api/todos/{id}/` with `{ \"is_done\": true/false }`\n- UI updates immediately (optimistic or post-response)\n- Completed todos display with visual differentiation (strikethrough text or muted style)\n\n**Acceptance Criteria:**\n- [ ] Tapping a todo toggles its completion state\n- [ ] UI reflects the updated state after API response\n- [ ] Toggle works in both directions (complete → incomplete, incomplete → complete)\n\n---\n\n### 5. Delete Todo\n\n- Delete affordance available per todo item (button or swipe gesture)\n- Calls `DELETE /api/todos/{id}/` on confirmation\n- Todo is removed from the list after successful deletion\n- No complex confirmation dialog required — simple tap-to-delete is acceptable for personal use\n\n**Acceptance Criteria:**\n- [ ] User can delete any todo item\n- [ ] Deleted todo is removed from the list\n- [ ] API returns 204 and UI removes the item\n\n---\n\n### 6. Persistent Session\n\n- Token written to Expo SecureStore on first login\n- Token read from SecureStore on every app launch\n- All API requests include `Authorization: Token <token>` header via Axios interceptor\n- No session expiry logic needed for personal use\n\n**Acceptance Criteria:**\n- [ ] Token persists across app restarts\n- [ ] All API calls automatically include the auth header\n- [ ] User is not prompted to log in again once token is stored\n\n---\n\n### 7. Loading & Error States\n\n- Loading indicator shown during initial todo fetch\n- Loading indicator shown during create, toggle, and delete API calls\n- Error message displayed (inline or toast) when any API call fails\n- Network errors handled gracefully without crashing the app\n\n**Acceptance Criteria:**\n- [ ] Loading state is visible during API calls\n- [ ] Error messages surface to the user on failure\n- [ ] App does not crash on network error\n\n---\n\n## Out of Scope (V1)\n\n| Feature | Reason |\n|---|---|\n| Multi-user support | Personal use only |\n| Real-time sync | Not needed, single device |\n| Push notifications | Out of scope for V1 |\n| Due dates / reminders | Not required |\n| Categories / tags / priorities | Not required |\n| Search & filter | Not required |\n| Edit todo title | Not required for MVP |\n| Offline mode | Not required |\n| Logout | Personal device, not needed |\n| App Store submission | Expo Go / personal build only |\n",
  "storiesMarkdown": "# User Stories — Simple Todo App (MVP)\n\n## Persona\n\n**Personal User** — A single individual using this app on their own mobile device for personal task management.\n\n---\n\n## Authentication\n\n### US-001: First-Time Login\n> As a personal user, I want to log in once with my credentials so that my todos are protected and I don't have to re-authenticate every time.\n\n**Acceptance Criteria:**\n- Given I open the app for the first time (no token stored)\n- When I enter valid username and password and tap Login\n- Then I receive a token, it is stored in SecureStore, and I am navigated to the Todo List screen\n\n---\n\n### US-002: Automatic Login on Relaunch\n> As a personal user, I want the app to remember my session so that I go straight to my todos when I reopen the app.\n\n**Acceptance Criteria:**\n- Given I have previously logged in and a token is stored in SecureStore\n- When I relaunch the app\n- Then I am taken directly to the Todo List screen without seeing the Login screen\