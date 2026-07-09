import {
  getSystemStatus,
  getAnalyticsDashboard,
  getChurnAlerts,
  getActiveWorkflows
} from "../js/api.js";

export function initializeAnalytics() {
  loadSystemHealth();

  initializePeriodSelector();
 // loadChurnAlerts();

    loadActiveWorkflows();
}

async function loadSystemHealth() {
  try {
    const data = await getSystemStatus();

    console.log(data);

    renderSystemHealth(data);
  } catch (error) {
    console.error(error);
  }
}
function initializePeriodSelector() {
  const button = document.getElementById("loadDashboardBtn");

  button.addEventListener(
    "click",

    loadDashboard,
  );
}
async function loadDashboard() {
  const activeButton = document.querySelector(".period-buttons .active");

  const days = Number(activeButton.dataset.days);

  try {
    const dashboard = await getAnalyticsDashboard(days);

    console.log(dashboard);

    renderSummaryReport(dashboard.summary_report);

    renderAgentMetrics(dashboard.snapshot.agent_metrics);
    renderIntentBreakdown(dashboard.snapshot.intent_metrics);
  } catch (error) {
    console.error(error);
  }
}

async function loadChurnAlerts() {
  try {
    const alerts = await getChurnAlerts();

    console.log(alerts);

    renderChurnAlerts(alerts);
  } catch (error) {
    console.error(error);
  }
}
async function loadActiveWorkflows(){

    try{

        const data =
            await getActiveWorkflows();

        console.log(data);

        renderActiveWorkflows(data);

    }

    catch(error){

        console.error(error);

    }

}
function renderActiveWorkflows(data){

    const container =
        document.getElementById(
            "activeWorkflowsContainer"
        );

    container.innerHTML = "";

    // Show only latest 10 workflows
    const workflows =
        data.workflows.slice(0,10);

    workflows.forEach(workflow=>{

        container.innerHTML += `

            <div class="workflow-card">

                <div class="workflow-header">

                    <strong>

                        ${workflow.ticket_id}

                    </strong>

                    <span>

                        ${formatDate(workflow.created_at)}

                    </span>

                </div>

                <div class="workflow-body">

                    <div>

                        ${formatAgentName(
                            workflow.agent_type
                        )}

                    </div>

                    <span class="workflow-status">

                        ${workflow.status.replaceAll("_"," ")}

                    </span>

                </div>

            </div>

        `;

    });

}
function formatDate(date){

    return new Date(date)

        .toLocaleString();

}
function renderChurnAlerts(alerts) {
  const container = document.getElementById("churnAlertsContainer");

  container.innerHTML = "";

  if (alerts.length === 0) {
    container.innerHTML = `

            <div class="empty-state">

                No churn alerts.

            </div>

        `;

    return;
  }

  alerts.forEach((alert) => {
    container.innerHTML += `

            <div class="churn-row">

                <div>

                    <strong>

                        Customer #${alert.customer_id}

                    </strong>

                    <p>

                        ${alert.reason}

                    </p>

                </div>

                <div>

                    <span class="severity ${alert.severity.toLowerCase()}">

                        ${alert.severity}

                    </span>

                </div>

            </div>

        `;
  });
}

function renderSystemHealth(data) {
  const container = document.getElementById("systemHealthContainer");

  container.innerHTML = `

        <div class="health-card">

            <h4>Overall</h4>

            <span class="health-badge ${data.status}">

                ${data.status}

            </span>

        </div>

        <div class="health-card">

            <h4>Database</h4>

            <span class="health-badge ${data.database}">

                ${data.database}

            </span>

        </div>

        <div class="health-card">

            <h4>CRM</h4>

            <span class="health-badge ${data.crm}">

                ${data.crm}

            </span>

        </div>

        <div class="health-card">

            <h4>Analytics</h4>

            <span class="health-badge ${data.analytics}">

                ${data.analytics}

            </span>

        </div>

        <div class="health-card">

            <h4>Proactive</h4>

            <span class="health-badge ${data.proactive}">

                ${data.proactive}

            </span>

        </div>

    `;
}
function renderSummaryReport(report) {
  const container = document.getElementById("summaryReportContainer");

  const sections = report.split("\n");

  let html = "";

  let currentSection = "";

  sections.forEach((line) => {
    line = line.trim();

    if (!line) return;

    if (line.includes("Reporting Window")) {
      currentSection = "window";

      return;
    }

    if (line === "PLATFORM OVERVIEW") {
      currentSection = "platform";

      html += `
                <div class="summary-section">

                    <h3>📊 Platform Overview</h3>
            `;

      return;
    }

    if (line === "OPERATIONAL HIGHLIGHTS") {
      html += "</div>";

      currentSection = "operations";

      html += `
                <div class="summary-section">

                    <h3>🤖 Operational Highlights</h3>
            `;

      return;
    }

    if (line === "CUSTOMER HEALTH") {
      html += "</div>";

      currentSection = "health";

      html += `
                <div class="summary-section">

                    <h3>⚠ Customer Health</h3>
            `;

      return;
    }

    if (line === "KNOWLEDGE INTELLIGENCE") {
      html += "</div>";

      currentSection = "";

      return;
    }

    if (
      line.includes("Customer Satisfaction") ||
      line.includes("ROI") ||
      line.includes("Net Savings") ||
      line.includes("Knowledge Gap") ||
      line.includes("Occurrences") ||
      line.includes("Suggested Action") ||
      line.includes("END OF REPORT") ||
      line.includes("EXECUTIVE SUMMARY") ||
      line.includes("====") ||
      line.includes("----")
    ) {
      return;
    }

    if (currentSection === "window") {
      html += `

                <div class="summary-window">

                    📅 ${line}

                </div>

            `;

      currentSection = "";

      return;
    }

    html += `

            <div class="summary-row">

                ${line}

            </div>

        `;
  });

  html += "</div>";

  container.innerHTML = html;
}
function renderAgentMetrics(metrics) {
  const container = document.getElementById("agentMetricsContainer");

  container.innerHTML = "";

  metrics.forEach((agent) => {
    container.innerHTML += `

            <div class="agent-card">

                <h3>

                    ${formatAgentName(agent.agent_name)}

                </h3>

                <div class="metric-row">

                    <span>Tickets</span>

                    <strong>${agent.tickets_handled}</strong>

                </div>

                <div class="metric-row">

                    <span>Resolved</span>

                    <strong>${agent.resolved_count}</strong>

                </div>

                <div class="metric-row">

                    <span>Escalated</span>

                    <strong>${agent.escalated_count}</strong>

                </div>

                <div class="metric-row">

                    <span>Resolution Rate</span>

                    <strong>${agent.resolution_rate}%</strong>

                </div>

                <div class="metric-row">

                    <span>Avg Time</span>

                    <strong>${agent.avg_resolution_time_seconds}s</strong>

                </div>

            </div>

        `;
  });
}

function renderIntentBreakdown(intents) {
  const container = document.getElementById("intentBreakdownContainer");

  container.innerHTML = "";

  intents.forEach((intent) => {
    container.innerHTML += `

            <div class="intent-item">

                <div class="intent-header">

                    <span>

                        ${formatIntentName(intent.intent_name)}

                    </span>

                    <strong>

                        ${intent.percentage}%

                    </strong>

                </div>

                <div class="intent-progress">

                    <div
                        class="intent-fill"
                        style="width:${intent.percentage}%">

                    </div>

                </div>

                <div class="intent-footer">

                    ${intent.ticket_count} Tickets

                </div>

            </div>

        `;
  });
}

function formatIntentName(name) {
  return name

    .replaceAll("_", " ")

    .replace(/\b\w/g, (char) => char.toUpperCase());
}

function formatAgentName(name) {
  return name

    .replaceAll("_", " ")

    .replace(/\b\w/g, (char) => char.toUpperCase());
}
