import "../css/app.css";

import { createLayout } from "../layout/layout.js";
import { loadPage } from "./rout.js";

// Render Layout
document.querySelector("#app").innerHTML = createLayout("");

// Default Page
loadPage("demo");

// =========================================
// Live Clock
// =========================================

function updateClock() {

    const clock = document.getElementById("liveClock");

    if (!clock) return;

    const now = new Date();

    clock.textContent = now.toLocaleTimeString([], {

        hour: "2-digit",

        minute: "2-digit"

    });

}

updateClock();

setInterval(updateClock, 1000);

// =========================================
// Navigation
// =========================================

document.querySelectorAll(".menu-item").forEach(item => {

    item.addEventListener("click", e => {

        e.preventDefault();

        loadPage(item.dataset.page);

    });

});