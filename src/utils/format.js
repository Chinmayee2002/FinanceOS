// Formats a numeric crore value the way the mockup does: "₹42 Cr" / "−₹60 Cr".
export function formatCr(value) {
  const rounded = Math.round(value);
  return (rounded < 0 ? `−₹${Math.abs(rounded)}` : `₹${rounded}`) + ' Cr';
}
