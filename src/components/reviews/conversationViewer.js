export function conversationViewer(){

    return `

    <div class="panel">

        <div class="panel-header">

            <h2>

                <i class="fa-solid fa-comments"></i>

                Conversation

            </h2>

            <p>

                View customer conversation using Ticket ID.

            </p>

        </div>

        <div class="conversation-search">

            <input

                id="conversationTicketInput"

                type="text"

                placeholder="Enter Ticket ID"

            >

            <button id="loadConversationBtn">

                <i class="fa-solid fa-magnifying-glass"></i>

                Load

            </button>

        </div>

        <div

            id="reviewConversation"

            class="conversation-list"

        >

            <div class="empty-state">

                Enter a Ticket ID and click Load.

            </div>

        </div>

    </div>

    `;

}