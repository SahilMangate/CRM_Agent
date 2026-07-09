import { exampleBar } from "../components/demo/exampleBar.js";
import { ticketForm } from "../components/demo/ticketForm";
import { pipeline } from "../components/demo/pipeline.js";
import { conversation } from "../components/demo/conversation.js";
export function demoPage(){

return `

<div class="page-wrapper">

<section class="demo-page">

 ${exampleBar()}
        <div class="demo-grid">

 ${ticketForm()}

${pipeline()}
${conversation()}
        

        </div>
        </section>

</div>

    `
    
    ;

}