import { useState } from 'react'
import { Heart, AlertCircle } from 'lucide-react'

const HeartDisease = () => {
  const [formData, setFormData] = useState({
    age: '',
    gender: 'male',
    generalHealth: 'good',
    physicalActivity: 'no',
    smoking: 'never',
    alcoholDrinking: 'no',
    heartAttack: 'no',
    stroke: 'no',
    diabetes: 'no',
    bmi: '',
  })

  const [risk, setRisk] = useState<any>(null)
  const [loading, setLoading] = useState(false)

  const handleChange = (e: React.ChangeEvent<HTMLSelectElement | HTMLInputElement>) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
  }

  const handleAssess = async () => {
    if (!formData.age || !formData.bmi) {
      alert('Please fill in all required fields');
      return;
    }

    setLoading(true);
    try {
      // Call your backend API here
      // const response = await heartDiseaseAPI.assess(formData);
      // setRisk(response.data);

      // Mock response
      const riskScore = Math.random() * 100;
      setRisk({
        riskPercentage: riskScore.toFixed(1),
        riskLevel: riskScore > 70 ? 'High' : riskScore > 40 ? 'Moderate' : 'Low',
        recommendations: [
          'Maintain a healthy diet rich in fruits and vegetables',
          'Exercise regularly (at least 150 minutes per week)',
          'Avoid smoking and excessive alcohol consumption',
          'Monitor your blood pressure regularly',
          'Manage stress through meditation or yoga',
          'Get adequate sleep (7-9 hours per night)',
        ]
      });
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
            <span className="gradient-text">❤️ Heart Disease Risk Assessment</span>
          </h1>
          <p className="text-light-text text-lg">
            Assess your heart health and receive personalized recommendations
          </p>
        </div>

        {/* Form Section */}
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Form */}
          <div className="lg:col-span-2">
            <div className="bg-section-bg rounded-xl p-8 border border-border-color">
              <h2 className="text-2xl font-semibold mb-6">Your Health Information</h2>
              
              <div className="space-y-6">
                {/* Demographics */}
                <div>
                  <h3 className="text-lg font-semibold mb-4 text-primary">Demographics</h3>
                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium mb-2">Age</label>
                      <input
                        type="number"
                        name="age"
                        min="1"
                        max="120"
                        value={formData.age}
                        onChange={handleChange}
                        placeholder="Enter your age"
                        className="w-full bg-dark-bg border border-border-color rounded-lg p-3 text-light-text focus:outline-none focus:border-primary"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-2">Gender</label>
                      <select
                        name="gender"
                        value={formData.gender}
                        onChange={handleChange}
                        className="w-full bg-dark-bg border border-border-color rounded-lg p-3 text-light-text focus:outline-none focus:border-primary"
                      >
                        <option value="male">Male</option>
                        <option value="female">Female</option>
                      </select>
                    </div>
                  </div>
                </div>

                {/* Health Status */}
                <div>
                  <h3 className="text-lg font-semibold mb-4 text-primary">Health Status</h3>
                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium mb-2">General Health</label>
                      <select
                        name="generalHealth"
                        value={formData.generalHealth}
                        onChange={handleChange}
                        className="w-full bg-dark-bg border border-border-color rounded-lg p-3 text-light-text focus:outline-none focus:border-primary"
                      >
                        <option value="excellent">Excellent</option>
                        <option value="very good">Very Good</option>
                        <option value="good">Good</option>
                        <option value="fair">Fair</option>
                        <option value="poor">Poor</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-2">BMI</label>
                      <input
                        type="number"
                        name="bmi"
                        step="0.1"
                        min="10"
                        max="100"
                        value={formData.bmi}
                        onChange={handleChange}
                        placeholder="Enter your BMI"
                        className="w-full bg-dark-bg border border-border-color rounded-lg p-3 text-light-text focus:outline-none focus:border-primary"
                      />
                    </div>
                  </div>
                </div>

                {/* Lifestyle */}
                <div>
                  <h3 className="text-lg font-semibold mb-4 text-primary">Lifestyle</h3>
                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium mb-2">Physical Activity</label>
                      <select
                        name="physicalActivity"
                        value={formData.physicalActivity}
                        onChange={handleChange}
                        className="w-full bg-dark-bg border border-border-color rounded-lg p-3 text-light-text focus:outline-none focus:border-primary"
                      >
                        <option value="yes">Yes</option>
                        <option value="no">No</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-2">Smoking Status</label>
                      <select
                        name="smoking"
                        value={formData.smoking}
                        onChange={handleChange}
                        className="w-full bg-dark-bg border border-border-color rounded-lg p-3 text-light-text focus:outline-none focus:border-primary"
                      >
                        <option value="never">Never</option>
                        <option value="former">Former</option>
                        <option value="current">Current</option>
                      </select>
                    </div>
                  </div>
                </div>

                {/* Medical History */}
                <div>
                  <h3 className="text-lg font-semibold mb-4 text-primary">Medical History</h3>
                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium mb-2">Heart Attack History</label>
                      <select
                        name="heartAttack"
                        value={formData.heartAttack}
                        onChange={handleChange}
                        className="w-full bg-dark-bg border border-border-color rounded-lg p-3 text-light-text focus:outline-none focus:border-primary"
                      >
                        <option value="yes">Yes</option>
                        <option value="no">No</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-2">Stroke History</label>
                      <select
                        name="stroke"
                        value={formData.stroke}
                        onChange={handleChange}
                        className="w-full bg-dark-bg border border-border-color rounded-lg p-3 text-light-text focus:outline-none focus:border-primary"
                      >
                        <option value="yes">Yes</option>
                        <option value="no">No</option>
                      </select>
                    </div>
                  </div>
                </div>

                <button
                  onClick={handleAssess}
                  disabled={loading}
                  className="w-full bg-primary text-dark-bg font-semibold py-3 rounded-lg hover:bg-primary/90 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {loading ? 'Assessing...' : 'Assess Risk'}
                </button>
              </div>
            </div>
          </div>

          {/* Risk Result */}
          {risk && (
            <div className="lg:col-span-1">
              <div className="bg-section-bg rounded-xl p-8 border border-border-color sticky top-24">
                <div className="text-center mb-6">
                  <Heart className="w-12 h-12 text-red-500 mx-auto mb-4" />
                  <h3 className="text-xl font-semibold mb-2">Your Risk Score</h3>
                </div>

                <div className={`text-center p-6 rounded-lg mb-6 ${
                  risk.riskLevel === 'High' ? 'bg-red-900/30 border border-red-500' :
                  risk.riskLevel === 'Moderate' ? 'bg-yellow-900/30 border border-yellow-500' :
                  'bg-green-900/30 border border-green-500'
                }`}>
                  <p className={`text-4xl font-bold ${
                    risk.riskLevel === 'High' ? 'text-red-400' :
                    risk.riskLevel === 'Moderate' ? 'text-yellow-400' :
                    'text-green-400'
                  }`}>
                    {risk.riskPercentage}%
                  </p>
                  <p className={`text-sm font-semibold mt-2 ${
                    risk.riskLevel === 'High' ? 'text-red-300' :
                    risk.riskLevel === 'Moderate' ? 'text-yellow-300' :
                    'text-green-300'
                  }`}>
                    {risk.riskLevel} Risk
                  </p>
                </div>

                <div className="bg-blue-900/20 border border-blue-500/30 rounded-lg p-4">
                  <p className="text-blue-200 text-sm">
                    <AlertCircle className="inline mr-2" size={16} />
                    Consult with a healthcare professional for personalized advice.
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Recommendations */}
        {risk && (
          <div className="mt-8 bg-section-bg rounded-xl p-8 border border-border-color">
            <h3 className="text-2xl font-semibold mb-6">💡 Recommendations</h3>
            <div className="grid md:grid-cols-2 gap-4">
              {risk.recommendations.map((rec: string, index: number) => (
                <div key={index} className="flex gap-3">
                  <div className="text-primary text-xl flex-shrink-0">✓</div>
                  <p className="text-light-text text-sm">{rec}</p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default HeartDisease
