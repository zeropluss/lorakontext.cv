'use client';

import { useState } from 'react';
import { Brain, Cpu, Zap, BookOpen, Users, TrendingUp, Play, Star, ArrowRight, ChevronDown } from 'lucide-react';
import Link from 'next/link';
import Head from 'next/head';

export default function Home() {
  const [activeTab, setActiveTab] = useState('lora');
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <>
      <Head>
        <title>LoRA Kontext - Advanced AI Model Fine-Tuning & Context Understanding</title>
        <meta name="description" content="Master LoRA (Low-Rank Adaptation) techniques and context window optimization for AI models. Advanced training methods, parameter-efficient fine-tuning, and contextual AI applications." />
        <meta name="keywords" content="LoRA, Low-Rank Adaptation, Context Windows, AI Fine-Tuning, Machine Learning, Transformer Models, Parameter Efficiency, Context Understanding, AI Training" />
        <link rel="canonical" href="https://lorakontext.cv" />
      </Head>

      <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-purple-50">
        {/* Navigation */}
        <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-lg border-b border-gray-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between items-center h-16">
              <div className="flex items-center gap-2">
                <Brain className="w-8 h-8 text-indigo-600" />
                <h1 className="text-2xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
                  LoRA Kontext
                </h1>
              </div>
              
              <div className="hidden md:flex items-center space-x-8">
                <Link href="/tutorials" className="text-gray-700 hover:text-indigo-600 font-medium">Tutorials</Link>
                <Link href="/tools" className="text-gray-700 hover:text-indigo-600 font-medium">Tools</Link>
                <Link href="/research" className="text-gray-700 hover:text-indigo-600 font-medium">Research</Link>
                <Link href="/community" className="text-gray-700 hover:text-indigo-600 font-medium">Community</Link>
                <Link href="/blog" className="text-gray-700 hover:text-indigo-600 font-medium">Blog</Link>
                <Link 
                  href="/get-started" 
                  className="bg-indigo-600 text-white px-6 py-2 rounded-lg hover:bg-indigo-700 transition-colors font-medium"
                >
                  Get Started
                </Link>
              </div>

              <button 
                className="md:hidden"
                onClick={() => setIsMenuOpen(!isMenuOpen)}
              >
                <ChevronDown className="w-6 h-6" />
              </button>
            </div>
          </div>
        </nav>

        {/* Hero Section with Interactive Demo */}
        <section className="relative overflow-hidden">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-24">
            <div className="text-center mb-16">
              <h2 className="text-5xl md:text-7xl font-bold mb-6">
                <span className="bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">
                  Master LoRA
                </span>
                <br />
                <span className="text-gray-900">
                  & Context AI
                </span>
              </h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-8">
                Unlock the power of Low-Rank Adaptation and advanced context understanding. 
                Learn cutting-edge AI fine-tuning techniques, optimize model parameters, 
                and build intelligent systems with extended context windows.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
                <Link 
                  href="/interactive-demo" 
                  className="bg-indigo-600 text-white px-8 py-4 rounded-xl hover:bg-indigo-700 transition-colors font-semibold text-lg flex items-center gap-2"
                >
                  <Play className="w-5 h-5" />
                  Try Interactive Demo
                </Link>
                <Link 
                  href="/tutorials/getting-started" 
                  className="border-2 border-indigo-600 text-indigo-600 px-8 py-4 rounded-xl hover:bg-indigo-50 transition-colors font-semibold text-lg"
                >
                  Start Learning
                </Link>
              </div>
            </div>

            {/* Interactive LoRA Demo */}
            <div className="bg-white rounded-2xl shadow-2xl p-8 mb-16">
              <div className="text-center mb-8">
                <h3 className="text-3xl font-bold mb-4">Interactive LoRA Training Simulator</h3>
                <p className="text-gray-600 text-lg">
                  Experience real-time LoRA fine-tuning with our HuggingFace integration
                </p>
              </div>
              
              <div className="grid md:grid-cols-2 gap-8 mb-8">
                <div 
                  className={`p-4 rounded-xl border-2 cursor-pointer transition-all ${
                    activeTab === 'lora' 
                      ? 'border-indigo-600 bg-indigo-50' 
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                  onClick={() => setActiveTab('lora')}
                >
                  <h4 className="font-semibold text-lg mb-2">LoRA Style Training</h4>
                  <p className="text-gray-600">Low-rank adaptation for efficient model fine-tuning</p>
                </div>
                <div 
                  className={`p-4 rounded-xl border-2 cursor-pointer transition-all ${
                    activeTab === 'kontext' 
                      ? 'border-purple-600 bg-purple-50' 
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                  onClick={() => setActiveTab('kontext')}
                >
                  <h4 className="font-semibold text-lg mb-2">Kontext Portrait Generation</h4>
                  <p className="text-gray-600">Context-aware AI for portrait and character generation</p>
                </div>
              </div>

              {/* HuggingFace Iframe Integration */}
              <div className="bg-gray-50 rounded-xl p-6">
                {activeTab === 'lora' ? (
                  <iframe
                    src="https://ekenayy-owen777-kontext-style-loras.hf.space"
                    frameBorder="0"
                    width="100%"
                    height="450"
                    className="rounded-lg"
                    title="LoRA Style Training Demo"
                  ></iframe>
                ) : (
                  <iframe
                    src="https://kontext-community-flux-1-kontext-portrait.hf.space"
                    frameBorder="0"
                    width="100%"
                    height="450"
                    className="rounded-lg"
                    title="Kontext Portrait Generation Demo"
                  ></iframe>
                )}
              </div>
            </div>
          </div>
        </section>

        {/* Core Concepts Section */}
        <section className="py-24 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h3 className="text-4xl font-bold mb-4">Master Advanced AI Concepts</h3>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                Deep dive into the fundamental concepts that power modern AI systems
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              <div className="bg-gradient-to-br from-blue-50 to-indigo-50 p-8 rounded-2xl">
                <div className="w-16 h-16 bg-blue-600 rounded-2xl flex items-center justify-center mb-6">
                  <Cpu className="w-8 h-8 text-white" />
                </div>
                <h4 className="text-2xl font-bold mb-4">Low-Rank Adaptation (LoRA)</h4>
                <p className="text-gray-600 mb-6">
                  Reduce trainable parameters by 10,000x while maintaining model quality. 
                  Learn how LoRA freezes pre-trained weights and injects trainable rank 
                  decomposition matrices for efficient fine-tuning.
                </p>
                <ul className="space-y-2 text-sm text-gray-600">
                  <li>• Parameter efficiency optimization</li>
                  <li>• Memory footprint reduction</li>
                  <li>• Faster training and adaptation</li>
                  <li>• QLoRA quantization techniques</li>
                </ul>
                <Link href="/lora-guide" className="inline-flex items-center gap-2 mt-6 text-blue-600 font-semibold hover:text-blue-700">
                  Learn LoRA <ArrowRight className="w-4 h-4" />
                </Link>
              </div>

              <div className="bg-gradient-to-br from-purple-50 to-pink-50 p-8 rounded-2xl">
                <div className="w-16 h-16 bg-purple-600 rounded-2xl flex items-center justify-center mb-6">
                  <Brain className="w-8 h-8 text-white" />
                </div>
                <h4 className="text-2xl font-bold mb-4">Context Windows & Attention</h4>
                <p className="text-gray-600 mb-6">
                  Understand how modern AI models process and maintain context across 
                  long sequences. Master attention mechanisms and context window optimization 
                  for better AI performance.
                </p>
                <ul className="space-y-2 text-sm text-gray-600">
                  <li>• Context window scaling (2K → 1M+ tokens)</li>
                  <li>• Self-attention mechanisms</li>
                  <li>• Long context understanding</li>
                  <li>• Memory efficiency techniques</li>
                </ul>
                <Link href="/context-guide" className="inline-flex items-center gap-2 mt-6 text-purple-600 font-semibold hover:text-purple-700">
                  Learn Context AI <ArrowRight className="w-4 h-4" />
                </Link>
              </div>

              <div className="bg-gradient-to-br from-green-50 to-emerald-50 p-8 rounded-2xl">
                <div className="w-16 h-16 bg-green-600 rounded-2xl flex items-center justify-center mb-6">
                  <Zap className="w-8 h-8 text-white" />
                </div>
                <h4 className="text-2xl font-bold mb-4">Advanced Fine-Tuning</h4>
                <p className="text-gray-600 mb-6">
                  Master parameter-efficient fine-tuning methods beyond LoRA. 
                  Explore adapter layers, prompt tuning, and hybrid approaches 
                  for specialized AI applications.
                </p>
                <ul className="space-y-2 text-sm text-gray-600">
                  <li>• Parameter-efficient methods</li>
                  <li>• Adapter architectures</li>
                  <li>• Prompt engineering & tuning</li>
                  <li>• Multi-task learning</li>
                </ul>
                <Link href="/fine-tuning-guide" className="inline-flex items-center gap-2 mt-6 text-green-600 font-semibold hover:text-green-700">
                  Master Fine-Tuning <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Tools & Resources */}
        <section className="py-24 bg-gray-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h3 className="text-4xl font-bold mb-4">Professional Tools & Resources</h3>
              <p className="text-xl text-gray-600">
                Everything you need to implement LoRA and context-aware AI systems
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              <Link href="/tools/lora-calculator" className="bg-white p-6 rounded-xl shadow-sm hover:shadow-md transition-shadow">
                <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center mb-4">
                  <Cpu className="w-6 h-6 text-blue-600" />
                </div>
                <h4 className="font-semibold mb-2">LoRA Calculator</h4>
                <p className="text-gray-600 text-sm">Calculate optimal rank parameters for your models</p>
              </Link>

              <Link href="/tools/context-analyzer" className="bg-white p-6 rounded-xl shadow-sm hover:shadow-md transition-shadow">
                <div className="w-12 h-12 bg-purple-100 rounded-xl flex items-center justify-center mb-4">
                  <Brain className="w-6 h-6 text-purple-600" />
                </div>
                <h4 className="font-semibold mb-2">Context Analyzer</h4>
                <p className="text-gray-600 text-sm">Analyze and optimize context window usage</p>
              </Link>

              <Link href="/tools/training-visualizer" className="bg-white p-6 rounded-xl shadow-sm hover:shadow-md transition-shadow">
                <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center mb-4">
                  <TrendingUp className="w-6 h-6 text-green-600" />
                </div>
                <h4 className="font-semibold mb-2">Training Visualizer</h4>
                <p className="text-gray-600 text-sm">Visualize training progress and metrics</p>
              </Link>

              <Link href="/tools/model-comparator" className="bg-white p-6 rounded-xl shadow-sm hover:shadow-md transition-shadow">
                <div className="w-12 h-12 bg-orange-100 rounded-xl flex items-center justify-center mb-4">
                  <Star className="w-6 h-6 text-orange-600" />
                </div>
                <h4 className="font-semibold mb-2">Model Comparator</h4>
                <p className="text-gray-600 text-sm">Compare different LoRA configurations</p>
              </Link>
            </div>
          </div>
        </section>

        {/* Learning Path */}
        <section className="py-24 bg-gradient-to-r from-indigo-600 to-purple-600 text-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h3 className="text-4xl font-bold mb-4">Structured Learning Path</h3>
              <p className="text-xl text-indigo-100">
                Follow our comprehensive curriculum from beginner to expert
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              <div className="bg-white/10 backdrop-blur-lg p-8 rounded-2xl">
                <div className="text-center mb-6">
                  <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4">
                    <span className="text-2xl font-bold">1</span>
                  </div>
                  <h4 className="text-2xl font-bold">Foundations</h4>
                </div>
                <ul className="space-y-3">
                  <li>✓ Understanding Transformer Architecture</li>
                  <li>✓ Introduction to Fine-Tuning</li>
                  <li>✓ Parameter Efficiency Concepts</li>
                  <li>✓ Basic LoRA Implementation</li>
                </ul>
                <Link href="/learn/foundations" className="block text-center mt-6 bg-white/20 hover:bg-white/30 px-6 py-3 rounded-lg transition-colors">
                  Start Learning
                </Link>
              </div>

              <div className="bg-white/10 backdrop-blur-lg p-8 rounded-2xl">
                <div className="text-center mb-6">
                  <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4">
                    <span className="text-2xl font-bold">2</span>
                  </div>
                  <h4 className="text-2xl font-bold">Intermediate</h4>
                </div>
                <ul className="space-y-3">
                  <li>✓ Advanced LoRA Configurations</li>
                  <li>✓ Context Window Optimization</li>
                  <li>✓ Multi-Modal Applications</li>
                  <li>✓ Performance Optimization</li>
                </ul>
                <Link href="/learn/intermediate" className="block text-center mt-6 bg-white/20 hover:bg-white/30 px-6 py-3 rounded-lg transition-colors">
                  Continue Path
                </Link>
              </div>

              <div className="bg-white/10 backdrop-blur-lg p-8 rounded-2xl">
                <div className="text-center mb-6">
                  <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4">
                    <span className="text-2xl font-bold">3</span>
                  </div>
                  <h4 className="text-2xl font-bold">Expert</h4>
                </div>
                <ul className="space-y-3">
                  <li>✓ Research & Development</li>
                  <li>✓ Custom Architecture Design</li>
                  <li>✓ Production Deployment</li>
                  <li>✓ Community Contributions</li>
                </ul>
                <Link href="/learn/expert" className="block text-center mt-6 bg-white/20 hover:bg-white/30 px-6 py-3 rounded-lg transition-colors">
                  Master Level
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Community & Support */}
        <section className="py-24 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h3 className="text-4xl font-bold mb-4">Join Our Community</h3>
            <p className="text-xl text-gray-600 mb-12">
              Connect with researchers, developers, and AI enthusiasts worldwide
            </p>

            <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
              <div className="bg-gradient-to-br from-blue-50 to-indigo-50 p-8 rounded-2xl">
                <Users className="w-12 h-12 text-indigo-600 mx-auto mb-4" />
                <h4 className="text-2xl font-bold mb-4">Research Community</h4>
                <p className="text-gray-600 mb-6">
                  Join discussions on cutting-edge research, share your findings, 
                  and collaborate on breakthrough projects
                </p>
                <Link href="/community/research" className="bg-indigo-600 text-white px-6 py-3 rounded-lg hover:bg-indigo-700 transition-colors">
                  Join Research Hub
                </Link>
              </div>

              <div className="bg-gradient-to-br from-green-50 to-emerald-50 p-8 rounded-2xl">
                <BookOpen className="w-12 h-12 text-green-600 mx-auto mb-4" />
                <h4 className="text-2xl font-bold mb-4">Developer Resources</h4>
                <p className="text-gray-600 mb-6">
                  Access comprehensive documentation, code examples, 
                  and get support from our developer community
                </p>
                <Link href="/developers" className="bg-green-600 text-white px-6 py-3 rounded-lg hover:bg-green-700 transition-colors">
                  Developer Portal
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="bg-gray-900 text-white py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid md:grid-cols-4 gap-8">
              <div>
                <div className="flex items-center gap-2 mb-4">
                  <Brain className="w-8 h-8 text-indigo-400" />
                  <h1 className="text-2xl font-bold">LoRA Kontext</h1>
                </div>
                <p className="text-gray-400">
                  Advanced AI training techniques and context understanding for the next generation of intelligent systems.
                </p>
              </div>
              
              <div>
                <h4 className="font-semibold mb-4">Learning</h4>
                <ul className="space-y-2 text-gray-400">
                  <li><Link href="/tutorials" className="hover:text-white">Tutorials</Link></li>
                  <li><Link href="/guides" className="hover:text-white">Guides</Link></li>
                  <li><Link href="/examples" className="hover:text-white">Examples</Link></li>
                  <li><Link href="/research" className="hover:text-white">Research</Link></li>
                </ul>
              </div>
              
              <div>
                <h4 className="font-semibold mb-4">Tools</h4>
                <ul className="space-y-2 text-gray-400">
                  <li><Link href="/tools/calculator" className="hover:text-white">LoRA Calculator</Link></li>
                  <li><Link href="/tools/optimizer" className="hover:text-white">Parameter Optimizer</Link></li>
                  <li><Link href="/tools/visualizer" className="hover:text-white">Training Visualizer</Link></li>
                  <li><Link href="/tools/comparator" className="hover:text-white">Model Comparator</Link></li>
                </ul>
              </div>
              
              <div>
                <h4 className="font-semibold mb-4">Community</h4>
                <ul className="space-y-2 text-gray-400">
                  <li><Link href="/community" className="hover:text-white">Forum</Link></li>
                  <li><Link href="/discord" className="hover:text-white">Discord</Link></li>
                  <li><Link href="/github" className="hover:text-white">GitHub</Link></li>
                  <li><Link href="/blog" className="hover:text-white">Blog</Link></li>
                </ul>
              </div>
            </div>
            
            <div className="border-t border-gray-800 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center">
              <p className="text-gray-400">© 2025 LoRA Kontext. All rights reserved.</p>
              <div className="flex space-x-6 mt-4 md:mt-0">
                <Link href="/privacy" className="text-gray-400 hover:text-white">Privacy</Link>
                <Link href="/terms" className="text-gray-400 hover:text-white">Terms</Link>
                <Link href="/contact" className="text-gray-400 hover:text-white">Contact</Link>
              </div>
            </div>
          </div>
        </footer>

        {/* Tracking Script */}
        <script defer data-domain="lorakontext.cv" src="https://click.pageview.click/js/script.js"></script>
      </div>
    </>
  );
}