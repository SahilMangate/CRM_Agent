export function pendingQueue(){

    return `

    <div class="panel pending-panel">

        <div class="panel-header">

            <div>

                <h2>

                    <i class="fa-solid fa-list-check"></i>

                    Pending Reviews

                </h2>

                <p>

                    Human-in-the-loop review queue.

                </p>

            </div>

            <span
                id="pendingCount"
                class="count-badge">

                0

            </span>

        </div>

        <div
            id="pendingQueue"
            class="pending-list">

            <div class="empty-state">

                No pending reviews.

            </div>

        </div>

    </div>

    `;

}