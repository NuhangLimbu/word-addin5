import React, { useState } from 'react'
import TemplateFiller from './TemplateFiller'
import TextSummarizer from './TextSummarizer'
import AutoCorrector from './AutoCorrector'

const WordAutomater = () => {
  const [activeTab, setActiveTab] = useState('template')

  return (
    <div className="max-w-2xl mx-auto bg-white rounded-xl shadow-lg p-6">
      {/* Header */}
      <div className="text-center mb-8">
        <h1 className="text-3xl font-bold text-gray-800 mb-2">
          ✨ Word Automator
        </h1>
        <p className="text-gray-600">
          One-click automation for repetitive writing tasks
        </p>
      </div>

      {/* Tab Navigation */}
      <div className="flex border-b mb-6">
        <button
          className={`flex-1 py-3 font-medium ${activeTab === 'template' ? 'text-blue-600 border-b-2 border-blue-600' : 'text-gray-500'}`}
          onClick={() => setActiveTab('template')}
        >
          📄 Fill Template
        </button>
        <button
          className={`flex-1 py-3 font-medium ${activeTab === 'summary' ? 'text-blue-600 border-b-2 border-blue-600' : 'text-gray-500'}`}
          onClick={() => setActiveTab('summary')}
        >
          📝 Summarize
        </button>
        <button
          className={`flex-1 py-3 font-medium ${activeTab === 'correct' ? 'text-blue-600 border-b-2 border-blue-600' : 'text-gray-500'}`}
          onClick={() => setActiveTab('correct')}
        >
          ✨ Auto-Correct
        </button>
      </div>

      {/* Tab Content */}
      <div className="min-h-[400px]">
        {activeTab === 'template' && <TemplateFiller />}
        {activeTab === 'summary' && <TextSummarizer />}
        {activeTab === 'correct' && <AutoCorrector />}
      </div>

      {/* Footer */}
      <div className="mt-8 pt-6 border-t text-center text-gray-500 text-sm">
        <p>Select text in Word, then click any action above</p>
      </div>
    </div>
  )
}

export default WordAutomater