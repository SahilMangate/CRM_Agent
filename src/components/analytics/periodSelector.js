export function periodSelector(){

    return `

    <div class="panel period-panel">

        <div class="panel-header">

            <h2>

                Report Period

            </h2>

        </div>

        <div class="period-buttons">

            <button data-days="7">7 Days</button>

            <button data-days="30" class="active">

                30 Days

            </button>

            <button data-days="90">

                90 Days

            </button>

            <button data-days="365">

                365 Days

            </button>

        </div>

        <button
            id="loadDashboardBtn"
            class="submit-btn">

            Load Dashboard

        </button>

    </div>

    `;

}