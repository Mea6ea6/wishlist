// Everything you are likely to change when making your own wishlist lives here and in data/items.js.

// Owner name in the genitive case: «Вишлист (кого?) Игоря».
export const ownerName = "Игоря";

// Address of the booking API (the `api` folder deployed to Vercel).
// Leave it empty to hide the booking buttons.
export const apiUrl = "https://wishlist-ten-lilac.vercel.app/api/book";

// Birthday for the countdown in the help window (month 1-12, day, UTC offset and the matching time zone name).
export const birthday = { month: 1, day: 8, offset: "+04:00", timeZone: "Asia/Yerevan" };

// Shops shown at the bottom. These are not product links, only places where such things are usually sold.
export const shops = {
  wb:         { name: "Wildberries", about: "Маркетплейс", url: "https://www.wildberries.am" },
  ozon:       { name: "Ozon", about: "Маркетплейс", url: "https://ozon.am" },
  hobbyGames: { name: "Hobby Games", about: "Настолки и Funko Pop", url: "https://hobbygames.am/nastolnie" },
  hobbyAm:    { name: "Hobby.am", about: "Настолки и Funko Pop", url: "https://hobby.am/en/" },
  reyma:      { name: "Reyma", about: "Официально LEGO", url: "http://www.reyma.am" },
  begemotik:  { name: "Бегемотик", about: "Магазины игрушек", url: "https://begemotik.am" },
};

// Line icons for the shops (drawn with the text colour)
export const shopIcons = {
  wb: '<path d="M5 8h14l-1 13H6zM9 11V7a3 3 0 0 1 6 0v4"/>',
  ozon: '<path d="m12 3 9 4.500v9L12 21l-9-4.500v-9zM3 7.500l9 4.500 9-4.500M12 12v9"/>',
  hobbyGames: '<circle cx="12" cy="6" r="3"/><path d="M9 10h6l5 4-2 2-3-1 3 6h-4l-2-3-2 3H6l3-6-3 1-2-2z"/>',
  hobbyAm: '<rect x="4" y="4" width="16" height="16" rx="4"/><path d="M8.500 8.500h.01M12 12h.01M15.500 15.500h.01"/>',
  reyma: '<rect x="3" y="9" width="18" height="11" rx="2"/><path d="M6 9V5h4v4M14 9V5h4v4"/>',
  begemotik: '<ellipse cx="12" cy="14" rx="8" ry="6"/><circle cx="7" cy="7" r="2"/><circle cx="17" cy="7" r="2"/><path d="M9 14h.01M15 14h.01M9 17.500h6"/>',
};
