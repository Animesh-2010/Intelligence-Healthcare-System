const Footer = () => {
  return (
    <footer className="bg-section-bg border-t border-border-color mt-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          <div>
            <h3 className="text-xl font-bold gradient-text mb-4">HealthCare AI</h3>
            <p className="text-light-text text-sm">
              Transforming healthcare with AI-driven predictions and insights.
            </p>
          </div>
          <div>
            <h4 className="text-lg font-semibold mb-4">Contact</h4>
            <p className="text-light-text text-sm mb-2">📧 animeshsapra397@gmail.com</p>
          </div>
          <div>
            <h4 className="text-lg font-semibold mb-4">Connect</h4>
            <div className="space-y-2">
              <a href="CS-A" className="text-primary hover:text-light-text transition-colors text-sm block">
                Class
              </a>
              <a href="AIML" className="text-primary hover:text-light-text transition-colors text-sm block">
                Project
              </a>
              <a href="RVCE" className="text-primary hover:text-light-text transition-colors text-sm block">
                College
              </a>
            </div>
          </div>
        </div>
        <div className="border-t border-border-color pt-4">
          <p className="text-center text-light-text text-sm">
            © 2025 AI-Powered Healthcare Intelligence System. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
