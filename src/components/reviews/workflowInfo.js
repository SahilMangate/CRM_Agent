export function workflowInfo(){

    return `

    <div class="panel workflow-panel">

        <div class="panel-header">

            <h2>

                <i class="fa-solid fa-diagram-project"></i>

                Workflow Information

            </h2>

            <p>

                Search workflow using Ticket ID.

            </p>

        </div>

        <div class="workflow-search">

            <input

                id="workflowTicketInput"

                type="text"

                placeholder="Enter Ticket ID (TKT-XXXXXXXX)"

            >

            <button id="loadWorkflowBtn">

                <i class="fa-solid fa-magnifying-glass"></i>

                Load

            </button>

        </div>

        <div class="workflow-grid">

            <div class="info-card">

                <span class="info-label">

                    Ticket ID

                </span>

                <strong id="workflowTicketId">

                    —

                </strong>

            </div>

            <div class="info-card">

                <span class="info-label">

                    Workflow ID

                </span>

                <strong id="workflowId">

                    —

                </strong>

            </div>

            <div class="info-card">

                <span class="info-label">

                    Agent

                </span>

                <strong id="workflowAgent">

                    —

                </strong>

            </div>

            <div class="info-card">

                <span class="info-label">

                    Status

                </span>

                <strong id="workflowStatus">

                    —

                </strong>

            </div>

            <div class="info-card">

                <span class="info-label">

                    Thread ID

                </span>

                <strong id="workflowThread">

                    —

                </strong>

            </div>

            <div class="info-card">

                <span class="info-label">

                    Created

                </span>

                <strong id="workflowCreated">

                    —

                </strong>

            </div>

        </div>

    </div>

    `;

}