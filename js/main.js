// Entry point: connects the modules.
import { ownerName } from "./config.js";
import { $ } from "./utils.js";
import { setupDialog } from "./dialog.js";
import { setupFilters } from "./filters.js";
import { showCards, refreshCards } from "./render.js";
import { loadBooked } from "./booking.js";
import { renderShops } from "./shops.js";
import { setupTheme } from "./theme.js";
import { setupHelp } from "./help.js";

// Owner name in the title; a long name shrinks to fit
const nameBox = $(".name");
nameBox.textContent = ownerName;
nameBox.style.setProperty("--letters", ownerName.length);
document.title = `Вишлист ${ownerName}`;

setupFilters(showCards);
setupDialog($("#popup"), { onClose: refreshCards });
setupHelp();
setupTheme();
renderShops();
showCards();
loadBooked(); // and find out right away what is already booked
