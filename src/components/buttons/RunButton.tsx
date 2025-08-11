import './RunButton.css'

export function RunButton({ onRun }: { onRun: () => void }) {
  return (
    <button className="run-button" onClick={onRun}>
      run selected file
    </button>
  );
}