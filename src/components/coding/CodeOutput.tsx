import './CodeOutput.css'

export function CodeOutput({ output }: { output: string }) {
    return (
        <div className="code-output-header">
            <h2>Output</h2>
            <div className="code-output">
            {output}
            </div>
        </div>
    );
}