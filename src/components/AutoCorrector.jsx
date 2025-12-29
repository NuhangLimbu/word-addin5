import React, { useState } from 'react'

const AutoCorrector = () => {
  const [rules, setRules] = useState({
    fixPassiveVoice: true,
    simplifyLanguage: true,
    improveTone: true,
    checkGrammar: true
  })

  const handleAutoCorrect = () => {
    alert('Applying smart corrections... (This would use AI rules)')
  }

  return (
    <div className="space-y-4">
      <h2 className="text-xl font-bold text-gray-800 mb-4">Smart Auto-Correct</h2>
      
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-3">
          Select correction rules:
        </label>
        <div className="space-y-2">
          {Object.entries(rules).map(([key, value]) => (
            <label key={key} className="flex items-center space-x-3 cursor-pointer">
              <input
                type="checkbox"
                checked={value}
                onChange={() => setRules({...rules, [key]: !value})}
                className="w-4 h-4 text-blue-600 rounded"
              />
              <span className="text-gray-700">
                {key === 'fixPassiveVoice' && 'Fix passive voice'}
                {key === 'simplifyLanguage' && 'Simplify complex language'}
                {key === 'improveTone' && 'Improve professional tone'}
                {key === 'checkGrammar' && 'Check advanced grammar'}
              </span>
            </label>
          ))}
        </div>
      </div>

      <div className="bg-purple-50 border border-purple-200 rounded-lg p-4">
        <p className="text-purple-800 text-sm">
          ⚡ <strong>Beyond basic spell check:</strong> Applies your brand's 
          style guide and improves writing quality.
        </p>
      </div>

      <button
        onClick={handleAutoCorrect}
        className="w-full py-3 bg-purple-600 text-white rounded-lg font-medium hover:bg-purple-700 transition"
      >
        Apply Smart Corrections
      </button>
    </div>
  )
}

export default AutoCorrector