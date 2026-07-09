import { dashboardHeader } from "../components/analytics/dashboardHeader.js";
import { systemHealthStrip } from "../components/analytics/systemHealthStrip.js";
import { periodSelector } from "../components/analytics/periodSelector.js";
import { summaryReportCard } from "../components/analytics/summaryReportCard.js";
import { agentMetricsGrid } from "../components/analytics/agentMetricsGrid.js";
import { intentBreakdown } from "../components/analytics/intentBreakdown.js";
import { churnAlertsTable } from "../components/analytics/churnAlertsTable.js";
import { activeWorkflowsList } from "../components/analytics/activeWorkflowsList.js";

export function analyticsPage(){

    return `

    <div class="page-wrapper">

        <section class="analytics-page">

            ${dashboardHeader()}

            <div class="analytics-top">

                ${systemHealthStrip()}

                ${periodSelector()}

            </div>

            ${summaryReportCard()}

            <div class="analytics-middle">

                ${agentMetricsGrid()}

                ${intentBreakdown()}

            </div>

            ${churnAlertsTable()}

            ${activeWorkflowsList()}

        </section>

    </div>

    `;

}