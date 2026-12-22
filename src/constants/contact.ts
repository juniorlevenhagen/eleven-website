/** Dados de contato centralizados — altere aqui e o site inteiro atualiza. */
export const CONTACT = {
  EMAIL: 'contato.elevenweb@gmail.com',
  WHATSAPP_NUMBER: '5531998281550',
  PHONE_DISPLAY: '(31) 99828-1550',
  PHONE_E164: '+55-31-99828-1550',
  CITY: 'Belo Horizonte, MG',
  INSTAGRAM_HANDLE: '@elevenweb.dev',
  INSTAGRAM_URL: 'https://www.instagram.com/elevenweb.dev/',
} as const;

export const whatsappLink = (
  message = 'Olá! Estou no site da Eleven e quero conversar sobre um projeto.'
) => `https://wa.me/${CONTACT.WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
