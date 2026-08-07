import React, { useState } from "react";
import "./BookingForm.css";

function BookingForm({ availableTimes, dispatch, submitForm }) {
  const [formData, setFormData] = useState({
    resdate: "",
    restime: "",
    number: "",
    occasion: "",
  });

  const today = new Date().toISOString().split("T")[0]; // "YYYY-MM-DD" for min attr

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((prevData) => ({ ...prevData, [name]: value }));
    if (name === "resdate") {
      dispatch({ type: "UPDATE_TIMES", date: value });
    }
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    try {
      submitForm(formData);
    } catch (error) {
      console.error("Reservation submission failed:", error);
    }
  };

  const isFormValid =
    formData.resdate !== "" &&
    formData.restime !== "" &&
    formData.number !== "" &&
    Number(formData.number) >= 1 &&
    Number(formData.number) <= 10 &&
    formData.occasion !== "";

  return (
    <div className="bookingContainer">
      <div className="textImage">
        <h1>Make your reservation</h1>
        <div className="imageContainer">
          <img
            className="imageReservation"
            src="icons_assets/restaurant.jpg"
            alt="Little lemon restaurant dining area"
          />
        </div>
      </div>
      <div className="formContainer">
        <form
          className="bookingForm"
          onSubmit={handleSubmit}
          style={{ display: "grid", gap: "1em" }}
          aria-label="Reservation form"
        >
          <label htmlFor="res-date">Choose date</label>
          <input
            type="date"
            id="res-date"
            name="resdate"
            value={formData.resdate}
            onChange={handleChange}
            min={today}
            required
          />

          <label htmlFor="res-time">Choose time</label>
          <select
            id="res-time"
            name="restime"
            value={formData.restime}
            onChange={handleChange}
            required
          >
            <option value="">-- Select a time --</option>
            {(availableTimes || []).length === 0 ? (
              <option value="">No times available for this date</option>
            ) : (
              availableTimes.map((time) => (
                <option key={time} value={time}>
                  {time}
                </option>
              ))
            )}
          </select>

          <label htmlFor="guests">Number of guests</label>
          <input
            type="number"
            name="number"
            value={formData.number}
            onChange={handleChange}
            placeholder="1"
            min="1"
            max="10"
            id="guests"
            required
          />

          <label htmlFor="occasion">Occasion</label>
          <select
            id="occasion"
            name="occasion"
            value={formData.occasion}
            onChange={handleChange}
            required
          >
            <option value="">-- Select an occasion --</option>
            <option value="Birthday">Birthday</option>
            <option value="Anniversary">Anniversary</option>
          </select>

          <div aria-live="polite" className="visually-hidden">
            {!isFormValid && "Please complete all required fields to continue."}
          </div>

          <input
            className="buttonSubmit"
            type="submit"
            value="Make Your reservation"
            disabled={!isFormValid}
            aria-disabled={!isFormValid}
          />
        </form>
      </div>
    </div>
  );
}

export default BookingForm;
