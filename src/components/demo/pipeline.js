export function pipeline() {
  return `

    <div class="panel pipeline-panel">

        <div class="panel-header">

            <h2>

                <i class="fa-solid fa-brain"></i>

                Multi-Agent Pipeline

            </h2>

            <p>

                Live execution of autonomous AI agents.

            </p>

        </div>

       <div class="pipeline-actions">

    <button
        id="loadTraceBtn"
        class="secondary-btn">

        <i class="fa-solid fa-diagram-project"></i>

        Load Trace

    </button>

</div>

<div
    id="pipelineContainer"
    class="pipeline-groups">

    <div class="chat-empty">

        <i class="fa-solid fa-diagram-project"></i>

        <h3>

            No Trace Loaded

        </h3>

        <p>

            Click "Load Trace" to fetch the AI workflow.

        </p>

    </div>

</div>

<div class="workflow-footer">

    <span>

        Overall Status

    </span>

    <span
        id="workflowStatus"
        class="workflow-badge waiting">

        Waiting

    </span>

</div>

    </div>

    `;
}
