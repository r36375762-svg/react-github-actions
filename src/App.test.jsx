
import { render, screen, cleanup } from "@testing-library/react";
import { afterEach, expect, test } from "vitest";
import "@testing-library/jest-dom/vitest";
import App from "./App";

afterEach(() => {
  cleanup();
});

test("checks whether React component is working", () => {
  render(<App />);

  const headingElement = screen.getByRole("heading", {
    level: 1,
    name: /code by code/i,
  });

  expect(headingElement).toBeInTheDocument();
});
