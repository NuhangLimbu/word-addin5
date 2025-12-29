import React, { useState } from 'react'

const TemplateFiller = () => {
  const [jsonData, setJsonData] = useState(`{
  "name": "John Doe",
  "company": "Acme Corp",
  "date": "2024-01-15",
  "amount": "$10,000"
}`)

  const handleFillTemplate = () => {
    alert('Template filled with JSON data! (This would connect to Word)')
  }

  return (
    <div className="space-y-4">
      <h2 className="text-xl font-bold text-gray-800 mb-4">Fill Template with Data</h2>
      
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Paste your JSON data:
        </label>
        <textarea
          value={jsonData}
          onChange={(e) => setJsonData(e.target.value)}
          rows="6"
          className="w-full p-3 border border-gray-300 rounded-lg font-mono text-sm"
          placeholder='{"key": "value"}'
        />
        <p className="text-sm text-gray-500 mt-2">
          Use {"{{key}}"} placeholders in your Word template
        </p>
      </div>

      <button
        onClick={handleFillTemplate}
        className="w-full py-3 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition"
      >
        Fill Template in Word
      </button>
    </div>
  )
}

export default TemplateFiller