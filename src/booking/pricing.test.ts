import { test, expect } from "vitest";
import { calculateTotalPrice } from "./pricing";

test("should calculate the total price for three nights  ", () => {
  // Arrange
  const nights = 3;
  const pricePerNight = 100;

  // Act
  const result = calculateTotalPrice(pricePerNight, nights);

  // Assert
  expect(result).toBe(300);
});

test("should calculate a decimal price ", () => {
  // Arrange
  const nights = 2;
  const pricePerNight = 99.9;

  // Act
  const result = calculateTotalPrice(pricePerNight, nights);

  // Assert
  expect(result).toBe(199.8);
});

test("should calculate the total price for one nights ", () => {
  // Arrange
  const nights = 1;
  const pricePerNight = 100;

  // Act
  const result = calculateTotalPrice(pricePerNight, nights);

  // Assert
  expect(result).toBe(100);
});

test("should calculate the total price for floating point precision with toBe ", () => {
  expect(calculateTotalPrice(0.1, 3)).toBe(0.3);
});

test("should calculate the total price for floating point precision with toBeCloseTo ", () => {
  expect(calculateTotalPrice(0.1, 3)).toBeCloseTo(0.3);
});
