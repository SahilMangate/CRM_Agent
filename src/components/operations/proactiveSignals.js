export function proactiveSignals(){

    return `

    <div class="panel">

        <div class="panel-header">

            <div>

                <h2>

                    <i class="fa-solid fa-bolt"></i>

                    Proactive Signals

                </h2>

                <p>

                    AI detected proactive customer signals.

                </p>

            </div>

            <span
                id="signalCount"
                class="count-badge">

                0

            </span>

        <button id="runScanBtn">

            <i class="fa-solid fa-play"></i>

            Run Scan

        </button>

        </div>

        <div
            id="signalsList"
            class="signals-list">

            <div class="empty-state">

                No signals detected.

            </div>

        </div>
        <div id="scanResult"></div>

    </div>

    `;

}