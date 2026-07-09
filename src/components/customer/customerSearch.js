export function customerSearch(){

    return `

    <div class="panel">

        <div class="panel-header">

            <h2>

                Customer Explorer

            </h2>

            <p>

                Search a customer to view their complete CRM profile.

            </p>

        </div>

        <div class="customer-search">

            <input

                id="customerSearchInput"

                type="number"

                placeholder="Enter Customer ID"

            >

            <button id="loadCustomerBtn">

                Load Customer

            </button>

        </div>

    </div>

    `;

}