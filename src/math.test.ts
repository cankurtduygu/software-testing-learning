import { test, expect } from "vitest";
import { add } from "./math";

test('should add two positive numbers', () => { 
     // Arrange
  const a = 2;
  const b = 3;

  // Act
  const result = add(a, b);

  // Assert
  expect(result).toBe(5);
 });

 test('should add two negative numbers', () => { 
     // Arrange
  const a = -2;
  const b = -3;

  // Act
  const result = add(a, b);

  // Assert
  expect(result).toBe(-5);
 });