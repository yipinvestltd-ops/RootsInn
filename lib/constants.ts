export const WHATSAPP_NUMBER = "250780967647";
export const WHATSAPP_MESSAGE = "Hello Roots Inn, I would like to book a room.";
export const WHATSAPP_URL = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(WHATSAPP_MESSAGE)}`;

export const PHONE = "+250 780 967 647";
export const EMAIL = "rootsinnkigali@gmail.com";
export const ADDRESS = "KG 20 Ave, Kigali, Rwanda";

export const GOOGLE_MAPS_EMBED = "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3987.424!2d30.1302!3d-1.9441!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x19dca71581b6df8f%3A0xcc8a847345942541!2sRoots%20Inn!5e0!3m2!1sen!2srw!4v1700000000000!5m2!1sen!2srw";
export const GOOGLE_MAPS_DIRECTIONS = "https://google.com/maps/dir//Roots+Inn,+KG+20+Ave,+Kigali/@-1.9491289,30.1242848,15z/data=!3m1!4b1!4m8!4m7!1m0!1m5!1m1!1s0x19dca71581b6df8f:0xcc8a847345942541!2m2!1d30.1324139!2d-1.9440984?entry=ttu&g_ep=EgoyMDI2MDUyNy4wIKXMDSoASAFQAw%3D%3D";

export function buildWhatsAppUrl(message?: string) {
  const msg = message || WHATSAPP_MESSAGE;
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`;
}
