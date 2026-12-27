// Booking id of a gift: `category/id`, where id falls back to the name. Changing it would "lose" the booking,
// so when a booked gift is renamed, keep its old name in the optional `id` field of data/items.js.
export const idOf = (item) => `${item.cat}/${item.id ?? item.name}`;
