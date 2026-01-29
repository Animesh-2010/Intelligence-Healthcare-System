import { useState } from 'react'
import { Search, ShoppingCart } from 'lucide-react'

const DrugRecommendation = () => {
  const [selectedMedicine, setSelectedMedicine] = useState('')
  const [recommendations, setRecommendations] = useState<string[]>([])
  const [loading, setLoading] = useState(false)

  // Mock medicines list
  const medicinesList = [
    'Aspirin', 'Ibuprofen', 'Paracetamol', 'Amoxicillin',
    'Ciprofloxacin', 'Metformin', 'Lisinopril', 'Atorvastatin'
  ];

  const handleRecommend = async () => {
    if (!selectedMedicine) return;

    setLoading(true);
    try {
      // Call your backend API here
      // const response = await drugRecommendationAPI.recommend(selectedMedicine);
      // setRecommendations(response.data.recommendations);

      // Mock response
      setRecommendations([
        'Naproxen',
        'Acetaminophen',
        'Meloxicam',
        'Celecoxib',
        'Indomethacin'
      ]);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-dark-bg py-12">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold mb-4 glow">
            <span className="gradient-text">💊 Drug Recommendation</span>
          </h1>
          <p className="text-light-text text-lg">
            Discover similar and recommended alternatives for medicines
          </p>
        </div>

        {/* Search Section */}
        <div className="bg-section-bg rounded-xl p-8 border border-border-color mb-8">
          <h2 className="text-2xl font-semibold mb-6">Find Similar Drugs</h2>
          
          <div className="grid md:grid-cols-3 gap-4 mb-6">
            <div className="md:col-span-2">
              <label className="block text-sm font-medium mb-2">Select a Medicine</label>
              <select
                value={selectedMedicine}
                onChange={(e) => setSelectedMedicine(e.target.value)}
                className="w-full bg-dark-bg border border-border-color rounded-lg p-3 text-light-text focus:outline-none focus:border-primary"
              >
                <option value="">Choose a medicine...</option>
                {medicinesList.map((medicine) => (
                  <option key={medicine} value={medicine}>
                    {medicine}
                  </option>
                ))}
              </select>
            </div>
            <div className="flex items-end">
              <button
                onClick={handleRecommend}
                disabled={loading || !selectedMedicine}
                className="w-full bg-primary text-dark-bg font-semibold py-3 rounded-lg hover:bg-primary/90 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
              >
                <Search size={20} />
                {loading ? 'Loading...' : 'Find Similar'}
              </button>
            </div>
          </div>

          {selectedMedicine && (
            <div className="bg-dark-bg rounded-lg p-4 border border-border-color">
              <p className="text-sm text-gray-400">
                <strong>Selected Medicine:</strong> {selectedMedicine}
              </p>
              <p className="text-xs text-gray-500 mt-2">
                Showing similar drugs with comparable therapeutic effects
              </p>
            </div>
          )}
        </div>

        {/* Recommendations Grid */}
        {recommendations.length > 0 && (
          <div>
            <h3 className="text-2xl font-semibold mb-6">📌 Recommended Alternatives</h3>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
              {recommendations.map((drug, index) => (
                <div key={index} className="bg-section-bg rounded-lg border border-border-color hover-lift overflow-hidden">
                  <div className="p-6">
                    <h4 className="text-lg font-semibold text-light-text mb-3">{drug}</h4>
                    <p className="text-sm text-gray-400 mb-4">
                      Similar drug with comparable therapeutic effects
                    </p>
                    <a
                      href={`https://pharmeasy.in/search/all?name=${drug}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg transition-colors text-sm font-medium"
                    >
                      <ShoppingCart size={16} />
                      Buy Medicine
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {!recommendations.length && selectedMedicine && !loading && (
          <div className="text-center text-gray-400 py-12">
            <p>Click "Find Similar" to get recommendations</p>
          </div>
        )}

        {!selectedMedicine && (
          <div className="text-center text-gray-400 py-12">
            <p>Select a medicine above to find similar alternatives</p>
          </div>
        )}
      </div>
    </div>
  )
}

export default DrugRecommendation
