import React, { useState } from 'react'
import { getSelectedText, insertTextAtSelection, showNotification } from '../utils/wordHelpers'

const TextSummarizer = () => {
  const [loading, setLoading] = useState(false)
  const [length, setLength] = useState('medium')

  const handleSummarize = async () => {
    setLoading(true)
    try {
      // Get selected text from Word (or mock in development)
      const text = await getSelectedText()
      
      if (!text.trim()) {
        showNotification('Please select some text in Word first', 'error')
        return
      }
      
      // For now, create a simple mock summary
      const sentences = text.split('. ').filter(s => s.trim())
      const summaryLength = length === 'brief' ? 1 : length === 'medium' ? 2 : 3
      const summary = sentences.slice(0, summaryLength).join('. ') + '.'
      
      // Insert back into Word (or log in development)
      await insertTextAtSelection(summary)
      
      showNotification(`✅ Summary generated (${length})`)
    } catch (error) {
      console.error('Error:', error)
      showNotification('❌ Error generating summary', 'error')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="space-y-4">
      <h2 className="text-xl font-bold text-gray-800 mb-4">Generate Summary</h2>
      
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Summary Length:
        </label>
        <div className="flex gap-2">
          {['brief', 'medium', 'detailed'].map((option) => (
            <button
              key={option}
              onClick={() => setLength(option)}
              disabled={loading}
              className={`flex-1 py-2 rounded-lg ${length === option ? 'bg-blue-100 text-blue-700 border border-blue-300' : 'bg-gray-100 text-gray-700'} disabled:opacity-50`}
            >
              {option.charAt(0).toUpperCase() + option.slice(1)}
            </button>
          ))}
        </div>
      </div>

      <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
        <p className="text-yellow-800 text-sm">
          💡 <strong>How it works:</strong> Select text in Word, then click below. 
          {typeof Office === 'undefined' && ' (Development mode: Using mock text)'}
        </p>
      </div>

      <button
        onClick={handleSummarize}
        disabled={loading}
        className="w-full py-3 bg-green-600 text-white rounded-lg font-medium hover:bg-green-700 transition disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {loading ? (
          <span className="flex items-center justify-center">
            <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
            Processing...
          </span>
        ) : (
          'Generate AI Summary'
        )}
      </button>
      
      {typeof Office === 'undefined' && (
        <div className="text-xs text-gray-500 text-center mt-2">
          ⚡ Development mode - Works without Word
        </div>
      )}
    </div>
  )
}

export default TextSummarizer