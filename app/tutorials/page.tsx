import Link from 'next/link';
import { BookOpen, Clock, Users, Star, ArrowRight, Play, Download } from 'lucide-react';

export default function TutorialsPage() {
  const featuredTutorials = [
    {
      id: 1,
      title: "Getting Started with LoRA Fine-Tuning",
      description: "Learn the fundamentals of Low-Rank Adaptation and how to implement your first LoRA training pipeline.",
      duration: "45 min",
      level: "Beginner",
      views: "12.5K",
      category: "LoRA Basics",
      image: "https://images.unsplash.com/photo-1555949963-aa79dcee981c?w=400&h=250&fit=crop&crop=center",
      href: "/tutorials/lora-getting-started"
    },
    {
      id: 2,
      title: "Optimizing Context Windows for Large Language Models",
      description: "Master attention mechanisms and learn techniques to extend context windows while maintaining efficiency.",
      duration: "60 min",
      level: "Intermediate",
      views: "8.3K",
      category: "Context Optimization",
      image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=400&h=250&fit=crop&crop=center",
      href: "/tutorials/context-optimization"
    },
    {
      id: 3,
      title: "Advanced LoRA Configurations and QLoRA Implementation",
      description: "Deep dive into advanced LoRA techniques, quantization methods, and production optimization.",
      duration: "90 min",
      level: "Advanced",
      views: "5.7K",
      category: "Advanced LoRA",
      image: "https://images.unsplash.com/photo-1518432031352-d6fc5c10da5a?w=400&h=250&fit=crop&crop=center",
      href: "/tutorials/advanced-lora"
    }
  ];

  const tutorialCategories = [
    {
      name: "LoRA Fundamentals",
      count: 12,
      description: "Learn the basics of Low-Rank Adaptation",
      color: "blue"
    },
    {
      name: "Context Understanding",
      count: 8,
      description: "Master context windows and attention mechanisms",
      color: "purple"
    },
    {
      name: "Parameter Efficiency",
      count: 15,
      description: "Optimize model parameters for better performance",
      color: "green"
    },
    {
      name: "Multi-Modal AI",
      count: 6,
      description: "Apply LoRA to vision and language models",
      color: "orange"
    },
    {
      name: "Production Deployment",
      count: 9,
      description: "Deploy LoRA models in real-world applications",
      color: "red"
    },
    {
      name: "Research Papers",
      count: 25,
      description: "Latest research and academic developments",
      color: "indigo"
    }
  ];

  const allTutorials = [
    {
      title: "Understanding Transformer Architecture",
      description: "Foundation knowledge for LoRA implementation",
      duration: "30 min",
      level: "Beginner"
    },
    {
      title: "Setting Up Your LoRA Training Environment",
      description: "Complete setup guide for development environment",
      duration: "20 min",
      level: "Beginner"
    },
    {
      title: "Implementing Custom LoRA Layers",
      description: "Build your own LoRA implementations from scratch",
      duration: "75 min",
      level: "Advanced"
    },
    {
      title: "Memory Optimization Techniques",
      description: "Reduce memory usage during training and inference",
      duration: "50 min",
      level: "Intermediate"
    },
    {
      title: "LoRA for Computer Vision Models",
      description: "Apply LoRA techniques to image classification and generation",
      duration: "65 min",
      level: "Intermediate"
    },
    {
      title: "Scaling LoRA to Production",
      description: "Best practices for deploying LoRA models at scale",
      duration: "40 min",
      level: "Advanced"
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="text-center">
            <BookOpen className="w-16 h-16 mx-auto mb-4" />
            <h1 className="text-4xl md:text-5xl font-bold mb-4">LoRA & Context AI Tutorials</h1>
            <p className="text-xl text-blue-100 max-w-3xl mx-auto">
              Master Low-Rank Adaptation and context understanding with our comprehensive tutorial library
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center mt-8">
              <Link 
                href="/tutorials/getting-started"
                className="bg-white text-blue-600 px-8 py-3 rounded-lg hover:bg-blue-50 transition-colors font-medium flex items-center gap-2"
              >
                <Play className="w-5 h-5" />
                Start Learning
              </Link>
              <Link 
                href="/downloads"
                className="border-2 border-white text-white px-8 py-3 rounded-lg hover:bg-white/10 transition-colors font-medium flex items-center gap-2"
              >
                <Download className="w-5 h-5" />
                Download Resources
              </Link>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Featured Tutorials */}
        <section className="mb-16">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-3xl font-bold text-gray-900">Featured Tutorials</h2>
            <Link href="/tutorials/all" className="text-blue-600 hover:text-blue-700 font-medium flex items-center gap-2">
              View All <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {featuredTutorials.map((tutorial) => (
              <Link key={tutorial.id} href={tutorial.href} className="group">
                <div className="bg-white rounded-2xl shadow-sm hover:shadow-md transition-shadow overflow-hidden">
                  <div className="aspect-video bg-gray-200">
                    <img 
                      src={tutorial.image} 
                      alt={tutorial.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                  <div className="p-6">
                    <div className="flex items-center justify-between mb-3">
                      <span className="text-sm font-medium text-blue-600 bg-blue-50 px-3 py-1 rounded-full">
                        {tutorial.category}
                      </span>
                      <span className="text-sm text-gray-500 flex items-center gap-1">
                        <Users className="w-4 h-4" />
                        {tutorial.views}
                      </span>
                    </div>
                    <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-blue-600 transition-colors">
                      {tutorial.title}
                    </h3>
                    <p className="text-gray-600 mb-4">
                      {tutorial.description}
                    </p>
                    <div className="flex items-center justify-between text-sm text-gray-500">
                      <div className="flex items-center gap-4">
                        <span className="flex items-center gap-1">
                          <Clock className="w-4 h-4" />
                          {tutorial.duration}
                        </span>
                        <span className={`px-2 py-1 rounded text-xs font-medium ${
                          tutorial.level === 'Beginner' ? 'bg-green-100 text-green-700' :
                          tutorial.level === 'Intermediate' ? 'bg-yellow-100 text-yellow-700' :
                          'bg-red-100 text-red-700'
                        }`}>
                          {tutorial.level}
                        </span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Star className="w-4 h-4 text-yellow-400 fill-current" />
                        <span>4.8</span>
                      </div>
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* Tutorial Categories */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold text-gray-900 mb-8">Browse by Category</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {tutorialCategories.map((category) => {
              const colorClasses: Record<string, string> = {
                blue: "from-blue-50 to-blue-100 border-blue-200 text-blue-800",
                purple: "from-purple-50 to-purple-100 border-purple-200 text-purple-800",
                green: "from-green-50 to-green-100 border-green-200 text-green-800",
                orange: "from-orange-50 to-orange-100 border-orange-200 text-orange-800",
                red: "from-red-50 to-red-100 border-red-200 text-red-800",
                indigo: "from-indigo-50 to-indigo-100 border-indigo-200 text-indigo-800"
              };
              
              return (
                <Link key={category.name} href={`/tutorials/category/${category.name.toLowerCase().replace(' ', '-')}`}>
                  <div className={`bg-gradient-to-r ${colorClasses[category.color] || 'from-blue-50 to-blue-100 border-blue-200 text-blue-800'} border-2 rounded-xl p-6 hover:scale-105 transition-transform`}>
                    <div className="flex items-center justify-between mb-3">
                      <h3 className="text-lg font-bold">{category.name}</h3>
                      <span className="text-sm font-medium px-2 py-1 bg-white/50 rounded">
                        {category.count} tutorials
                      </span>
                    </div>
                    <p className="text-sm opacity-80">{category.description}</p>
                  </div>
                </Link>
              );
            })}
          </div>
        </section>

        {/* Recent Tutorials */}
        <section>
          <h2 className="text-3xl font-bold text-gray-900 mb-8">Recent Tutorials</h2>
          <div className="bg-white rounded-2xl shadow-sm overflow-hidden">
            <div className="divide-y divide-gray-200">
              {allTutorials.map((tutorial, index) => (
                <div key={index} className="p-6 hover:bg-gray-50 transition-colors">
                  <div className="flex items-center justify-between">
                    <div className="flex-1">
                      <h3 className="text-lg font-semibold text-gray-900 mb-2">
                        {tutorial.title}
                      </h3>
                      <p className="text-gray-600 mb-3">
                        {tutorial.description}
                      </p>
                      <div className="flex items-center gap-4 text-sm text-gray-500">
                        <span className="flex items-center gap-1">
                          <Clock className="w-4 h-4" />
                          {tutorial.duration}
                        </span>
                        <span className={`px-2 py-1 rounded text-xs font-medium ${
                          tutorial.level === 'Beginner' ? 'bg-green-100 text-green-700' :
                          tutorial.level === 'Intermediate' ? 'bg-yellow-100 text-yellow-700' :
                          'bg-red-100 text-red-700'
                        }`}>
                          {tutorial.level}
                        </span>
                      </div>
                    </div>
                    <ArrowRight className="w-5 h-5 text-gray-400 ml-4" />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Call to Action */}
        <section className="mt-16 text-center">
          <div className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-2xl p-12">
            <h3 className="text-3xl font-bold mb-4">Ready to Start Your LoRA Journey?</h3>
            <p className="text-xl text-indigo-100 mb-8 max-w-2xl mx-auto">
              Join thousands of AI practitioners who have mastered LoRA techniques with our tutorials
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link 
                href="/tutorials/getting-started"
                className="bg-white text-indigo-600 px-8 py-3 rounded-lg hover:bg-indigo-50 transition-colors font-medium"
              >
                Start First Tutorial
              </Link>
              <Link 
                href="/community"
                className="border-2 border-white text-white px-8 py-3 rounded-lg hover:bg-white/10 transition-colors font-medium"
              >
                Join Community
              </Link>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}