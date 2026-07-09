export function ticketTranslation(){

    return `

    <div class="panel">

        <div class="panel-header">

            <div>

                <h2>

                    <i class="fa-solid fa-language"></i>

                    Ticket Translation

                </h2>

                <p>

                    Lookup translation by Ticket ID.

                </p>

            </div>

        </div>

        <div class="translation-search">

            <input

                id="translationTicketInput"

                type="text"

                placeholder="Enter Ticket ID"

            >

            <button id="loadTranslationBtn">

                <i class="fa-solid fa-magnifying-glass"></i>

                Load

            </button>

        </div>

        <div
            id="translationDetails">

            <div class="empty-state">

                Enter a Ticket ID to load translation.

            </div>

        </div>
        <hr>

<h3>

    Translate Response

</h3>

<div class="translate-tool">

    <textarea

        id="englishTranslationText"

        rows="5"

        placeholder="Enter English text..."

    ></textarea>

    <select id="targetLanguage">

        <option value="hi">

            Hindi

        </option>

        <option value="mr">

            Marathi

        </option>

        <option value="es">

            Spanish

        </option>

        <option value="fr">

            French

        </option>

        <option value="de">

            German

        </option>

        <option value="ja">

            Japanese

        </option>

    </select>

    <button id="translateTicketBtn">

        <i class="fa-solid fa-language"></i>

        Translate

    </button>

</div>

<div id="translationResult">

</div>

    </div>

    `;

}