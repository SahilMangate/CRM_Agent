import { customerSearch } from "../components/customer/customerSearch.js";
import { customerProfile } from "../components/customer/customerProfile.js";
import { roiCard } from "../components/customer/roiCard.js";
import { customerTimeline } from "../components/customer/customerTimeline.js";
import { proactiveHistory } from "../components/customer/proactiveHistory.js";
import { suppressions } from "../components/customer/suppressions.js";
import { translationHistory } from "../components/customer/translationHistory.js";
import { translationTool } from "../components/customer/translationTool.js";

export function customerExplorerPage(){

    return `

    <div class="page-wrapper">

        <section class="customer-page">

            ${customerSearch()}

            <div class="customer-grid">

                ${customerProfile()}

                ${roiCard()}

            </div>

            ${customerTimeline()}

            ${proactiveHistory()}

            ${suppressions()}

            ${translationHistory()}
            
            ${translationTool()}

        </section>

    </div>

    `;

}