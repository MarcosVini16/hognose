import './CodeEditor.css'
import Editor from '@monaco-editor/react';

export function CodeEditor({code, setCode}: {code: string, setCode: (code: string) => void}) {

  function handleEditorChange(value: string | undefined) {
    if (value) {
      setCode(value);
    }
  }

  return (
    <>
      <div className="code-editor">
        <Editor
        width="800px"
        height="500px"
        defaultLanguage="python"
        value={code}
        onChange={handleEditorChange}
        theme="vs-dark"
        options={{
            fontSize: 16,
            minimap: { enabled: false },
            scrollBeyondLastLine: false,
            automaticLayout: true,
            tabSize: 2,
        }}
        />
      </div>
    </>
    
  );
}