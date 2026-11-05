export const PRICE_INQUIRY_LABEL = 'Inquire for Price';
export const QUOTE_LABEL = 'Request a Quote';

/**
 * All prices across Auren Living are bespoke and available upon inquiry.
 * Returns the luxury inquiry label instead of numeric amounts.
 */
export const formatPrice = (_amount?: number): string => {
  return PRICE_INQUIRY_LABEL;
};

