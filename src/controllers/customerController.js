import {
  getCustomer,
  getCustomerROI,
  getCustomerTimeline,
  getProactiveHistory,
  getSuppressions,
  getTranslationHistory,
  translateTicket
} from "../js/api.js";

export function initializeCustomer() {
  const button = document.getElementById("loadCustomerBtn");

  button.addEventListener(
    "click",

    loadCustomer,
  );
  const translateBtn =

    document.getElementById("translateBtn");

translateBtn.addEventListener(

    "click",

    handleTranslation

);
}

async function loadCustomer() {
  const customerId = document.getElementById("customerSearchInput").value;

  if (!customerId) {
    alert("Enter Customer ID");

    return;
  }

  try {
    const customer = await getCustomer(customerId);

    //console.log(customer);

    renderCustomer(customer);

    // Load ROI
    const roi = await getCustomerROI(customerId);

    //console.log(roi);

    renderROI(roi);
    const timeline = await getCustomerTimeline(customerId);

    //console.log(timeline);

    renderTimeline(timeline.events);
    const proactive = await getProactiveHistory(customerId);

    //console.log(proactive);

    renderProactiveHistory(proactive.events);
    const suppressions = await getSuppressions(customerId);

    //console.log(suppressions);

    renderSuppressions(suppressions.suppressions);

    const translations = await getTranslationHistory(customerId);

    console.log(translations);

    renderTranslationHistory(translations.history);
  } catch (error) {
    console.error(error);
  }
}

async function handleTranslation(){

    const ticketId =

        document

            .getElementById("translationTicketId")

            .value

            .trim();

    const englishText =

        document

            .getElementById("englishText")

            .value

            .trim();

    const language =

        document

            .getElementById("targetLanguage")

            .value;

    if(!ticketId || !englishText){

        alert("Please fill all fields.");

        return;

    }

    try{

        const result =

            await translateTicket(

                ticketId,

                englishText,

                language

            );

        console.log(result);

        renderTranslationResult(result);

    }

    catch(error){

        console.error(error);

    }

}
function renderTranslationResult(result){

    const container =

        document.getElementById(

            "translationResult"

        );

    container.innerHTML = `

        <div class="translation-card">

            <div class="translation-header">

                <strong>

                    ${result.ticket_id}

                </strong>

                <span class="success-badge">

                    Success

                </span>

            </div>

            <div class="translation-section">

                <label>

                    Target Language

                </label>

                <p>

                    ${result.target_language}

                </p>

            </div>

            <div class="translation-section">

                <label>

                    Translated Text

                </label>

                <p>

                    ${result.translated_text}

                </p>

            </div>

            <div class="translation-section">

                <label>

                    Provider

                </label>

                <p>

                    ${result.provider_used}

                </p>

            </div>

        </div>

    `;

}
function renderCustomer(customer) {
  const container = document.getElementById("customerProfileContainer");

  container.innerHTML = `

        <div class="customer-profile-grid">

            <div class="profile-item">

                <span>Customer ID</span>

                <strong>${customer.customer_id}</strong>

            </div>

            <div class="profile-item">

                <span>Email</span>

                <strong>${customer.customer_email}</strong>

            </div>

            <div class="profile-item">

                <span>Tier</span>

                <strong>${customer.tier}</strong>

            </div>

            <div class="profile-item">

                <span>Lifetime Value</span>

                <strong>$${customer.ltv}</strong>

            </div>

            <div class="profile-item">

                <span>Total Tickets</span>

                <strong>${customer.total_tickets}</strong>

            </div>

            <div class="profile-item">

                <span>Churn Score</span>

                <strong>${customer.churn_score}</strong>

            </div>

            <div class="profile-item">

                <span>Churn Level</span>

                <strong>${customer.churn_level}</strong>

            </div>

            <div class="profile-item">

                <span>Last Sentiment</span>

                <strong>${customer.last_sentiment}</strong>

            </div>

            <div class="profile-item">

                <span>Negative Tickets</span>

                <strong>${customer.negative_ticket_count}</strong>

            </div>

        </div>

    `;
}

function renderROI(roi) {
  const container = document.getElementById("roiContainer");

  container.innerHTML = `

        <div class="roi-grid">

            <div class="roi-item">

                <span>ROI</span>

                <strong>${roi.roi_percentage}%</strong>

            </div>

            <div class="roi-item">

                <span>Gross Savings</span>

                <strong>$${roi.gross_savings}</strong>

            </div>

            <div class="roi-item">

                <span>Net Savings</span>

                <strong>$${roi.net_savings}</strong>

            </div>

            <div class="roi-item">

                <span>Auto Resolution</span>

                <strong>${roi.auto_resolution_rate}%</strong>

            </div>

            <div class="roi-item">

                <span>Escalated Tickets</span>

                <strong>${roi.escalated_tickets}</strong>

            </div>

            <div class="roi-item">

                <span>Platform Cost</span>

                <strong>$${roi.platform_cost}</strong>

            </div>

        </div>

    `;
}

function renderTimeline(events) {
  const container = document.getElementById("timelineContainer");

  container.innerHTML = "";

  if (events.length === 0) {
    container.innerHTML = `

            <div class="empty-state">

                No timeline events found.

            </div>

        `;

    return;
  }

  events.forEach((event) => {
    container.innerHTML += `

            <div class="timeline-item">

                <div class="timeline-dot"></div>

                <div class="timeline-content">

                    <h4>

                        ${event.title}

                    </h4>

                    <p>

                        ${event.description}

                    </p>

                    <small>

                        ${formatTimelineDate(event.timestamp)}

                    </small>

                </div>

            </div>

        `;
  });
}
function renderProactiveHistory(events) {
  const container = document.getElementById("proactiveHistoryContainer");

  container.innerHTML = "";

  if (events.length === 0) {
    container.innerHTML = `

            <div class="empty-state">

                No proactive workflows found.

            </div>

        `;

    return;
  }

  events.forEach((event) => {
    container.innerHTML += `

            <div class="proactive-card">

                <div class="proactive-header">

                    <strong>

                        ${event.signal_type}

                    </strong>

                    <span>

                        ${event.outreach_status}

                    </span>

                </div>

                <div class="proactive-body">

                    Workflow ID

                    <strong>

                        ${event.workflow_id}

                    </strong>

                </div>

                <div class="proactive-footer">

                    ${formatTimelineDate(event.created_at)}

                </div>

            </div>

        `;
  });
}
function renderSuppressions(suppressions) {
  const container = document.getElementById("suppressionContainer");

  container.innerHTML = "";

  if (suppressions.length === 0) {
    container.innerHTML = `

            <div class="empty-state">

                No active suppressions.

            </div>

        `;

    return;
  }

  suppressions.forEach((item) => {
    container.innerHTML += `

            <div class="suppression-card">

                <div class="suppression-header">

                    <strong>

                        ${formatSignalType(item.signal_type)}

                    </strong>

                </div>

                <div class="suppression-body">

                    <div>

                        <span>Reason</span>

                        <strong>

                            ${item.reason}

                        </strong>

                    </div>

                    <div>

                        <span>Expires</span>

                        <strong>

                            ${formatTimelineDate(item.expires_at)}

                        </strong>

                    </div>

                </div>

            </div>

        `;
  });
}

function renderTranslationHistory(history) {
  const container = document.getElementById("translationContainer");

  container.innerHTML = "";

  if (history.length === 0) {
    container.innerHTML = `

            <div class="empty-state">

                No translation history found.

            </div>

        `;

    return;
  }

  // Show only latest 10 records
  history.slice(0, 10).forEach((record) => {
    container.innerHTML += `

            <div class="translation-card">

                <div class="translation-header">

                    <strong>

                        ${record.ticket_id}

                    </strong>

                    <span class="${
                      record.translation_success
                        ? "success-badge"
                        : "failed-badge"
                    }">

                        ${record.translation_success ? "Success" : "Failed"}

                    </span>

                </div>

                <div class="translation-languages">

                ${(record.original_language || "Unknown").toUpperCase()}

→

${(record.response_language || "English").toUpperCase()}

                </div>

                <div class="translation-section">

                    <label>

                        Original Message

                    </label>

                    <p>

                        ${record.original_text}

                    </p>

                </div>

                <div class="translation-section">

                    <label>

                        English Translation

                    </label>

                    <p>

                        ${record.english_text}

                    </p>

                </div>

                <div class="translation-footer">

                    ${formatTimelineDate(record.created_at)}

                </div>

            </div>

        `;
  });
}

function formatTimelineDate(date) {
  return new Date(date).toLocaleString();
}
function formatSignalType(signal) {
  return signal

    .replaceAll("_", " ")

    .toLowerCase()

    .replace(/\b\w/g, (c) => c.toUpperCase());
}
