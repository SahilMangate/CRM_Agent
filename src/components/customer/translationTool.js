export function translationTool(){

    return `

    <div class="panel">

        <div class="panel-header">

            <h2>

                <i class="fa-solid fa-language"></i>

                Translate Ticket

            </h2>

            <p>

                Translate an English response into another language.

            </p>

        </div>

        <div class="translation-tool">

            <div class="form-group">

                <label>

                    Ticket ID

                </label>

                <input

                    id="translationTicketId"

                    type="text"

                    placeholder="TKT-XXXXXXXX"

                >

            </div>

            <div class="form-group">

                <label>

                    English Text

                </label>

                <textarea

                    id="englishText"

                    rows="5"

                    placeholder="Enter the English text to translate..."

                ></textarea>

            </div>

            <div class="form-group">

                <label>

                    Target Language

                </label>

                <select id="targetLanguage">

                    <option value="es">

                        Spanish

                    </option>

                    <option value="fr">

                        French

                    </option>

                    <option value="de">

                        German

                    </option>

                    <option value="hi">

                        Hindi

                    </option>

                    <option value="mr">

                        Marathi

                    </option>

                </select>

            </div>

            <button
                id="translateBtn"
                type="button">

                <i class="fa-solid fa-language"></i>

                Translate

            </button>

        </div>

        <div
            id="translationResult"
            class="translation-result">

            <div class="empty-state">

                Translation result will appear here.

            </div>

        </div>

    </div>

    `;

}