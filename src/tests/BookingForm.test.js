import { render, screen } from "@testing-library/react";
import BookingForm from "../components/BookingForm";

test("Renders the BookingForm heading", () => {
  render(
    <BookingForm
      availableTimes={["17:00", "18:00", "19:00"]}
      dispatch={() => {}}
      submitForm={() => {}}
    />,
  );
  const headingElement = screen.getByText("Choose date");
  expect(headingElement).toBeInTheDocument();
});
