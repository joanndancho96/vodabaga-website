/**
 * Central place for outbound links.
 *
 * The website itself does not process bookings — every "Book", "Reserve",
 * "View Rooms" and "View Dining" action is designed to point at the Voda
 * Guest Concierge (Crocadilo). Swap this single value when the Hub URL is ready.
 */
export const GUEST_HUB_URL = "#reserve";
export const MENU_URL = "#reserve";
export const CONCIERGE_URL = "#reserve";

/** WhatsApp — general enquiries, airport transfers and scooter rentals. */
const WHATSAPP_NUMBER = "918000000000";
const wa = (message: string) =>
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

export const WHATSAPP_ENQUIRY_URL = wa(
  "Hello Voda Baga, I'd like to know more about staying with you.",
);
export const WHATSAPP_TRANSFER_URL = wa(
  "Hello Voda Baga, I'd like to arrange an airport transfer.",
);
export const WHATSAPP_SCOOTER_URL = wa(
  "Hello Voda Baga, I'd like to arrange a scooter rental.",
);

/** Google Maps — Baga Beach Road location. */
export const MAPS_URL =
  "https://www.google.com/maps/search/?api=1&query=Baga+Beach+Road+Baga+Goa+India";
