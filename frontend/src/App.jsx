import { useState } from 'react'
import TextToVoice from './components/TextToVoice'
import VoiceToText from './components/VoiceToText'
import AboutApp from './components/AboutApp'

function App() {
  const [activeTab, setActiveTab] = useState('voice-to-text')

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <div className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold text-center text-indigo-900 mb-8">
          🧠 VoxaAI
        </h1>
        
        {/* Navigation Tabs */}
        <div className="flex justify-center mb-8">
          <div className="bg-white rounded-lg shadow-lg p-2 flex gap-2">
            <button
              onClick={() => setActiveTab('voice-to-text')}
              className={`px-6 py-3 rounded-lg font-medium transition-all ${
                activeTab === 'voice-to-text'
                  ? 'bg-indigo-500 text-white shadow-md'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              🎤 Voice to Text
            </button>
            <button
              onClick={() => setActiveTab('text-to-voice')}
              className={`px-6 py-3 rounded-lg font-medium transition-all ${
                activeTab === 'text-to-voice'
                  ? 'bg-indigo-500 text-white shadow-md'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              🔊 Text to Voice
            </button>
            <button
              onClick={() => setActiveTab('about')}
              className={`px-6 py-3 rounded-lg font-medium transition-all ${
                activeTab === 'about'
                  ? 'bg-indigo-500 text-white shadow-md'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              ℹ️ About
            </button>
          </div>
        </div>

        {/* Content */}
        <div className="max-w-3xl mx-auto">
          {activeTab === 'voice-to-text' && <VoiceToText />}
          {activeTab === 'text-to-voice' && <TextToVoice />}
          {activeTab === 'about' && <AboutApp />}
        </div>
      </div>
    </div>
  )
}

export default App
