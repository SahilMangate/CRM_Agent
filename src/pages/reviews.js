import { pendingQueue } from "../components/reviews/pendingQueue.js";
import { workflowInfo } from "../components/reviews/workflowInfo.js";
import { conversationViewer } from "../components/reviews/conversationViewer.js";
import { traceViewer } from "../components/reviews/traceViewer.js";
import { decisionForm } from "../components/reviews/decisionForm.js";

export function reviewsPage(){

    return `

    <div class="page-wrapper">

        <section class="reviews-page">

            <div class="reviews-grid">

                ${pendingQueue()}

                <div class="review-detail">

                    ${workflowInfo()}

                    <div class="review-middle">

                        ${conversationViewer()}

                        ${traceViewer()}

                    </div>

                    ${decisionForm()}

                </div>

            </div>

        </section>

    </div>

    `;

}