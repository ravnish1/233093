# Notification App Frontend

This is a production-quality frontend application built for the campus hiring evaluation. It integrates with a real-time notification service and includes dynamic registration, authorization, and logging.

## Tech Stack
- **Framework**: Next.js 15+ (App Router)
- **Language**: TypeScript
- **UI Library**: Material UI (MUI) v6
- **State Management**: Custom Hooks (useAuth, useViewed)

## Getting Started

### Prerequisites
- Node.js 18.x or higher
- npm or yarn

### Installation
1. Navigate to the project directory:
   ```bash
   cd notification_app_fe
   ```
2. Install dependencies:
   ```bash
   npm install
   ```

### Running the App
Start the development server:
```bash
npm run dev
```
The app will be available at [http://localhost:3000](http://localhost:3000).

## Features

### 1. Dynamic Setup Flow
The app guides the user through a multi-step API sequence:
- **Registration**: Collects user details and obtains dynamic `clientID` and `clientSecret`.
- **Authorization**: Automatically uses the new credentials to fetch a Bearer token.
- **Persistence**: Tokens and user details are securely stored in `localStorage` to handle page refreshes.
- **Fallback Path**: Users who are already registered can directly enter their credentials to authenticate.

### 2. Notifications Dashboard
- **All Notifications**: Supports real-time filtering by type (Event, Result, Placement) and server-side pagination.
- **Priority Ranking**: Implements a custom ranking logic on the frontend:
  - `Placement` > `Result` > `Event`
  - Within the same type, newer notifications appear first.
- **Viewed Tracking**: Distinguishes between new and viewed notifications using local persistence.

### 3. Integrated Logging
- Every major action (API calls, ranking, filter changes) is logged using the custom `logging middleware`.
- Logs are sent to the evaluation service's protected endpoint using the dynamic access token.

## Project Structure
- `app/`: Next.js routes and layouts.
- `components/`: UI components (SetupForm, Dashboard, etc.).
- `hooks/`: Business logic and state management.
- `services/`: API integration layer.
- `theme/`: Material UI theme and provider.
- `types/`: Shared TypeScript interfaces.
- `../../logging middleware/`: Shared logging utility.
