# Notification System Design (Refactored)

## Architecture Overview
The system is designed for high performance and minimal footprint using **Next.js 15+ (App Router)** and **TypeScript**. It prioritizes a clean separation between the API layer, state management, and the UI.

## Folder Structure
- `logging middleware/`: Compact TypeScript utility for protected log delivery.
- `notification_app_fe/`:
  - `app/`: Routing and global layouts.
  - `components/`: Core UI components. `NotificationsView` is unified to handle both regular and priority modes.
  - `services/`: API client and auth logic (`useAuth` hook).
  - `utils/`: Reusable helpers like local storage management (`useViewed` hook).
  - `theme/`: Material UI design system tokens.
  - `types/`: Shared TypeScript interfaces.

## Dynamic API Flow
1. **POST /register**: Triggered on first-time setup to obtain client credentials.
2. **POST /auth**: Automatically authenticates with client credentials to receive a JWT access token.
3. **GET /notifications**: Fetches protected notification data using the Bearer token.
4. **POST /logs**: Sends informative logs to the evaluation service during key lifecycle events.

## Notification Management
- **Unified Viewing**: `NotificationsView` manages fetching, filtering (by type), and pagination for the general feed.
- **Priority Algorithm**: Priority ranking is derived dynamically on the frontend:
  - Logic: `Placement` > `Result` > `Event`.
  - Tie-breaker: Chronological order (latest first).
- **State Persistence**: Notification read status and auth tokens are persisted in `localStorage` for a seamless session-aware experience.

## UI/UX Strategy
- **Material UI**: Implementation follows Material Design guidelines for a premium look.
- **Responsive Layout**: Fluid grid system ensures compatibility across mobile and desktop.
- **Resilient Logging**: The logging middleware is decoupled from the main UI loop, ensuring that log failures do not affect user interaction.
- **Fallback Recovery**: A dedicated "Manual Credential Entry" mode allows users to recover sessions if registration has already been performed.
