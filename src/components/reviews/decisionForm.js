export function decisionForm(){

    return `

    <div class="panel">

        <div class="panel-header">

            <h2>

                <i class="fa-solid fa-user-check"></i>

                Manager Decision

            </h2>

            <p>

                Submit a human review decision.

            </p>

        </div>

        <div class="decision-form">

            <div class="form-group">

                <label>

                    Ticket ID

                </label>

                <input
                    id="decisionTicketInput"
                    type="text"
                    placeholder="Enter Ticket ID"
                >

            </div>

            <div class="form-group">

                <label>

                    Reviewer ID

                </label>

                <input
                    id="reviewerId"
                    type="text"
                    placeholder="Enter Reviewer ID"
                >

            </div>

            <div class="form-group">

                <label>

                    Decision

                </label>

                <select id="decisionValue">

                    <option value="APPROVE">

                        APPROVE

                    </option>

                    <option value="REJECT">

                        REJECT

                    </option>

                </select>

            </div>

            <div class="form-group">

                <label>

                    Notes

                </label>

                <textarea

                    id="decisionNotes"

                    rows="5"

                    placeholder="Enter manager notes..."

                ></textarea>

            </div>

            <button id="submitDecisionBtn">

                <i class="fa-solid fa-paper-plane"></i>

                Submit Decision

            </button>
            
            <div id="decisionResult" class="decision-result">

    No decision submitted.

</div>

        </div>

    </div>

    `;

}