export function proactiveEvents(){

    return `

    <div class="panel">

        <div class="panel-header">

            <div>

                <h2>

                    <i class="fa-solid fa-clock-rotate-left"></i>

                    Proactive Events

                </h2>

                <p>

                    AI outreach history.

                </p>

            </div>

            <span
                id="eventsCount"
                class="count-badge">

                0

            </span>

        </div>

        <div
            id="eventsList"
            class="events-list">

            <div class="empty-state">

                No events found.

            </div>

        </div>

    </div>

    `;

}