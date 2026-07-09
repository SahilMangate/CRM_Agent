import { proactiveSignals } from "../components/operations/proactiveSignals.js";
import { proactiveEvents } from "../components/operations/proactiveEvents.js";
import { translationAnalytics } from "../components/operations/translationAnalytics.js";
import { ticketTranslation } from "../components/operations/ticketTranslation.js";

export function operationsPage(){

    return `

        ${proactiveSignals()}

        ${proactiveEvents()}

        ${translationAnalytics()}
        ${ticketTranslation()}

    `;

}