// Global site flags — change here to affect the whole site
export const SHOP_OPEN = true  // Set to true when ready to accept purchases

// Livro de Reclamações Eletrónico (DL 156/2005, as amended by DL 74/2017).
// Keep false until Ana has registered the business at livroreclamacoes.pt — then set to true.
export const COMPLAINTS_BOOK_ENABLED = false
export const COMPLAINTS_BOOK_URL = 'https://www.livroreclamacoes.pt/Inicio/'

// Canonical domain — always www, used in all absolute URLs
export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ?? 'https://www.anagramaknots.com'
