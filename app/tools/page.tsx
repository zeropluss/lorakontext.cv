import Link from 'next/link';
import { Cpu, Brain, TrendingUp, Star, Calculator, BarChart3, Zap, Settings, Code, Database, Download, ExternalLink } from 'lucide-react';

export default function ToolsPage() {
  const featuredTools = [
    {
      id: 1,
      name: "LoRA Parameter Calculator",
      description: "Calculate optimal rank parameters, memory usage, and training time for your LoRA implementations.",
      icon: Calculator,
      color: "blue",
      features: ["Parameter estimation", "Memory calculation", "Training time prediction", "Cost analysis"],
      href: "/tools/lora-calculator",
      status: "Available"
    },
    {
      id: 2,
      name: "Context Window Analyzer",
      description: "Analyze and optimize context window usage for transformer models with attention visualization.",
      icon: Brain,
      color: "purple",
      features: ["Attention visualization", "Context analysis", "Memory optimization", "Performance metrics"],
      href: "/tools/context-analyzer",
      status: "Available"
    },
    {
      id: 3,
      name: "Training Progress Visualizer",
      description: "Monitor and visualize your LoRA training progress with real-time metrics and loss curves.",
      icon: TrendingUp,
      color: "green",
      features: ["Real-time metrics", "Loss visualization", "Performance tracking", "Export reports"],
      href: "/tools/training-visualizer",
      status: "Beta"
    }
  ];

  const allTools = [
    {
      name: "Model Configuration Generator",
      description: "Generate optimal configurations for different LoRA setups",
      icon: Settings,
      category: "Configuration",
      popularity: 4.8
    },
    {
      name: "Parameter Efficiency Comparator",
      description: "Compare different parameter-efficient fine-tuning methods",
      icon: BarChart3,
      category: "Analysis",
      popularity: 4.7
    },
    {
      name: "QLoRA Quantization Calculator",
      description: "Calculate quantization parameters for memory optimization",
      icon: Cpu,
      category: "Optimization",
      popularity: 4.9
    },
    {
      name: "Attention Pattern Analyzer",
      description: "Analyze attention patterns in your transformer models",
      icon: Brain,
      category: "Visualization",
      popularity: 4.6
    },
    {
      name: "Hyperparameter Optimizer",
      description: "Find optimal hyperparameters for your LoRA training",
      icon: Zap,
      category: "Optimization",
      popularity: 4.5
    },
    {
      name: "Model Performance Benchmarker",
      description: "Benchmark your LoRA models against baselines",
      icon: Star,
      category: "Testing",
      popularity: 4.8
    },
    {
      name: "Code Template Generator",
      description: "Generate boilerplate code for LoRA implementations",
      icon: Code,
      category: "Development",
      popularity: 4.4
    },
    {
      name: "Dataset Preparation Tool",
      description: "Prepare and format datasets for LoRA fine-tuning",
      icon: Database,
      category: "Data",
      popularity: 4.7
    }
  ];

  const integrations = [
    {
      name: "HuggingFace Transformers",
      description: "Seamless integration with HuggingFace ecosystem",
      logo: "🤗"
    },
    {
      name: "PyTorch",
      description: "Native PyTorch support for all tools",
      logo: "🔥"
    },
    {
      name: "Weights & Biases",
      description: "Experiment tracking and visualization",
      logo: "🔶"
    },
    {
      name: "MLflow",
      description: "Model lifecycle management integration",
      logo: "📊"
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-green-600 to-blue-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="text-center">
            <Cpu className="w-16 h-16 mx-auto mb-4" />
            <h1 className="text-4xl md:text-5xl font-bold mb-4">LoRA & Context AI Tools</h1>
            <p className="text-xl text-green-100 max-w-3xl mx-auto">
              Professional tools and utilities for LoRA implementation, context optimization, and AI model development
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center mt-8">
              <Link 
                href="/tools/lora-calculator"
                className="bg-white text-green-600 px-8 py-3 rounded-lg hover:bg-green-50 transition-colors font-medium flex items-center gap-2"
              >
                <Calculator className="w-5 h-5" />
                Try LoRA Calculator
              </Link>
              <Link 
                href="/tools/all"
                className="border-2 border-white text-white px-8 py-3 rounded-lg hover:bg-white/10 transition-colors font-medium"
              >
                Browse All Tools
              </Link>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Featured Tools */}
        <section className="mb-16">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Featured Tools</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Essential tools for LoRA development and optimization
            </p>
          </div>

          <div className="grid lg:grid-cols-3 gap-8">
            {featuredTools.map((tool) => {
              const Icon = tool.icon;
              const colorClasses: Record<string, string> = {
                blue: "from-blue-600 to-blue-700 bg-blue-50 text-blue-600 border-blue-200",
                purple: "from-purple-600 to-purple-700 bg-purple-50 text-purple-600 border-purple-200",
                green: "from-green-600 to-green-700 bg-green-50 text-green-600 border-green-200"
              };
              
              return (
                <div key={tool.id} className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow">
                  <div className={`bg-gradient-to-r ${colorClasses[tool.color]?.split(' ').slice(0, 2).join(' ') || 'from-blue-600 to-blue-700'} p-6 text-white`}>
                    <div className="flex items-center justify-between mb-4">
                      <Icon className="w-10 h-10" />
                      <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                        tool.status === 'Available' ? 'bg-white/20 text-white' : 'bg-yellow-400 text-yellow-900'
                      }`}>
                        {tool.status}
                      </span>
                    </div>
                    <h3 className="text-xl font-bold mb-2">{tool.name}</h3>
                    <p className="text-blue-100">{tool.description}</p>
                  </div>
                  
                  <div className="p-6">
                    <h4 className="font-semibold text-gray-900 mb-3">Key Features:</h4>
                    <ul className="space-y-2 mb-6">
                      {tool.features.map((feature, index) => (
                        <li key={index} className="flex items-center gap-2 text-gray-600">
                          <div className="w-1.5 h-1.5 bg-green-500 rounded-full"></div>
                          {feature}
                        </li>
                      ))}
                    </ul>
                    
                    <Link 
                      href={tool.href}
                      className={`w-full bg-gradient-to-r ${colorClasses[tool.color]?.split(' ').slice(0, 2).join(' ') || 'from-blue-600 to-blue-700'} text-white px-6 py-3 rounded-lg hover:opacity-90 transition-opacity font-medium text-center block flex items-center justify-center gap-2`}
                    >
                      Launch Tool
                      <ExternalLink className="w-4 h-4" />
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* All Tools Grid */}
        <section className="mb-16">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-3xl font-bold text-gray-900">All Tools</h2>
            <div className="flex items-center gap-4">
              <select className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500">
                <option>All Categories</option>
                <option>Configuration</option>
                <option>Analysis</option>
                <option>Optimization</option>
                <option>Visualization</option>
                <option>Testing</option>
                <option>Development</option>
                <option>Data</option>
              </select>
              <select className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500">
                <option>Sort by Popularity</option>
                <option>Sort by Name</option>
                <option>Sort by Category</option>
              </select>
            </div>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {allTools.map((tool, index) => {
              const Icon = tool.icon;
              return (
                <div key={index} className="bg-white rounded-xl shadow-sm hover:shadow-md transition-shadow p-6 border border-gray-200">
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-12 h-12 bg-blue-50 rounded-xl flex items-center justify-center">
                      <Icon className="w-6 h-6 text-blue-600" />
                    </div>
                    <div className="flex items-center gap-1">
                      <Star className="w-4 h-4 text-yellow-400 fill-current" />
                      <span className="text-sm font-medium text-gray-600">{tool.popularity}</span>
                    </div>
                  </div>
                  
                  <span className="text-xs font-medium text-blue-600 bg-blue-50 px-2 py-1 rounded-full">
                    {tool.category}
                  </span>
                  
                  <h3 className="font-semibold text-gray-900 mt-3 mb-2">{tool.name}</h3>
                  <p className="text-gray-600 text-sm">{tool.description}</p>
                  
                  <button className="mt-4 w-full text-blue-600 hover:text-blue-700 font-medium text-sm flex items-center justify-center gap-2">
                    Launch Tool
                    <ExternalLink className="w-3 h-3" />
                  </button>
                </div>
              );
            })}
          </div>
        </section>

        {/* Integrations */}
        <section className="mb-16">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Integrations</h2>
            <p className="text-xl text-gray-600">
              Works seamlessly with your favorite ML tools and frameworks
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {integrations.map((integration, index) => (
              <div key={index} className="bg-white rounded-xl p-6 text-center border border-gray-200 hover:border-blue-300 transition-colors">
                <div className="text-4xl mb-4">{integration.logo}</div>
                <h3 className="font-semibold text-gray-900 mb-2">{integration.name}</h3>
                <p className="text-gray-600 text-sm">{integration.description}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Developer Resources */}
        <section className="mb-16">
          <div className="bg-gradient-to-r from-gray-900 to-gray-800 text-white rounded-2xl p-12">
            <div className="max-w-4xl mx-auto text-center">
              <Code className="w-16 h-16 mx-auto mb-4 text-blue-400" />
              <h3 className="text-3xl font-bold mb-4">Developer Resources</h3>
              <p className="text-xl text-gray-300 mb-8">
                APIs, SDKs, and documentation to integrate our tools into your workflow
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link 
                  href="/docs/api"
                  className="bg-blue-600 text-white px-8 py-3 rounded-lg hover:bg-blue-700 transition-colors font-medium flex items-center gap-2"
                >
                  <Code className="w-5 h-5" />
                  API Documentation
                </Link>
                <Link 
                  href="/downloads"
                  className="border-2 border-gray-600 text-gray-300 px-8 py-3 rounded-lg hover:border-gray-500 transition-colors font-medium flex items-center gap-2"
                >
                  <Download className="w-5 h-5" />
                  Download SDK
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Call to Action */}
        <section className="text-center">
          <div className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-2xl p-12">
            <h3 className="text-3xl font-bold mb-4">Ready to Optimize Your LoRA Workflow?</h3>
            <p className="text-xl text-indigo-100 mb-8 max-w-2xl mx-auto">
              Start using our professional tools to accelerate your LoRA development and research
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link 
                href="/tools/lora-calculator"
                className="bg-white text-indigo-600 px-8 py-3 rounded-lg hover:bg-indigo-50 transition-colors font-medium"
              >
                Try Tools Free
              </Link>
              <Link 
                href="/pricing"
                className="border-2 border-white text-white px-8 py-3 rounded-lg hover:bg-white/10 transition-colors font-medium"
              >
                View Pricing
              </Link>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}