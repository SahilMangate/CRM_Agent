import { demoPage } from "../pages/demo.js";
import { analyticsPage } from "../pages/analytics.js";
import { customerExplorerPage } from "../pages/customerExplorer.js";
import { reviewsPage } from "../pages/reviews.js";

import { initializeDemo } from "./demoController.js";
import { initializeAnalytics } from "../controllers/analyticsController.js";
import { initializeCustomer } from "../controllers/customerController.js";
import { initializeReviews } from "../controllers/reviewController.js";
import { operationsPage } from "../pages/operations.js";
import { initializeOperations } from "../controllers/operationsController.js";
export function loadPage(page) {

    const content = document.querySelector(".content");

    switch (page) {

        case "demo":

            content.innerHTML = demoPage();

            initializeDemo();

            break;

        case "analytics":

            content.innerHTML = analyticsPage();

            initializeAnalytics();

            break;

        case "customers":

            content.innerHTML = customerExplorerPage();

            initializeCustomer();

            break;

        case "reviews":

            content.innerHTML = reviewsPage();

            initializeReviews();

            break;

      case "operations":

    content.innerHTML = operationsPage();

    initializeOperations();

    break;

        default:

            content.innerHTML = demoPage();

            initializeDemo();

    }

    updateNavigation(page);

    updateNavbar(page);

}

function updateNavigation(page) {

    document

        .querySelectorAll(".menu-item")

        .forEach(item => {

            item.classList.remove("active");

            if(item.dataset.page === page){

                item.classList.add("active");

            }

        });

}

function updateNavbar(page) {

    const title = document.querySelector(".page-title");

    const breadcrumb = document.querySelector(".breadcrumb");

    switch(page){

        case "demo":

            title.textContent = "Live Demo";

            breadcrumb.textContent = "Platform / Live Demo";

            break;

        case "analytics":

            title.textContent = "Analytics Dashboard";

            breadcrumb.textContent = "Platform / Analytics";

            break;

        case "customers":

            title.textContent = "Customer Explorer";

            breadcrumb.textContent = "Platform / Customers";

            break;

        case "reviews":

            title.textContent = "Review Queue";

            breadcrumb.textContent = "Platform / Reviews";

            break;

        case "operations":

            title.textContent = "Operations Center";

            breadcrumb.textContent = "Platform / Operations";

            break;

    }

}