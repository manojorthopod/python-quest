// Python execution using Pyodide (WebAssembly Python)
let pyodide = null;
let isLoading = false;
let loadPromise = null;

export async function loadPyodide() {
  if (pyodide) return pyodide;
  if (loadPromise) return loadPromise;

  isLoading = true;
  loadPromise = (async () => {
    // Load Pyodide from CDN
    const { loadPyodide: load } = await import('https://cdn.jsdelivr.net/pyodide/v0.24.1/full/pyodide.mjs');
    pyodide = await load({
      indexURL: 'https://cdn.jsdelivr.net/pyodide/v0.24.1/full/',
    });
    isLoading = false;
    return pyodide;
  })();

  return loadPromise;
}

export async function runPython(code, timeout = 5000) {
  try {
    const py = await loadPyodide();

    // Capture stdout
    py.runPython(`
import sys
from io import StringIO
sys.stdout = StringIO()
sys.stderr = StringIO()
    `);

    // Run with timeout protection
    const timeoutPromise = new Promise((_, reject) => {
      setTimeout(() => reject(new Error('Code took too long to run! Check for infinite loops.')), timeout);
    });

    const runPromise = (async () => {
      try {
        await py.runPythonAsync(code);
        const stdout = py.runPython('sys.stdout.getvalue()');
        const stderr = py.runPython('sys.stderr.getvalue()');

        // Reset stdout/stderr
        py.runPython(`
sys.stdout = StringIO()
sys.stderr = StringIO()
        `);

        return {
          success: true,
          output: stdout,
          error: stderr || null,
        };
      } catch (err) {
        return {
          success: false,
          output: '',
          error: makeFriendlyError(err.message),
        };
      }
    })();

    return await Promise.race([runPromise, timeoutPromise]);
  } catch (err) {
    return {
      success: false,
      output: '',
      error: makeFriendlyError(err.message),
    };
  }
}

// Convert scary Python errors into kid-friendly messages
function makeFriendlyError(error) {
  if (error.includes('SyntaxError')) {
    if (error.includes('EOL while scanning string')) {
      return "Oops! Looks like you forgot to close a quote (\"). Make sure every quote has a matching one!";
    }
    if (error.includes('unexpected EOF')) {
      return "Hmm, something's missing at the end. Did you forget to close a parenthesis or bracket?";
    }
    if (error.includes('invalid syntax')) {
      return "There's a small typo somewhere. Check your spelling and make sure everything looks right!";
    }
    return "There's a small mistake in how the code is written. Double-check your spelling and punctuation!";
  }

  if (error.includes('NameError')) {
    const match = error.match(/name '(\w+)' is not defined/);
    if (match) {
      return `Python doesn't know what "${match[1]}" means yet. Did you spell it correctly? Or maybe you need to create it first!`;
    }
    return "Python found a word it doesn't recognize. Check your spelling!";
  }

  if (error.includes('TypeError')) {
    if (error.includes('cannot be interpreted as an integer')) {
      return "Python expected a number here, but got something else. Make sure you're using numbers where needed!";
    }
    return "Python got confused about what type of thing you gave it. Check that you're using the right types!";
  }

  if (error.includes('IndentationError')) {
    return "Python is picky about spaces at the start of lines. Make sure your code lines up correctly!";
  }

  if (error.includes('took too long')) {
    return error;
  }

  // Default friendly message
  return `Something went wrong: ${error.split('\n').pop()}`;
}

export function isLoadingPyodide() {
  return isLoading;
}
