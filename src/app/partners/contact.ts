export const PARTNER_SALES_EMAIL = 'sales@nichemash.com';

const PARTNER_MAIL_SUBJECT = 'NICHEmash Partner Program enquiry';

const PARTNER_MAIL_BODY = [
  'Company:',
  'Country:',
  'Your name and role:',
  'Website:',
  'Niches or cities you have in mind:',
  '',
].join('\n');

export const PARTNER_MAILTO = `mailto:${PARTNER_SALES_EMAIL}?subject=${encodeURIComponent(
  PARTNER_MAIL_SUBJECT,
)}&body=${encodeURIComponent(PARTNER_MAIL_BODY)}`;
