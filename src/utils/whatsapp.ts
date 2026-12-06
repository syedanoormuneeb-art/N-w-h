export const WHATSAPP_NUMBER = '7036056042';
export const WHATSAPP_DISPLAY = '+91 7036056042';

export function buildWhatsAppUrl(message: string): string {
  const encoded = encodeURIComponent(message);
  return `https://wa.me/91${WHATSAPP_NUMBER}?text=${encoded}`;
}

export function getGeneralInquiryWhatsAppUrl(context?: string): string {
  const base = context
    ? `Hello Nōwæh, I would like to request a custom design regarding: ${context}.`
    : 'Hello Nōwæh, I have a design idea and would love to discuss creating it with you.';
  return buildWhatsAppUrl(base);
}

export function generateRequestNumber(): string {
  const now = new Date();
  const year = now.getFullYear();
  const randomDigits = Math.floor(1000 + Math.random() * 9000);
  return `NWH-${year}-${randomDigits}`;
}

export interface OrderSummaryPayload {
  requestNumber: string;
  name: string;
  whatsapp: string;
  email: string;
  designType: string;
  purpose: string;
  eventDate: string;
  deliveryDate: string;
  colorPreferences: string;
  details: string;
  packageChoice: string;
  notes: string;
  referenceImageUrls: string[];
  referenceDescription: string;
  assetFileName?: string;
}

export function getOrderWhatsAppUrl(order: OrderSummaryPayload): string {
  const referenceLinkText =
    order.referenceImageUrls.length > 0
      ? order.referenceImageUrls.join('\n')
      : 'None uploaded';

  const lines = [
    'Hello Nōwæh! I would like to request a custom design.',
    '',
    `Request Number: ${order.requestNumber}`,
    `Name: ${order.name}`,
    `WhatsApp: ${order.whatsapp}`,
    `Email: ${order.email}`,
    `Design Type: ${order.designType}`,
    `Purpose: ${order.purpose || 'Not specified'}`,
    `Reference Image: ${referenceLinkText}`,
    `Reference Description: ${order.referenceDescription || 'Not specified'}`,
    `Preferred Colors: ${order.colorPreferences || 'Not specified'}`,
    `Text to Include: ${order.details}`,
    `Selected Package: ${order.packageChoice}`,
    order.eventDate ? `Event / Project Date: ${order.eventDate}` : '',
    `Preferred Delivery Date: ${order.deliveryDate || 'Flexible'}`,
    order.assetFileName ? `Customer Logo / Photo File: ${order.assetFileName} (will attach in WhatsApp)` : '',
    `Additional Notes: ${order.notes || 'None'}`,
    '',
    'Please review my reference image and design requirements and let me know the next steps.',
  ].filter((line) => line !== undefined);

  // Collapse double empty lines while keeping intentional section breaks
  const formatted = lines.filter((line, idx, arr) => !(line === '' && arr[idx - 1] === ''));
  return buildWhatsAppUrl(formatted.join('\n'));
}
