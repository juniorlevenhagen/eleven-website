/** Dados de contato centralizados — altere aqui e o site inteiro atualiza. */
export const CONTACT = {
  EMAIL: 'contato.elevenweb@gmail.com',
  WHATSAPP_NUMBER: '5531998363024',
  PHONE_DISPLAY: '(31) 99836-3024',
  CITY: 'Belo Horizonte, MG',
} as const;

export const whatsappLink = (
  message = 'Olá! Estou no site da Eleven e quero conversar sobre um projeto.'
) => `https://wa.me/${CONTACT.WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
