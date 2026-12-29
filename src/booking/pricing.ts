export function calculateTotalPrice(pricePerNight: number, nights: number): number {
  if (!Number.isInteger(nights)) {
    throw new Error("Nights must be an integer");
  }
  return pricePerNight * nights;
}
