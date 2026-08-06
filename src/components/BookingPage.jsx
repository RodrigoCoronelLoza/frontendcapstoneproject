import React, { useState, useReducer, useEffect } from "react";
import BookingForm from "./BookingForm";
import "./BookingPage.css"

/* global fetchAPI */

function BookingPage({submitForm}) {
  // const initialTimes = ["17:00", "18:00", "19:00", "20:00", "21:00", "22:00"];
  function updateTimes(state, action) {
    switch (action.type) {
      case "UPDATE_TIMES": {
        const selectedDate = new Date(action.date);
        return fetchAPI(selectedDate);
      }
      default:
        return state;
    }
  }

  function InitializeTimes() {
    // const [initialTimes, setInitialTimes] = useState(null);
    // useEffect(() => {
    //   console.log(usDate);
    //   async function fetchData() {
    //     try {
    //       const resp = await fetchAPI(usDate);
    //       setInitialTimes(resp);
    //       console.log(resp);
    //     } catch (error) {
    //       console.error("API Error:", error);
    //     }
    //   }

    //   if (usDate) {
    //     fetchData();
    //   }
    // }, [usDate]);

    // return initialTimes;

    // console.log(usDate);
    // useEffect(() => {
    // resp = fetchAPI(usDate);
    // }, []);
    const today = new Date();
    return fetchAPI(today);
  }

  const [availableTimes, dispatch] = useReducer(
    updateTimes,
    undefined,
    InitializeTimes,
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
