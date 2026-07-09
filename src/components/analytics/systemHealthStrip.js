export function systemHealthStrip() {

    return `

    <div class="panel system-health-panel">

        <div class="panel-header">

            <h2>

                <i class="fa-solid fa-heart-pulse"></i>

                System Health

            </h2>

            <p>

                Current status of platform services.

            </p>

        </div>

        <div
            id="systemHealthContainer"
            class="health-grid">

        </div>

    </div>

    `;

}