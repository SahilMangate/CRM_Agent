import {
  createTicket,
  getTicket,
  getTrace,
  getTicketMessages,
  continueConversation,
} from "./api.js";

let currentTicketId = null;

export function initializeDemo() {
  const submitButton = document.querySelector(".submit-btn");

  submitButton.addEventListener("click", submitTicket);

  const checkStatusButton = document.getElementById("checkStatusBtn");
  const loadTraceButton = document.getElementById("loadTraceBtn");

  loadTraceButton.addEventListener("click", loadTrace);

  checkStatusButton.addEventListener("click", checkStatus);

  const sendButton = document.getElementById("sendReply");

  sendButton.addEventListener("click", sendReply);
  const loadConversationButton = document.getElementById("loadConversationBtn");

  loadConversationButton.addEventListener("click", loadMessages);
}

async function submitTicket() {
  const ticket = {
    name: document.getElementById("customerName").value.trim(),

    customer_id: Number(document.getElementById("customerId").value),

    channel: document.getElementById("channel").value.toLowerCase(),

    message: document.getElementById("message").value.trim(),
  };
  try {
    const response = await createTicket(ticket);

    console.log(response);

    // Save ticket ID
    currentTicketId = response.ticket_id;

    // Update Ticket ID
    document.getElementById("ticketId").textContent = response.ticket_id;

    // Update Status
    const status = document.querySelector(".status-pill");

    status.textContent = response.status;

    status.className = "status-pill";

    status.classList.add(response.status.toLowerCase());
  } catch (error) {
    console.error("Ticket Creation Failed");

    console.error(error);
  }
}

async function checkStatus() {
  if (!currentTicketId) {
    alert("Please submit a ticket first.");

    return;
  }

  try {
    const ticket = await getTicket(currentTicketId);

    console.log(ticket);
    updateTicketStatus(ticket);
  } catch (error) {
    console.error(error);
  }
}

async function loadTrace() {
  if (!currentTicketId) {
    alert("Please submit a ticket first.");

    return;
  }

  try {
    const trace = await getTrace(currentTicketId);

    console.log(trace);
    renderTrace(trace.steps);
  } catch (error) {
    console.error(error);
  }
}

async function loadMessages() {
  if (!currentTicketId) {
    return;
  }

  try {
    const data = await getTicketMessages(currentTicketId);

    renderMessages(data.messages);
  } catch (error) {
    console.error(error);
  }
}

function renderMessages(messages){

    const chatContainer =
        document.getElementById("chatContainer");

    chatContainer.innerHTML = "";

    messages.forEach(message => {

        const role =
            message.role.toLowerCase();

        let roleName = "";

        let icon = "";

        switch(role){

            case "customer":

                roleName = "Customer";

                icon = "👤";

                break;

            case "assistant":

                roleName = "AI Assistant";

                icon = "🤖";

                break;

            case "system":

                roleName = "System";

                icon = "⚙️";

                break;

            default:

                roleName = message.role;

                icon = "💬";

        }

        chatContainer.innerHTML += `

            <div class="message ${role}">

                <div class="message-role">

                    ${icon} ${roleName}

                </div>

                <div class="message-content">

                    ${message.content}

                </div>

            </div>

        `;

    });

}
function renderTrace(steps) {
  const container = document.getElementById("pipelineContainer");

  container.innerHTML = "";

  steps.forEach((step) => {
    container.innerHTML += `

            <div class="trace-item">

                <div class="trace-stage">

                    ${step.stage}

                </div>

                <div class="trace-status">

                    ${step.status}

                </div>

                <div class="trace-time">

                    ${step.created_at}

                </div>

            </div>

        `;
  });
}

function appendMessage(role, content) {
  const chatContainer = document.getElementById("chatContainer");

  if (chatContainer.querySelector(".chat-empty")) {
    chatContainer.innerHTML = "";
  }

  chatContainer.innerHTML += `

        <div class="message">

            <div class="message-role">

                ${role}

            </div>

            <div class="message-content">

                ${content}

            </div>

        </div>

    `;

  chatContainer.scrollTop = chatContainer.scrollHeight;
}

async function sendReply() {
  // 1. Check if a ticket exists
  if (!currentTicketId) {
    alert("Please create a ticket first.");

    return;
  }

  // 2. Read the message
  const textarea = document.getElementById("continueMessage");

  const message = textarea.value.trim();
  appendMessage("Customer", message);

  // 3. Validate
  if (message === "") {
    alert("Please enter a message.");

    return;
  }

  try {
   const response = await continueConversation(

    currentTicketId,

    message

);

console.log(response);

// Clear input

textarea.value = "";

// Success message

alert(

    "Conversation submitted successfully.\n\nWait for the AI to process it, then click 'Load Conversation' to view the updated chat."

);
  } catch (error) {
    console.error(error);
  }
}

function updateTicketStatus(ticket) {
  // Ticket ID
  document.getElementById("ticketId").textContent = ticket.ticket_id;

  // Status Badge
  const badge = document.querySelector(".status-pill");

  badge.textContent = ticket.status;

  badge.className = "status-pill";

  badge.classList.add(ticket.status.toLowerCase());

  // Agent
  document.getElementById("agentType").textContent = ticket.agent_type ?? "—";

  // Workflow
  document.getElementById("workflowStatusText").textContent =
    ticket.workflow_status ?? "—";
}
