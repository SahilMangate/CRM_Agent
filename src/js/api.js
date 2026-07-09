import { CONFIG } from "./config.js";

export async function apiRequest(endpoint, options = {}) {

    try {

        const response = await fetch(

            CONFIG.API_BASE_URL +
            CONFIG.API_VERSION +
            endpoint,

            {

                headers: {

                    "Content-Type": "application/json"

                },

                ...options

            }

        );

        if (!response.ok) {

            throw new Error(

                `HTTP ${response.status}`

            );

        }

        return await response.json();

    }

    catch(error){

        console.error(error);

        throw error;

    }

}

// =========================================
// CREATE TICKET
// =========================================

export async function createTicket(ticketData){

    return apiRequest("/tickets/",{

        method:"POST",

        body:JSON.stringify(ticketData)

    });

}
// =========================================
// GET TICKET STATUS
// =========================================

export async function getTicket(ticketId){

    return apiRequest(

        `/tickets/${ticketId}`

    );

}

// =========================================
// GET TICKET TRACE
// =========================================

export async function getTrace(ticketId){

    return apiRequest(

        `/tickets/${ticketId}/trace`

    );

}


// =========================================
// GET TICKET MESSAGES
// =========================================

export async function getTicketMessages(ticketId){

    return apiRequest(

        `/tickets/${ticketId}/messages`

    );

}

// =========================================
// CONTINUE CONVERSATION
// =========================================

export async function continueConversation(ticketId, message){

    return apiRequest(

        `/tickets/${ticketId}/continue`,

        {
            method: "POST",

            body: JSON.stringify({
                message
            })
        }

    );

}

// =========================================
// SYSTEM STATUS
// =========================================

export async function getSystemStatus(){

    return apiRequest(

        "/system/status"

    );

}
// =========================================
// ANALYTICS DASHBOARD
// =========================================

export async function getAnalyticsDashboard(days = 30){

    return apiRequest(

        `/analytics/dashboard?days=${days}`

    );

}

// =========================================
// CHURN ALERTS
// =========================================

export async function getChurnAlerts(){

    return apiRequest(

        "/crm/churn-alerts"

    );

}
// =========================================
// ACTIVE WORKFLOWS
// =========================================

export async function getActiveWorkflows(){

    return apiRequest(

        "/system/workflows"

    );

}

// =========================================
// CUSTOMER PROFILE
// =========================================

export async function getCustomer(customerId){

    return apiRequest(

        `/crm/customers/${customerId}`

    );

}

// =========================================
// CUSTOMER ROI
// =========================================

export async function getCustomerROI(customerId){

    return apiRequest(

        `/analytics/customers/${customerId}/roi`

    );

}
// =========================================
// CUSTOMER TIMELINE
// =========================================

export async function getCustomerTimeline(customerId){

    return apiRequest(

        `/crm/customers/${customerId}/timeline`

    );

}
// =========================================
// PROACTIVE HISTORY
// =========================================

export async function getProactiveHistory(customerId){

    return apiRequest(

        `/proactive/history/${customerId}`

    );
}

// =========================================
// CUSTOMER SUPPRESSIONS
// =========================================

export async function getSuppressions(customerId){

    return apiRequest(

        `/proactive/suppressions/${customerId}`

    );

}

// =========================================
// TRANSLATION HISTORY
// =========================================

export async function getTranslationHistory(customerId){

    return apiRequest(

        `/translations/customers/${customerId}`

    );

}
// =========================================
// TRANSLATE TICKET
// =========================================


export async function translateTicket(

    ticketId,

    englishText,

    targetLanguage

){

    return apiRequest(

        `/translations/${ticketId}/translate`,

        {

            method:"POST",

            body:JSON.stringify({

                english_text: englishText,

                target_language: targetLanguage,

                source_agent: "human_manager"

            })

        }

    );

}

// =========================================
// PENDING REVIEWS
// =========================================

export async function getPendingReviews(){

    return apiRequest(

        "/reviews/pending"

    );

}

// =========================================
// REVIEW DETAILS
// =========================================

export async function getReview(ticketId){

    return apiRequest(

        `/reviews/${ticketId}`

    );

}

// =========================================
// WORKFLOW DETAILS
// =========================================

export async function getWorkflow(ticketId){

    return apiRequest(

        `/system/workflows/${ticketId}`

    );

}

// =========================================
// REVIEW CONVERSATION
// =========================================

export async function getReviewMessages(ticketId){

    return apiRequest(

        `/tickets/${ticketId}/messages`

    );

}

// =========================================
// REVIEW TRACE
// =========================================

export async function getReviewTrace(ticketId){

    return apiRequest(

        `/tickets/${ticketId}/trace`

    );

}

export async function submitReviewDecision(ticketId, body){

    return apiRequest(

        `/reviews/${ticketId}/decision`,

        {

            method:"POST",

            body:JSON.stringify(body)

        }

    );

}

export async function getProactiveSignals(){

    return apiRequest(

        "/proactive/signals"

    );

}

export async function runProactiveScan(){

    return apiRequest(

        "/proactive/run-scan",

        {

            method:"POST"

        }

    );

}

export async function getProactiveEvents(){

    return apiRequest(

        "/proactive/events"

    );

}

export async function getTranslationAnalytics(){

    return apiRequest(

        "/translations/analytics"

    );

}
export async function getTicketTranslation(ticketId){

    return apiRequest(

        `/translations/tickets/${ticketId}`

    );

}

