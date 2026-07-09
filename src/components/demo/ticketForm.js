export function ticketForm() {

    return `
  <div class="panel ticket-panel">

    <div class="panel-header">

        <h2>Submit Ticket</h2>

        <p>
            Create a customer support ticket and watch the AI resolve it in real time.
        </p>

    </div>

    <div class="form-section">

        <h3>Customer Information</h3>

        <div class="form-group">

            <label>Customer Name</label>

            <input
                type="text"
                id="customerName"
                placeholder="Rahul Sharma"
            >

        </div>

        <div class="form-group">

            <label>Customer ID</label>

            <input
                type="number"
                id="customerId"
                placeholder="1"
            >

        </div>

        <div class="form-group">

            <label>Channel</label>

            <select id="channel">

                <option>Email</option>

                <option>WhatsApp</option>

                <option>Web</option>

                <option>Phone</option>

            </select>

        </div>

    </div>

    <div class="form-section">

        <h3>Customer Message</h3>

        <div class="form-group">

            <textarea
                id="message"
                placeholder="Describe the customer's issue..."
            ></textarea>

        </div>

    </div>

    <button class="submit-btn">

        <i class="fa-solid fa-paper-plane"></i>

        Submit Ticket

    </button>

 <div class="ticket-info">

    <h3>

        Ticket Information

    </h3>

    <div class="info-row">

        <span>

            Ticket ID

        </span>

        <span id="ticketId">

            —

        </span>

    </div>

    <div class="info-row">

        <span>

            Status

        </span>

        <span
            class="status-pill">

            Waiting

        </span>

    </div>

    <div class="info-row">

        <span>

            Detail

        </span>

        <span id="ticketDetail">

            Waiting for ticket submission.

        </span>

    </div>
    <div class="info-row">

    <span>

        Agent

    </span>

    <span id="agentType">

        —

    </span>

</div>

<div class="info-row">

    <span>

        Workflow

    </span>

    <span id="workflowStatusText">

        —

    </span>

</div>

    <button
        id="checkStatusBtn"
        class="secondary-btn">

        <i class="fa-solid fa-rotate"></i>

        Check Status

    </button>


</div>

</div>
       

    `;

}