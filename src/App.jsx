import { useState } from 'react'
import './App.css'
import { explainLogic, exampleLogics } from './logicParser'

function App() {
  const [logicInput, setLogicInput] = useState('')
  const [explanation, setExplanation] = useState('')

  const handleExplain = () => {
    const result = explainLogic(logicInput)
    setExplanation(result)
  }

  const handleExampleClick = (exampleLogic) => {
    setLogicInput(exampleLogic)
    const result = explainLogic(exampleLogic)
    setExplanation(result)
  }

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) {
      handleExplain()
    }
  }

  return (
    <div className="container">
      <header className="header">
        <h1>🔍 TIBCO Logic Explainer</h1>
        <p className="subtitle">Translate technical TIBCO logic into plain English</p>
      </header>

      <main className="main-content">
        <div className="input-section">
          <h2>Enter TIBCO Logic</h2>
          <textarea
            value={logicInput}
            onChange={(e) => setLogicInput(e.target.value)}
            onKeyDown={handleKeyPress}
            placeholder="Example: if submitter>0 then subscriber count=2"
            rows="6"
            className="logic-input"
          />
          <button onClick={handleExplain} className="btn-primary">
            Explain Logic
          </button>
          <p className="hint">Tip: Press Ctrl+Enter (or Cmd+Enter) to explain</p>
        </div>

        <div className="output-section">
          <h2>Plain English Explanation</h2>
          <div className="explanation-box">
            {explanation ? (
              <div className="explanation-content">
                {explanation.split('\n').map((line, index) => (
                  <p key={index} className={line.startsWith('**') ? 'bold-line' : ''}>
                    {line.replace(/\*\*/g, '')}
                  </p>
                ))}
              </div>
            ) : (
              <p className="placeholder">Your explanation will appear here...</p>
            )}
          </div>
        </div>

        <div className="examples-section">
          <h3>Try These Examples:</h3>
          <div className="examples-grid">
            {exampleLogics.map((example, index) => (
              <button
                key={index}
                className="example-btn"
                onClick={() => handleExampleClick(example.logic)}
              >
                <span className="example-title">{example.title}</span>
                <span className="example-desc">{example.description}</span>
              </button>
            ))}
          </div>
        </div>
      </main>

      <footer className="footer">
        <p>Built to help non-technical users understand TIBCO business logic</p>
      </footer>
    </div>
  )
}

export default App
