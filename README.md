# Little Lemon Booking App

A restaurant table reservation app built with React. Users can select a date, time, number of guests, and occasion to book a table at the restaurant.

## Features

- Date and time selection for reservations, with available times fetched dynamically based on the selected date
- Guest count and occasion selection
- Form validation — the submit button stays disabled until all required fields are valid
- Accessible form with proper labels and live validation messaging

## Prerequisites

- [Node.js](https://nodejs.org/) (v16 or higher recommended)
- npm (comes bundled with Node.js)

## Setup

1. Clone the repository:
   ```bash
   git clone https://github.com/RodrigoCoronelLoza/frontendcapstoneproject
   cd littlelemonproj
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm start
   ```

   The app will run at [http://localhost:3000](http://localhost:3000)

## Running Tests

```bash
npm test
```

This runs the test suite in watch mode. To run once and exit (useful for CI):

```bash
CI=true npm test
```

Tests cover:
- `BookingForm` rendering and field behavior
- The `initializeTimes` and `updateTimes` reducer functions in `BookingPage`

## Project Structure

```
src/
├── components/
│   ├── BookingForm.js     # Reservation form UI and validation
│   └── BookingPage.js     # Reducer logic and state management for available times
├── __tests__/
│   ├── BookingForm.test.js
│   └── BookingPage.test.js
```

## Notes on `fetchAPI`

This project relies on a global `fetchAPI` function that is **not imported** — it's injected via a `<script>` tag in `public/index.html`, simulating the restaurant's booking API for demo purposes. If you see a `fetchAPI is not defined` error, make sure that script is present in `index.html` and loaded before the app bundle.

In tests, `fetchAPI` is mocked using Jest (see `BookingPage.test.js` for an example).

## Available Scripts

| Command         | Description                                |
|-----------------|---------------------------------------------|
| `npm start`     | Runs the app in development mode            |
| `npm test`      | Launches the test runner                     |
| `npm run build` | Builds the app for production to the `build` folder |