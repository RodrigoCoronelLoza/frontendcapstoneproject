import React, { useState } from "react";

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
    submitForm(formData);
    console.log("Form Submitted Data:", formData);
  };

  const isFormValid =
    formData.resdate !== "" &&
    formData.restime !== "" &&
    formData.number !== "" &&
    Number(formData.number) >= 1 &&
    Number(formData.number) <= 10 &&
    formData.occasion !== "";

  return (
    <form
      onSubmit={handleSubmit}
      style={{ display: "grid", maxWidth: "200px", gap: "20px" }}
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
        {availableTimes.map((time) => (
          <option key={time} value={time}>
            {time}
          </option>
        ))}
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
        <option>Birthday</option>
        <option>Anniversary</option>
      </select>

      <input
        type="submit"
        value="Make Your reservation"
        disabled={!isFormValid}
        aria-disabled={!isFormValid}
      />
    </form>
  );
}

export default BookingForm;
