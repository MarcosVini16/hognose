import { useState } from 'react';
import { useEffect } from 'react';
import { RunButton } from '../buttons/RunButton'
import { FileTabs } from './tabs/FileTabs';
import { CodeEditor } from "./CodeEditor";
import { CodeOutput } from "./CodeOutput";



 export function CodeRunner() {
   // States
   const [files, setFiles] = useState<Record<string, string>>({
    'main.py': '# main.py\nfrom utils import greet\ngreet("World")',
    'utils.py': '# utils.py\ndef greet(name):\n    print(f"Hello, {name}!")'
   });
   const [activeFile, setActiveFile] = useState<string>('main.py');
   const [output, setOutput] = useState<string>('Output will be displayed here');
   const [pyodide, setPyodide] = useState<any>(null);

    useEffect(() => {
        async function loadPyodide() {
            const pyodideInstance = await window.loadPyodide({ 
                indexURL: "https://cdn.jsdelivr.net/pyodide/v0.28.1/full/",
                stdout: (output: string) => {
                    setOutput(prev => prev + output + '\n');
                },
                stderr: (error: string) => {
                    setOutput(prev => prev + `Error: ${error}\n`);
                }
            });
            pyodideInstance.FS.mkdir('/project');
            pyodideInstance.FS.mount(pyodideInstance.FS.filesystems.IDBFS, {}, '/project');
            setPyodide(pyodideInstance);
        }
        loadPyodide();
    }, []);

  async function runCode() {
    if (!pyodide) {
      setOutput("Pyodide not loaded yet");
      return;
    }

    setOutput("Running...\n");

    try {
      // 1. Write all files to virtual filesystem
      Object.entries(files).forEach(([filename, content]) => {
        pyodide.FS.writeFile(`/project/${filename}`, content);
      });

      // 2. Clear ALL non-essential modules
      await pyodide.runPythonAsync(`
        import sys
        import importlib
        
        # Preserve these critical modules
        keep_modules = {
            'sys', 'builtins', '_pyodide_core', 
            '_codecs', 'io', 'importlib'
        }
        
        # Clear everything else
        for module in list(sys.modules.keys()):
            if module not in keep_modules and not module.startswith('_'):
                del sys.modules[module]
        
        importlib.invalidate_caches()
      `);

      // 3. Execute the active file
      const result = await pyodide.runPythonAsync(`
        import sys
        sys.path.append('/project')
        
        try:
            with open('/project/${activeFile}') as f:
                exec(f.read(), {'__name__': '__main__'})
        except Exception as e:
            import traceback
            traceback.print_exc()
            raise
      `);

      // 4. Handle output and persistence
      setOutput(prev => result !== undefined ? prev + `\nReturn: ${result}` : prev);
      await pyodide.FS.syncfs();

    } catch (error) {
      setOutput(prev => prev + `\nError:\n${error}`);
    }
  }

  return (
    <div>
      <RunButton onRun={runCode} />
      <FileTabs 
        files={files} 
        activeFile={activeFile} 
        setActiveFile={setActiveFile}
        setFiles={setFiles}
      />
      <CodeEditor 
        code={files[activeFile]} 
        setCode={(content) => setFiles(prev => ({ ...prev, [activeFile]: content }))} />

      <CodeOutput output={output} />
    </div>
  );
}