import { siteConfig } from '../config/siteConfig';

/**
 * Sanitizes a configured WhatsApp number to digits only and builds
 * an official https://wa.me/COUNTRYCODEPHONENUMBER?text=ENCODED_MESSAGE URL.
 */
export function buildWhatsAppUrl(customMessage) {
  const digitsOnly = String(siteConfig.contact.whatsappNumber || '').replace(/\D/g, '');
  const message = customMessage || siteConfig.contact.whatsappPrefilledMessage;
  const encodedMessage = encodeURIComponent(message);

  return `https://wa.me/${digitsOnly}?text=${encodedMessage}`;
}

/**
 * Builds Google Maps Embed and Directions URLs from siteConfig.contact.
 */
export function getGoogleMapsUrls() {
  const {
    isLocationConfigured,
    officeAddress,
    googleMapsQuery,
    googleMapsEmbedUrl,
    googleMapsDirectionsUrl,
  } = siteConfig.contact;

  const destination = isLocationConfigured ? officeAddress : googleMapsQuery;
  const encodedDestination = encodeURIComponent(destination);

  const embedUrl =
    googleMapsEmbedUrl ||
    `https://maps.google.com/maps?q=${encodedDestination}&t=&z=14&ie=UTF8&iwloc=&output=embed`;

  const directionsUrl =
    googleMapsDirectionsUrl ||
    `https://www.google.com/maps/dir/?api=1&destination=${encodedDestination}`;

  return {
    embedUrl,
    directionsUrl,
    isLocationConfigured,
  };
}
