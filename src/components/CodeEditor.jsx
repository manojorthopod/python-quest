import CodeMirror from '@uiw/react-codemirror';
import { python } from '@codemirror/lang-python';

export default function CodeEditor({ code, onChange, disabled }) {
  return (
    <div className="rounded-xl overflow-hidden border-4 border-indigo-300 shadow-lg">
      <div className="bg-gray-800 px-4 py-2 flex items-center gap-2">
        <div className="w-3 h-3 rounded-full bg-red-500"></div>
        <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
        <div className="w-3 h-3 rounded-full bg-green-500"></div>
        <span className="ml-2 text-gray-400 text-sm font-mono">your_code.py</span>
      </div>
      <CodeMirror
        value={code}
        height="200px"
        theme="dark"
        extensions={[python()]}
        onChange={onChange}
        editable={!disabled}
        basicSetup={{
          lineNumbers: true,
          highlightActiveLineGutter: true,
          highlightActiveLine: true,
          foldGutter: false,
          dropCursor: true,
          allowMultipleSelections: false,
          indentOnInput: true,
          bracketMatching: true,
          closeBrackets: true,
          autocompletion: false,
          rectangularSelection: false,
          crosshairCursor: false,
          highlightSelectionMatches: false,
        }}
        className="text-lg"
      />
    </div>
  );
}
