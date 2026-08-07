import React, {useReducer} from "react";
import BookingForm from "./BookingForm";
import "./BookingPage.css";

/* global fetchAPI */

export function updateTimes(state, action) {
  switch (action.type) {
    case "UPDATE_TIMES": {
      try {
        const selectedDate = new Date(action.date);
        const times = fetchAPI(selectedDate);
        return times || [];
      } catch (error) {
        console.error("Failed to fetch available times:", error);
        return [];
      }
    }
    default:
      return state;
  }
}

export function initializeTimes() {
  const today = new Date();
  return fetchAPI(today);
}

function BookingPage({ submitForm }) {
  // const initialTimes = ["17:00", "18:00", "19:00", "20:00", "21:00", "22:00"];
  const [availableTimes, dispatch] = useReducer(
    updateTimes,
    undefined,
    initializeTimes,
  );
  return (
    <div className="bookingPageContainer">
      <BookingForm
        availableTimes={availableTimes}
        dispatch={dispatch}
        submitForm={submitForm}
      />
    </div>
  );
}

export default BookingPage;
