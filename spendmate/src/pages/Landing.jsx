import { useNavigate } from 'react-router-dom';
import { Wallet, TrendingUp, PieChart, Shield, ArrowRight, Sparkles, Target, BarChart3 } from 'lucide-react';

function Landing() {
  const navigate = useNavigate();

  const features = [
    {
      icon: TrendingUp,
      title: 'Track Expenses',
      description: 'Monitor your spending habits with detailed categorization and real-time insights',
      color: 'from-emerald-500 to-teal-500'
    },
    {
      icon: Target,
      title: 'Manage Budgets',
      description: 'Set budget limits and get alerts when you approach spending thresholds',
      color: 'from-teal-500 to-cyan-500'
    },
    {
      icon: BarChart3,
      title: 'Visual Reports',
      description: 'Gain insights with beautiful charts, graphs, and exportable financial reports',
      color: 'from-cyan-500 to-blue-500'
    },
    {
      icon: Shield,
      title: 'Secure & Private',
      description: 'Your data is stored locally with bank-level security and complete privacy',
      color: 'from-blue-500 to-indigo-500'
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-teal-50 to-cyan-100 relative overflow-hidden">
      {/* Animated background blobs */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-96 h-96 bg-emerald-200 rounded-full mix-blend-multiply filter blur-xl opacity-60 animate-blob"></div>
        <div className="absolute top-40 right-10 w-96 h-96 bg-teal-200 rounded-full mix-blend-multiply filter blur-xl opacity-60 animate-blob animation-delay-2000"></div>
        <div className="absolute bottom-20 left-1/2 w-96 h-96 bg-cyan-200 rounded-full mix-blend-multiply filter blur-xl opacity-60 animate-blob animation-delay-4000"></div>
      </div>

      <div className="relative z-10">
        {/* Hero Section */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-16">
          <div className="text-center mb-16">
            {/* Logo */}
            <div className="flex items-center justify-center mb-6">
              <div className="bg-gradient-to-br from-emerald-500 to-teal-600 p-5 rounded-3xl shadow-2xl transform hover:scale-110 transition duration-300">
                <Wallet className="w-16 h-16 text-white" />
              </div>
            </div>
            
            {/* Main Heading */}
            <h1 className="text-6xl md:text-7xl font-bold mb-6">
              <span className="bg-gradient-to-r from-emerald-600 via-teal-600 to-cyan-600 bg-clip-text text-transparent">
                SpendMate
              </span>
            </h1>
            
            <p className="text-2xl md:text-3xl text-gray-700 font-semibold mb-4">
              Your Personal Finance Companion
            </p>
            
            <p className="text-lg md:text-xl text-gray-600 max-w-2xl mx-auto mb-10">
              Take control of your finances with smart expense tracking, budget management, and insightful analytics
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <button
                onClick={() => navigate('/signup')}
                className="group bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-600 hover:to-teal-700 text-white font-bold py-4 px-10 rounded-2xl transition duration-300 shadow-xl hover:shadow-2xl transform hover:-translate-y-1 flex items-center gap-3 text-lg"
              >
                Get Started Free
                <ArrowRight className="w-6 h-6 group-hover:translate-x-1 transition" />
              </button>
              
              <button
                onClick={() => navigate('/login')}
                className="bg-white hover:bg-gray-50 text-emerald-600 font-bold py-4 px-10 rounded-2xl border-2 border-emerald-500 transition duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1 text-lg"
              >
                Sign In
              </button>
            </div>

            {/* Trust Badge */}
            <div className="mt-8 flex items-center justify-center gap-2 text-gray-600">
              <Sparkles className="w-5 h-5 text-emerald-500" />
              <span className="text-sm font-medium">No credit card required • Free forever</span>
            </div>
          </div>

          {/* Features Grid */}
          <div className="mt-24">
            <h2 className="text-4xl font-bold text-center mb-4 text-gray-800">
              Everything you need to manage your money
            </h2>
            <p className="text-center text-gray-600 mb-12 text-lg">
              Powerful features designed to make financial management effortless
            </p>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {features.map((feature, index) => {
                const Icon = feature.icon;
                return (
                  <div
                    key={index}
                    className="group bg-white/80 backdrop-blur-lg rounded-2xl p-8 shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 border border-white/20"
                  >
                    <div className={`bg-gradient-to-br ${feature.color} p-4 rounded-xl w-fit mb-4 group-hover:scale-110 transition duration-300`}>
                      <Icon className="w-8 h-8 text-white" />
                    </div>
                    <h3 className="font-bold text-xl mb-3 text-gray-800">{feature.title}</h3>
                    <p className="text-gray-600 leading-relaxed">{feature.description}</p>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Stats Section */}
          <div className="mt-24 bg-white/80 backdrop-blur-lg rounded-3xl p-12 shadow-2xl border border-white/20">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
              <div>
                <div className="text-5xl font-bold bg-gradient-to-r from-emerald-600 to-teal-600 bg-clip-text text-transparent mb-2">
                  100%
                </div>
                <div className="text-gray-600 font-medium">Free & Open Source</div>
              </div>
              <div>
                <div className="text-5xl font-bold bg-gradient-to-r from-teal-600 to-cyan-600 bg-clip-text text-transparent mb-2">
                  Secure
                </div>
                <div className="text-gray-600 font-medium">Local Data Storage</div>
              </div>
              <div>
                <div className="text-5xl font-bold bg-gradient-to-r from-cyan-600 to-blue-600 bg-clip-text text-transparent mb-2">
                  Simple
                </div>
                <div className="text-gray-600 font-medium">Easy to Use</div>
              </div>
            </div>
          </div>

          {/* Footer */}
          <div className="mt-16 text-center text-gray-600">
            <p className="text-sm">
              © 2025 SpendMate. Built with ❤️ for better financial management.
            </p>
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes blob {
          0% { transform: translate(0px, 0px) scale(1); }
          33% { transform: translate(30px, -50px) scale(1.1); }
          66% { transform: translate(-20px, 20px) scale(0.9); }
          100% { transform: translate(0px, 0px) scale(1); }
        }
        .animate-blob {
          animation: blob 7s infinite;
        }
        .animation-delay-2000 {
          animation-delay: 2s;
        }
        .animation-delay-4000 {
          animation-delay: 4s;
        }
      `}</style>
    </div>
  );
}

export default Landing;
