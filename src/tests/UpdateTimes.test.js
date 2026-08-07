import { initializeTimes, updateTimes } from "../components/BookingPage";

// Mock the global fetchAPI function used inside BookingPage.js
beforeEach(() => {
  global.fetchAPI = jest.fn(() => ["17:00", "18:00", "19:00"]);
});

describe("initializeTimes", () => {
  test("returns the array provided by fetchAPI", () => {
    const result = initializeTimes();
    expect(result).toEqual(["17:00", "18:00", "19:00"]);
  });
});

describe("updateTimes", () => {
  test("returns the same value provided by fetchAPI, given a state and an UPDATE_TIMES action", () => {
    const state = ["17:00", "18:00", "19:00"];
    const action = { type: "UPDATE_TIMES", date: new Date().toISOString() };
    const result = updateTimes(state, action);
    expect(result).toEqual(["17:00", "18:00", "19:00"]);
  });

  test("returns the current state when given an unknown action type", () => {
    const state = ["17:00", "18:00"];
    const action = { type: "SOME_OTHER_ACTION" };
    const result = updateTimes(state, action);
    expect(result).toEqual(state);
  });
});
