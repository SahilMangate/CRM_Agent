import {
  getPendingReviews,
  getReview,
  getWorkflow,
  getReviewMessages,
  getReviewTrace,
  submitReviewDecision,
} from "../js/api.js";

// =========================================
// Initialize Reviews Page
// =========================================

export function initializeReviews() {
  loadPendingReviews();

  const workflowBtn = document.getElementById("loadWorkflowBtn");

  if (workflowBtn) {
    workflowBtn.addEventListener("click", loadWorkflow);
  }
  const conversationBtn = document.getElementById("loadConversationBtn");

  if (conversationBtn) {
    conversationBtn.addEventListener(
      "click",

      loadConversation,
    );
  }

  const traceBtn = document.getElementById("loadTraceBtn");

  if (traceBtn) {
    traceBtn.addEventListener(
      "click",

      loadTrace,
    );
  }
const submitBtn =
    document.getElementById("submitDecisionBtn");

if(submitBtn){

    submitBtn.addEventListener(

        "click",

        submitDecision

    );

}
}

// =========================================
// Load Pending Reviews
// =========================================

async function loadPendingReviews() {
  try {
    const data = await getPendingReviews();

    console.log(data);

    document.getElementById("pendingCount").textContent = data.total_pending;

    renderPendingReviews(data.reviews);
  } catch (error) {
    console.error(error);
  }
}

// =========================================
// Load Workflow
// =========================================

async function loadWorkflow() {
  const ticketId = document.getElementById("workflowTicketInput").value.trim();

  if (ticketId === "") {
    alert("Please enter a Ticket ID.");

    return;
  }

  try {
    const [review, workflow] = await Promise.all([
      getReview(ticketId),

      getWorkflow(ticketId),
    ]);

    console.log("Review");
    console.log(review);

    console.log("Workflow");
    console.log(workflow);

    renderWorkflowInfo(workflow);
  } catch (error) {
    console.error(error);

    alert("Workflow not found.");
  }
}

async function loadConversation() {
  const ticketId = document

    .getElementById("conversationTicketInput")

    .value.trim();

  if (ticketId === "") {
    alert("Please enter a Ticket ID.");

    return;
  }

  try {
    const conversation = await getReviewMessages(ticketId);

    console.log(conversation);

    renderConversation(conversation.messages);
  } catch (error) {
    console.error(error);

    renderConversation([]);
  }
}

async function loadTrace() {
  const ticketId = document

    .getElementById("traceTicketInput")

    .value.trim();

  if (ticketId === "") {
    alert("Please enter a Ticket ID.");

    return;
  }

  try {
    const trace = await getReviewTrace(ticketId);

    console.log(trace);

    renderTrace(trace.steps);
  } catch (error) {
    console.error(error);

    renderTrace([]);
  }
}


async function submitDecision(){

    const ticketId =
        document
            .getElementById("decisionTicketInput")
            .value
            .trim();

    const reviewerId =
        document
            .getElementById("reviewerId")
            .value
            .trim();

    const decision =
        document
            .getElementById("decisionValue")
            .value;

    const notes =
        document
            .getElementById("decisionNotes")
            .value
            .trim();

    if(ticketId === ""){

        alert("Please enter Ticket ID.");

        return;

    }

    if(reviewerId === ""){

        alert("Please enter Reviewer ID.");

        return;

    }

    try{

        const response =

            await submitReviewDecision(

                ticketId,

                {

                    reviewer_id: reviewerId,

                    decision: decision,

                    notes: notes

                }

            );

       console.log(response);

renderDecisionResult(response);

    }

    catch(error){

        console.error(error);

        alert("Failed to submit decision.");

    }

}
// =========================================
// Pending Reviews
// =========================================

function renderPendingReviews(reviews) {
  const container = document.getElementById("pendingQueue");

  container.innerHTML = "";

  if (reviews.length === 0) {
    container.innerHTML = `

            <div class="empty-state">

                No pending reviews.

            </div>

        `;

    return;
  }

  reviews.forEach((review) => {
    container.innerHTML += `

            <div class="review-card">

                <div class="review-card-header">

                    <span class="agent-badge">

                        ${formatAgent(review.agent_type)}

                    </span>

                    <span class="status-badge">

                        ${formatStatus(review.status)}

                    </span>

                </div>

                <div class="review-ticket">

                    ${review.ticket_id}

                </div>

                <div class="review-workflow">

                    ${review.workflow_id}

                </div>

            </div>

        `;
  });
}

// =========================================
// Workflow Information
// =========================================

function renderWorkflowInfo(workflow) {
  document.getElementById("workflowTicketId").textContent = workflow.ticket_id;

  document.getElementById("workflowId").textContent = workflow.workflow_id;

  document.getElementById("workflowAgent").textContent = formatAgent(
    workflow.agent_type,
  );

  document.getElementById("workflowStatus").innerHTML = `

        <span class="review-status pending">

            ${formatStatus(workflow.status)}

        </span>

    `;

  document.getElementById("workflowThread").textContent = workflow.thread_id;

  document.getElementById("workflowCreated").textContent = new Date(
    workflow.created_at,
  ).toLocaleString();
}

function renderConversation(messages) {
  const container = document.getElementById("reviewConversation");

  container.innerHTML = "";

  if (!messages || messages.length === 0) {
    container.innerHTML = `

            <div class="empty-state">

                No conversation found.

            </div>

        `;

    return;
  }

  messages.forEach((message) => {
    container.innerHTML += `

            <div class="review-message ${message.role}">

                <div class="review-role">

                    ${message.role.toUpperCase()}

                </div>

                <div>

                    ${message.content}

                </div>

            </div>

        `;
  });
}

function renderDecisionResult(result){

    const container =
        document.getElementById("decisionResult");

    container.innerHTML = `

        <h4>

            Decision Submitted Successfully

        </h4>

        <div class="result-row">

            <strong>Ticket:</strong>

            ${result.ticket_id}

        </div>

        <div class="result-row">

            <strong>Status:</strong>

            ${result.status}

        </div>

        <div class="result-row">

            <strong>Decision:</strong>

            ${result.decision_applied}

        </div>

        <div class="result-row">

            <strong>Customer Response:</strong>

            <br><br>

            ${result.customer_facing_response}

        </div>

    `;

}

function renderTrace(steps) {
  const container = document.getElementById("traceTimeline");

  container.innerHTML = "";

  if (!steps || steps.length === 0) {
    container.innerHTML = `

            <div class="empty-state">

                No trace available.

            </div>

        `;

    return;
  }

  steps.forEach((step) => {
    container.innerHTML += `

            <div class="trace-item">

                <div class="trace-dot"></div>

                <div class="trace-stage">

                    ${step.stage}

                </div>

                <div class="trace-status">

                    ${step.status}

                </div>

                <div class="trace-details">

                    ${step.details}

                </div>

                <div class="trace-time">

                    ${new Date(step.created_at).toLocaleString()}

                </div>

            </div>

        `;
  });
}

// =========================================
// Helpers
// =========================================

function formatAgent(agent) {
  return agent
    .replaceAll("_", " ")
    .replace(/\bagent\b/i, "Agent")
    .replace(/\b\w/g, (c) => c.toUpperCase());
}

function formatStatus(status) {
  return status.replaceAll("_", " ").replace(/\b\w/g, (c) => c.toUpperCase());
}
