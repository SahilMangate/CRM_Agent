export function traceViewer(){

    return `

    <div class="panel">

        <div class="panel-header">

            <h2>

                <i class="fa-solid fa-route"></i>

                Agent Trace

            </h2>

            <p>

                View agent execution trace using Ticket ID.

            </p>

        </div>

        <div class="trace-search">

            <input

                id="traceTicketInput"

                type="text"

                placeholder="Enter Ticket ID"

            >

            <button id="loadTraceBtn">

                <i class="fa-solid fa-magnifying-glass"></i>

                Load

            </button>

        </div>

        <div

            id="traceTimeline"

            class="trace-timeline"

        >

            <div class="empty-state">

                Enter a Ticket ID and click Load.

            </div>

        </div>

    </div>

    `;

}