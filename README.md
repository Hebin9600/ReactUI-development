# React UI Development Challenge - Password Reset/Forgot Password

This project implements the complete Password Reset / Forgot Password UX flow using React, Redux, React Router, Bootstrap, reusable components, form validation, and mocked API responses.

## Tech Stack

- React (Vite)
- Redux Toolkit + React Redux
- React Router
- Bootstrap 5
- Axios (included) + Promise-based mocked API calls

## Implemented Flow

### A. Login Screen

- Route: `/login`
- UI-only login form
- `Forgot Password?` navigates to Forgot Password flow

### B. Reset Method Selection

- Route: `/reset-method`
- Choose:
  - Reset via Email
  - Reset via Mobile

### C. Reset by Email

- C1 Enter Email: `/email`
  - Email format validation
- C2 OTP: `/otp`
  - OTP validation (6 digits)
  - Mock API validation (success/error)
- C3 Success: `/success`
  - Continue to reset password
- C3-A Error: `/error`
  - Return to reset method (`/reset-method`)

### D. Reset by Mobile

- D1 Enter Mobile: `/mobile`
  - Mobile validation (10 digits)
- D2 Mobile Authorization: `/mobile-auth`
  - Loader screen
  - 2-minute wait (120000 ms)
  - Random success/failure mock decision
- D3 Success: `/success`
  - Continue to reset password
- D3-A Failure: `/error`
  - Return to reset method (`/reset-method`)

### E. Password Reset

- E1 Enter New Password: `/reset-password`
  - New password validation (min 8 chars)
  - Confirm password match validation
  - Mock API submit (success/error)
- E2 Success: `/success`
  - `Back to Login` returns to `/login`
- E2-A Failure: `/error`
  - `Try Again` returns to `/reset-method`

## Redux State Management

Stored in `src/redux/authSlice.js`:

- `email`
- `mobile`
- `otpStatus`
- `authStatus`
- `resetStatus`
- `otpVerified`

Store setup: `src/redux/store.js`

## Reusable Components

Located in `src/components/`:

- `InputField.jsx`
- `Button.jsx`
- `CardWrapper.jsx`
- `OTPInput.jsx`

## Routes

Configured in `src/App.jsx`:

- `/login`
- `/forgot`
- `/reset-method`
- `/email`
- `/otp`
- `/mobile`
- `/mobile-auth`
- `/reset-password`
- `/success`
- `/error`

## Responsiveness

Bootstrap layout + custom CSS in `src/styles.css` supports:

- Mobile: 320px to 480px (mandatory)
- Desktop: 1200px to 1600px (mandatory)
- Tablet is naturally supported via Bootstrap breakpoints (optional)

## Setup and Run Locally

### 1) Prerequisites

- Node.js 18+ recommended
- npm 9+ recommended

### 2) Install Dependencies

```bash
npm install
```

### 3) Start Development Server

```bash
npm run dev
```

Open the local URL shown in terminal (typically `http://localhost:5173`).

### 4) Build for Production

```bash
npm run build
```

### 5) Preview Production Build

```bash
npm run preview
```

## Project Structure

```text
src/
  components/
    InputField.jsx
    Button.jsx
    CardWrapper.jsx
    OTPInput.jsx
  pages/
    Login.jsx
    ForgotPassword.jsx
    ResetMethod.jsx
    EmailEntry.jsx
    Otp.jsx
    MobileEntry.jsx
    MobileAuth.jsx
    ResetPassword.jsx
    Success.jsx
    Error.jsx
  redux/
    store.js
    authSlice.js
  api.js
  App.jsx
  main.jsx
  styles.css
```

## Notes

- Login logic is intentionally UI-only as required.
- API behavior is mocked with Promise-based random success/failure to demonstrate response handling and route transitions.
- Axios is included as required and can be used for real backend integration later.
