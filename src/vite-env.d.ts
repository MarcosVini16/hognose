/// <reference types="vite/client" />

interface Window {
    loadPyodide (options: { 
        indexURL: string; 
        stdout?: (output: string) => void;
        stderr?: (error: string) => void;
    }) : Promise<any>;
}