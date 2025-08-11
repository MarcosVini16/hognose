// components/pyodide/FileTabs.tsx
import './tabs.css'
import type { Dispatch, SetStateAction } from 'react';
import { Tab } from './Tab';

interface FileTabsProps {
  files: Record<string, string>;
  activeFile: string;
  setActiveFile: Dispatch<SetStateAction<string>>;
  setFiles: Dispatch<SetStateAction<Record<string, string>>>;
}

export function FileTabs({ files, activeFile, setActiveFile, setFiles }: FileTabsProps) {
  const createNewFile = () => {
        // Get all existing numbers from filenames
        const existingNumbers = Object.keys(files).map(name => {
            const match = name.match(/script_(\d+)\.py/);
            return match ? parseInt(match[1]) : 0;
        });

        // Find the first available number
        let newNumber = 1;
        while (existingNumbers.includes(newNumber)) {
            newNumber++;
        }

        const newFilename = `script_${newNumber}.py`;
        setFiles(prev => ({
            ...prev,
            [newFilename]: `# ${newFilename}\n# Your Python code here`
        }));
        setActiveFile(newFilename);
    };


  const deleteFile = (filename: string) => {
    if (Object.keys(files).length <= 1) return; // Prevent deleting last file
    
    setFiles(prev => {
      const newFiles = { ...prev };
      delete newFiles[filename];
      return newFiles;
    });
    
    // Switch to another file if deleting current active
    if (activeFile === filename) {
      setActiveFile(Object.keys(files).find(f => f !== filename)!);
    }
  };

  return (
    <div className="file-tabs">
      {Object.keys(files).map(filename => (
        <Tab
          key={filename}
          name={filename}
          isActive={activeFile === filename}
          onClick={() => setActiveFile(filename)}
          onClose={() => deleteFile(filename)}
          showClose={Object.keys(files).length > 1}
        />
      ))}
      
      <button className="new-file-btn" onClick={createNewFile}>
        +
      </button>
    </div>
  );
}