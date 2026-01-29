import { Link } from 'react-router-dom'
import { Activity, Pill, Heart, MessageCircle } from 'lucide-react'

const Home = () => {
  const features = [
    {
      icon: <Activity className="w-8 h-8" />,
      title: 'Disease Prediction',
      description: 'Analyze symptoms and predict possible diseases using advanced AI models.',
      path: '/disease-prediction',
    },
    {
      icon: <Pill className="w-8 h-8" />,
      title: 'Drug Recommendation',
      description: 'Get AI-powered medication suggestions based on medical history.',
      path: '/drug-recommendation',
    },
    {
      icon: <Heart className="w-8 h-8" />,
      title: 'Heart Disease Risk',
      description: 'Assess your heart health and receive personalized risk analysis.',
      path: '/heart-disease',
    },
    {
      icon: <MessageCircle className="w-8 h-8" />,
      title: 'Medical Chatbot',
      description: 'Chat with AI-powered assistant for health insights and recommendations.',
      path: '/medibot',
    },
  ]

  return (
    <div className="min-h-screen bg-dark-bg">
      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center">
          <h1 className="text-5xl md:text-6xl font-bold mb-4 glow">
            <span className="gradient-text">AI-Powered</span> Healthcare
          </h1>
          <p className="text-xl text-light-text mb-8 max-w-2xl mx-auto">
            Transforming healthcare with AI-driven predictions, insights, and personalized recommendations
          </p>
          <Link
            to="/disease-prediction"
            className="inline-block bg-primary text-dark-bg px-8 py-3 rounded-lg font-semibold hover:bg-primary/90 transition-all duration-200 hover-lift"
          >
            Get Started
          </Link>
        </div>
      </section>

      {/* Features Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <h2 className="text-4xl font-bold text-center mb-12">✨ Features</h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => (
            <Link
              key={index}
              to={feature.path}
              className="group"
            >
              <div className="bg-section-bg p-6 rounded-xl border border-border-color hover-lift cursor-pointer">
                <div className="text-primary mb-4">{feature.icon}</div>
                <h3 className="text-xl font-semibold mb-3 group-hover:text-primary transition-colors">
                  {feature.title}
                </h3>
                <p className="text-light-text text-sm">{feature.description}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* How It Works */}
      <section className="bg-section-bg my-16 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-center mb-12">🔍 How It Works</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="inline-block bg-primary text-dark-bg w-12 h-12 rounded-full flex items-center justify-center text-xl font-bold mb-4">
                1
              </div>
              <h3 className="text-xl font-semibold mb-3">Input Data</h3>
              <p className="text-light-text">Enter your health information, symptoms, or medical history.</p>
            </div>
            <div className="text-center">
              <div className="inline-block bg-primary text-dark-bg w-12 h-12 rounded-full flex items-center justify-center text-xl font-bold mb-4">
                2
              </div>
              <h3 className="text-xl font-semibold mb-3">AI Analysis</h3>
              <p className="text-light-text">Our advanced AI models analyze your data using machine learning.</p>
            </div>
            <div className="text-center">
              <div className="inline-block bg-primary text-dark-bg w-12 h-12 rounded-full flex items-center justify-center text-xl font-bold mb-4">
                3
              </div>
              <h3 className="text-xl font-semibold mb-3">Get Results</h3>
              <p className="text-light-text">Receive personalized recommendations and insights.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Why Use Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="bg-section-bg rounded-xl p-8 border border-border-color">
          <h2 className="text-4xl font-bold mb-8">🎯 Why Use This System?</h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="flex gap-4">
              <div className="text-2xl">✅</div>
              <div>
                <h3 className="font-semibold text-lg mb-2">Accurate Predictions</h3>
                <p className="text-light-text">Our AI models are trained on vast healthcare datasets with high accuracy.</p>
              </div>
            </div>
            <div className="flex gap-4">
              <div className="text-2xl">⚡</div>
              <div>
                <h3 className="font-semibold text-lg mb-2">Real-Time Assistance</h3>
                <p className="text-light-text">Get instant insights and recommendations when you need them.</p>
              </div>
            </div>
            <div className="flex gap-4">
              <div className="text-2xl">🛡️</div>
              <div>
                <h3 className="font-semibold text-lg mb-2">Secure & Reliable</h3>
                <p className="text-light-text">Your health data is protected with top-tier security measures.</p>
              </div>
            </div>
            <div className="flex gap-4">
              <div className="text-2xl">🎨</div>
              <div>
                <h3 className="font-semibold text-lg mb-2">User-Friendly</h3>
                <p className="text-light-text">Designed for both healthcare professionals and individuals.</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Home
