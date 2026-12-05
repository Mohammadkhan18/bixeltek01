/**
 * Single place where every CTA in the city template opens your booking modal.
 * Replace the body with your real trigger, e.g.:
 *
 *   import { useBookingModal } from "@/context/booking-modal";  // hook version
 *   or
 *   import { bookingStore } from "@/store/booking";  bookingStore.open(source);
 *
 * Default: dispatches a window event you can listen to from the modal provider.
 */
export const BOOKING_EVENT = "bixeltek:open-booking";

export function openBookingModal(source?: string) {
  if (typeof window === "undefined") return;
  window.dispatchEvent(new CustomEvent(BOOKING_EVENT, { detail: { source } }));
}
