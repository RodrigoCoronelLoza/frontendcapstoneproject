import { initializeTimes } from "../components/BookingPage";

// Mock the global fetchAPI function used inside BookingPage.js
global.fetchAPI = jest.fn((date) => {
  return ["17:00", "18:00", "19:00"];
});

describe("initializeTimes", () => {
  test("returns the array provided by fetchAPI", () => {
    const result = initializeTimes();
    expect(result).toEqual(["17:00", "18:00", "19:00"]);
  });
});
