export function conversation() {
  return `

    <div class="panel conversation-panel">

        <div class="panel-header">

            <h2>

                <i class="fa-solid fa-comments"></i>

                Conversation

            </h2>

            <p>

                Live conversation between Customer, AI Agents, Manager and CRM.

            </p>

        </div>
        <div class="conversation-actions">

    <button
        id="loadConversationBtn"
        class="secondary-btn">

        <i class="fa-solid fa-comments"></i>

        Load Conversation

    </button>

</div>

        <!-- Messages Area -->

        <div
            id="chatContainer"
            class="chat-container">

            <div class="chat-empty">

                <i class="fa-regular fa-comments"></i>

                <h3>

                    No Conversation Yet

                </h3>

                <p>

                    Submit a ticket to begin a live conversation.

                </p>

            </div>

        </div>

        <!-- Input Area -->

        <div class="chat-input">

            <textarea

                id="continueMessage"

                placeholder="Type a follow-up message..."

            ></textarea>

            <button
                id="sendReply"
                type="button">

                <i class="fa-solid fa-paper-plane"></i>

                Send

            </button>

        </div>

    </div>

    `;
}
