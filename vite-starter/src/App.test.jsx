import { render, screen, fireEvent } from "@testing-library/react";
import { kebabCaseToTitleCase } from "./helpers";
import App from "./App";

test("button click flow", () => {
  // render App
  render(<App />);
  // find the button
  const buttonElement = screen.getByRole("button", { name: /blue/i });
  // check initial color
  expect(buttonElement).toHaveClass("medium-violet-red");
  // click the button
  fireEvent.click(buttonElement);
  // check the button text
  expect(buttonElement).toHaveTextContent(/red/i);
  // check the button color
  expect(buttonElement).toHaveClass("midnight-blue");
});

test("checkbox flow", () => {
  render(<App />);

  // find elements
  const buttonElement = screen.getByRole("button", { name: /blue/i });
  const checkboxElement = screen.getByRole("checkbox", {
    name: /disable button/i,
  });

  // check initial conditions
  expect(buttonElement).toBeEnabled();
  expect(checkboxElement).not.toBeChecked();

  // click the checkbox
  fireEvent.click(checkboxElement);
  expect(buttonElement).toBeDisabled();
  expect(buttonElement).toHaveClass("gray");

  // click the checkbox again
  fireEvent.click(checkboxElement);
  expect(buttonElement).toBeEnabled();
  expect(buttonElement).toHaveClass("medium-violet-red");
});

describe("kebabCaseToTitleCase", () => {
  test("works for no hyphens", () => {
    expect(kebabCaseToTitleCase("red")).toBe("Red");
  });
  test("works for one hyphen", () => {
    expect(kebabCaseToTitleCase("midnight-blue")).toBe("Midnight Blue");
  });
  test("workds for mutiple hyphens", () => {
    expect(kebabCaseToTitleCase("medium-violet-red")).toBe("Medium Violet Red");
  });
});
