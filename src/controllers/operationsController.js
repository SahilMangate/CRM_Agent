import {

    getProactiveSignals,
    runProactiveScan,
    getProactiveEvents,
    getTranslationAnalytics,
    getTicketTranslation,
    translateTicket

} from "../js/api.js";

export function initializeOperations(){

    loadSignals();
    loadEvents();
    loadTranslationAnalytics();

    const scanBtn =

        document.getElementById("runScanBtn");

    if(scanBtn){

        scanBtn.addEventListener(

            "click",

            handleRunScan

        );

    }

    const translationBtn =

    document.getElementById(

        "loadTranslationBtn"

    );

if(translationBtn){

    translationBtn.addEventListener(

        "click",

        loadTicketTranslation

    );

}
const translateBtn =

    document.getElementById(

        "translateTicketBtn"

    );

if(translateBtn){

    translateBtn.addEventListener(

        "click",

        handleTranslateTicket

    );

}
}
async function handleRunScan(){

    try{

        const result =

            await runProactiveScan();

        console.log(result);

        renderScanResult(result);

        // Refresh signals after scan

        loadSignals();

    }

    catch(error){

        console.error(error);

    }

}
async function loadTranslationAnalytics(){

    try{

        const data =

            await getTranslationAnalytics();

        console.log(data);

        renderTranslationAnalytics(data);

    }

    catch(error){

        console.error(error);

    }

}
async function loadTicketTranslation(){

    const ticketId =

        document

            .getElementById(

                "translationTicketInput"

            )

            .value

            .trim();

    if(ticketId===""){

        alert("Enter Ticket ID.");

        return;

    }

    try{

        const data =

            await getTicketTranslation(ticketId);

        console.log(data);

        renderTicketTranslation(data);

    }

    catch(error){

        console.error(error);

    }

}
function renderTicketTranslation(data){

    const container =

        document.getElementById(

            "translationDetails"

        );

    container.innerHTML = `

        <div class="translation-record">

            <div>

                <strong>

                    Ticket ID

                </strong>

                <p>

                    ${data.ticket_id}

                </p>

            </div>

            <div>

                <strong>

                    Customer ID

                </strong>

                <p>

                    ${data.customer_id}

                </p>

            </div>

            <div>

                <strong>

                    Original Language

                </strong>

                <p>

                    ${data.original_language.toUpperCase()}

                </p>

            </div>

            <div>

                <strong>

                    Translation Status

                </strong>

                <p>

                    ${data.translation_success ? "✅ Success" : "❌ Failed"}

                </p>

            </div>

            <hr>

            <div>

                <strong>

                    Original Text

                </strong>

                <p>

                    ${data.original_text}

                </p>

            </div>

            <div>

                <strong>

                    English Translation

                </strong>

                <p>

                    ${data.english_text}

                </p>

            </div>

            <div>

                <strong>

                    English Response

                </strong>

                <p>

                    ${data.response_english}

                </p>

            </div>

            <div>

                <strong>

                    Translated Response

                </strong>

                <p>

                    ${data.response_translated}

                </p>

            </div>

            <div>

                <strong>

                    Response Language

                </strong>

                <p>

                    ${data.response_language}

                </p>

            </div>

            <div>

                <strong>

                    Created At

                </strong>

                <p>

                    ${new Date(data.created_at).toLocaleString()}

                </p>

            </div>

        </div>

    `;

    document.getElementById(

    "englishTranslationText"

).value =

    data.response_english;
}

async function handleTranslateTicket(){

    const ticketId =

        document

            .getElementById(

                "translationTicketInput"

            )

            .value

            .trim();

    if(ticketId===""){

        alert("Enter Ticket ID.");

        return;

    }

    const englishText =

        document

            .getElementById(

                "englishTranslationText"

            )

            .value

            .trim();

    const language =

        document

            .getElementById(

                "targetLanguage"

            )

            .value;

    try{

        const result =

            await translateTicket(

                ticketId,

                {

                    english_text: englishText,

                    target_language: language,

                    source_agent:"human_manager"

                }

            );

        console.log(result);

        renderTranslatedResult(result);

    }

    catch(error){

        console.error(error);

    }

}

function renderTranslatedResult(result){

    const container =

        document.getElementById(

            "translationResult"

        );

    container.innerHTML = `

        <div class="translation-output">

            <h3>

                Translation Complete

            </h3>

            <p>

                <strong>

                    Ticket ID:

                </strong>

                ${result.ticket_id}

            </p>

            <p>

                <strong>

                    Language:

                </strong>

                ${result.target_language}

            </p>

            <p>

                <strong>

                    Provider:

                </strong>

                ${result.provider_used}

            </p>

            <hr>

            <p>

                ${result.translated_text}

            </p>

        </div>

    `;

}
function renderTranslationAnalytics(data){

    const health = data.system_health;

    const failure = data.failure_metrics;

    const container =
        document.getElementById(
            "translationAnalytics"
        );

    container.innerHTML = `

        <div class="translation-stats">

            <div class="stat-card">

                <h3>

                    Total

                </h3>

                <span>

                    ${health.total_translations}

                </span>

            </div>

            <div class="stat-card success">

                <h3>

                    Successful

                </h3>

                <span>

                    ${health.successful_translations}

                </span>

            </div>

            <div class="stat-card danger">

                <h3>

                    Failed

                </h3>

                <span>

                    ${health.failed_translations}

                </span>

            </div>

            <div class="stat-card">

                <h3>

                    Success Rate

                </h3>

                <span>

                    ${health.success_rate}%

                </span>

            </div>

            <div class="stat-card">

                <h3>

                    Failure Rate

                </h3>

                <span>

                    ${health.failure_rate}%

                </span>

            </div>

            <div class="stat-card">

                <h3>

                    Alert Status

                </h3>

                <span>

                    ${data.is_alerting ? "🔴 Active" : "🟢 Healthy"}

                </span>

            </div>

        </div>

        <div class="failure-panel">

            <h3>

                Failure Metrics

            </h3>

            <div>

                <strong>

                    Failure Count:

                </strong>

                ${failure.failure_count}

            </div>

            <div>

                <strong>

                    Affected Languages:

                </strong>

                ${failure.affected_languages}

            </div>

            <div>

                <strong>

                    Most Problematic:

                </strong>

                ${failure.most_problematic_language}

            </div>

            <div>

                <strong>

                    Generated:

                </strong>

                ${new Date(data.generated_at).toLocaleString()}

            </div>

        </div>

    `;

}
function renderScanResult(result){

    const container =

        document.getElementById("scanResult");

    container.innerHTML = `

        <div class="scan-result">

            <h3>

                Scan Completed

            </h3>

            <p>

                <strong>Status:</strong>

                ${result.status}

            </p>

            <p>

                <strong>Detail:</strong>

                ${result.detail}

            </p>

            <p>

                <strong>Signals Detected:</strong>

                ${result.signals_detected}

            </p>

            <p>

                <strong>Signals Dispatched:</strong>

                ${result.signals_dispatched}

            </p>

        </div>

    `;

}

async function loadEvents(){

    try{

        const data =

            await getProactiveEvents();

        console.log(data);

        renderEvents(data);

    }

    catch(error){

        console.error(error);

    }

}

function renderEvents(data){

    document.getElementById(

        "eventsCount"

    ).textContent =

        data.total_events;

    const container =

        document.getElementById(

            "eventsList"

        );

    container.innerHTML = "";

    if(data.events.length===0){

        container.innerHTML = `

            <div class="empty-state">

                No proactive events.

            </div>

        `;

        return;

    }

    data.events.forEach(event=>{

        container.innerHTML += `

            <div class="event-card">

                <div class="event-header">

                    <span class="event-signal">

                        ${formatSignal(event.signal_type)}

                    </span>

                    <span class="event-status">

                        ${event.outreach_status}

                    </span>

                </div>

                <div>

                    <strong>Workflow:</strong>

                    ${event.workflow_id}

                </div>

                <div>

                    <strong>Customer:</strong>

                    ${event.customer_id}

                </div>

                <div>

                    <strong>Created:</strong>

                    ${new Date(event.created_at).toLocaleString()}

                </div>

            </div>

        `;

    });

}

function formatSignal(signal){

    return signal

        .replaceAll("_"," ")

        .replace(/\b\w/g,c=>c.toUpperCase());

}

async function loadSignals(){

    try{

        const data =

            await getProactiveSignals();

        console.log(data);

        renderSignals(data);

    }

    catch(error){

        console.error(error);

    }

}

function renderSignals(data){

    document.getElementById(

        "signalCount"

    ).textContent =

        data.total_detected;

    const container =

        document.getElementById(

            "signalsList"

        );

    container.innerHTML = "";

    if(data.signals.length===0){

        container.innerHTML = `

            <div class="empty-state">

                No signals detected.

            </div>

        `;

        return;

    }

  data.signals.forEach(signal => {

    container.innerHTML += `

        <div class="signal-card">

            <div class="signal-header">

                <span class="signal-type">

                    ${formatSignalType(signal.signal_type)}

                </span>

                <span class="signal-source">

                    ${signal.signal_source}

                </span>

            </div>

            <div class="signal-body">

                <div>

                    <strong>Signal ID:</strong>

                    ${signal.signal_id}

                </div>

                <div>

                    <strong>Customer ID:</strong>

                    ${signal.customer_id}

                </div>

            </div>

        </div>

    `;

});

}

function formatSignalType(type){

    return type

        .replaceAll("_"," ")

        .replace(/\b\w/g,c=>c.toUpperCase());

}