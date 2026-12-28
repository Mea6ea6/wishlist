// Entry point: connects the modules.
import { ownerName } from "./config.js";
import { $ } from "./core/dom.js";
import { setupDialog } from "./ui/dialog.js";
import { setupFilters } from "./features/filters/filterBar.js";
import { setupCards, showCards, refreshCards } from "./features/cards/cards.js";
import { loadBooked } from "./features/booking/store.js";
import { renderShops } from "./features/shops/shops.js";
import { setupTheme } from "./features/theme/theme.js";
import { setupSort } from "./features/sort/sortBar.js";
import { setupCounter } from "./features/counter/counter.js";
import { setupHelp } from "./features/help/help.js";

// Owner name in the title; a long name shrinks to fit
const nameBox = $(".name");
nameBox.textContent = ownerName;
nameBox.style.setProperty("--letters", ownerName.length);
document.title = `Вишлист ${ownerName}`;

setupCards();
setupFilters(showCards);
setupSort(showCards);
setupCounter();
setupDialog($("#popup"), { onClose: refreshCards });
setupHelp();
setupTheme();
renderShops();
showCards();
loadBooked(); // and find out right away what is already booked
