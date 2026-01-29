import { useState } from 'react'
import { Search, AlertCircle, CheckCircle } from 'lucide-react'
import { diseasePredictionAPI } from '../services/api'

const DiseasePrediction = () => {
  const [symptoms, setSymptoms] = useState('')
  const [prediction, setPrediction] = useState<any>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const handlePredict = async () => {
    if (!symptoms.trim()) {
      setError('Please enter at least one symptom');
      return;
    }

    setLoading(true);
    setError('');
    setPrediction(null);

    try {
      const symptomList = symptoms
        .split(',')
        .map((s) => s.trim().toLowerCase())
        .filter(Boolean);

      const response = await diseasePredictionAPI.predict(symptomList);
      setPrediction(response.data);
    } catch (err: any) {
      const backendMessage = err?.response?.data?.detail || err?.message;
      setError(backendMessage || 'Failed to predict disease. Please try again.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-dark-bg py-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold mb-4 glow">
            <span className="gradient-text">🩺 Disease Prediction</span>
          </h1>
          <p className="text-light-text text-lg">
            Analyze your symptoms to predict potential diseases using AI
          </p>
        </div>

        {/* Input Section */}
        <div className="bg-section-bg rounded-xl p-8 border border-border-color mb-8">
          <h2 className="text-2xl font-semibold mb-6">Enter Your Symptoms</h2>
          <p className="text-light-text mb-4">
            Provide as many symptoms as possible separated by commas for better accuracy.
          </p>
          
          <textarea
            value={symptoms}
            onChange={(e) => setSymptoms(e.target.value)}
            placeholder="e.g., headache, fever, cough, fatigue"
            className="w-full bg-dark-bg border border-border-color rounded-lg p-4 text-light-text placeholder-gray-500 focus:outline-none focus:border-primary mb-6"
            rows={4}
          />

          <button
            onClick={handlePredict}
            disabled={loading}
            className="w-full bg-primary text-dark-bg font-semibold py-3 rounded-lg hover:bg-primary/90 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
          >
            <Search size={20} />
            {loading ? 'Analyzing...' : 'Predict Disease'}
          </button>
        </div>

        {/* Error Message */}
        {error && (
          <div className="bg-red-900/20 border border-red-500 rounded-lg p-4 mb-8 flex items-start gap-3">
            <AlertCircle className="text-red-500 flex-shrink-0 mt-1" size={20} />
            <p className="text-red-200">{error}</p>
          </div>
        )}

        {/* Prediction Result */}
        {prediction && (
          <div className="space-y-6">
            {/* Disease Card */}
            <div className="bg-section-bg rounded-xl p-8 border border-border-color border-green-500/30">
              <div className="flex items-start gap-4 mb-6">
                <CheckCircle className="text-green-500 flex-shrink-0" size={32} />
                <div>
                  <h3 className="text-sm text-gray-400 mb-1">PREDICTED DISEASE</h3>
                  <h2 className="text-3xl font-bold text-light-text">{prediction.disease}</h2>
                  <p className="text-primary mt-2">Confidence: {(prediction.confidence * 100).toFixed(1)}%</p>
                </div>
              </div>

              <div className="space-y-4 border-t border-border-color pt-6">
                <div>
                  <h4 className="font-semibold text-light-text mb-2">📋 Description</h4>
                  <p className="text-gray-300">{prediction.description}</p>
                </div>

                <div>
                  <h4 className="font-semibold text-light-text mb-2">⚠️ Precautions</h4>
                  <div className="flex flex-wrap gap-2">
                    {prediction.precautions.map((p: string, i: number) => (
                      <span key={i} className="bg-primary/20 text-primary px-3 py-1 rounded-full text-sm">
                        {p}
                      </span>
                    ))}
                  </div>
                </div>

                <div>
                  <h4 className="font-semibold text-light-text mb-2">💊 Medications</h4>
                  <div className="flex flex-wrap gap-2">
                    {prediction.medications.map((m: string, i: number) => (
                      <span key={i} className="bg-blue-900/30 text-blue-300 px-3 py-1 rounded-full text-sm">
                        {m}
                      </span>
                    ))}
                  </div>
                </div>

                <div>
                  <h4 className="font-semibold text-light-text mb-2">🥗 Recommended Diet</h4>
                  <div className="flex flex-wrap gap-2">
                    {prediction.diet.map((d: string, i: number) => (
                      <span key={i} className="bg-green-900/30 text-green-300 px-3 py-1 rounded-full text-sm">
                        {d}
                      </span>
                    ))}
                  </div>
                </div>

                <div>
                  <h4 className="font-semibold text-light-text mb-2">🏃 Workout</h4>
                  <p className="text-gray-300">{prediction.workout}</p>
                </div>
              </div>
            </div>

            {/* Disclaimer */}
            <div className="bg-yellow-900/20 border border-yellow-600/30 rounded-lg p-4">
              <p className="text-yellow-200 text-sm">
                ⚠️ <strong>Disclaimer:</strong> This prediction is based on AI analysis and should not be considered as medical advice. Please consult a healthcare professional for accurate diagnosis and treatment.
              </p>
            </div>
          </div>
        )}

        {!prediction && !loading && (
          <div className="text-center text-gray-400">
            <p>Enter your symptoms above and click "Predict Disease" to get started</p>
          </div>
        )}
      </div>
    </div>
  )
}

export default DiseasePrediction
