import Link from 'next/link';
import { Calendar, Clock, User, ArrowRight, TrendingUp, Eye, MessageCircle, Search, Filter } from 'lucide-react';

export default function BlogPage() {
  const featuredPost = {
    title: "The Future of LoRA: Trends and Innovations in Parameter-Efficient Fine-Tuning",
    excerpt: "Explore the latest developments in Low-Rank Adaptation techniques, from QLoRA to multi-modal applications, and what they mean for the future of AI model training.",
    author: "Dr. Sarah Chen",
    date: "Jan 15, 2025",
    readTime: "8 min read",
    views: "12.5K",
    comments: 47,
    image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=800&h=400&fit=crop&crop=center",
    tags: ["LoRA", "Research", "Trends", "Future"]
  };

  const recentPosts = [
    {
      title: "Optimizing Memory Usage in Large-Scale LoRA Training",
      excerpt: "Learn advanced techniques to reduce memory consumption during LoRA training while maintaining performance.",
      author: "Alex Rodriguez",
      date: "Jan 12, 2025",
      readTime: "6 min read",
      category: "Technical",
      image: "https://images.unsplash.com/photo-1518432031352-d6fc5c10da5a?w=400&h=200&fit=crop&crop=center"
    },
    {
      title: "Context Window Scaling: From 2K to 1M Tokens",
      excerpt: "Deep dive into the evolution of context windows and techniques for handling extremely long sequences.",
      author: "Maria Petrov",
      date: "Jan 10, 2025",
      readTime: "10 min read",
      category: "Research",
      image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=400&h=200&fit=crop&crop=center"
    },
    {
      title: "Real-World LoRA Applications: Case Studies from Industry",
      excerpt: "Explore how major tech companies are using LoRA techniques in production environments.",
      author: "David Kim",
      date: "Jan 8, 2025",
      readTime: "7 min read",
      category: "Industry",
      image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=400&h=200&fit=crop&crop=center"
    },
    {
      title: "Attention Mechanisms Explained: The Foundation of Modern AI",
      excerpt: "A comprehensive guide to understanding attention mechanisms and their role in transformer models.",
      author: "Lisa Wang",
      date: "Jan 5, 2025",
      readTime: "12 min read",
      category: "Tutorial",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=200&fit=crop&crop=center"
    },
    {
      title: "Building Custom LoRA Implementations: A Developer's Guide",
      excerpt: "Step-by-step tutorial on creating your own LoRA implementations from scratch using PyTorch.",
      author: "Michael Zhang",
      date: "Jan 3, 2025",
      readTime: "15 min read",
      category: "Development",
      image: "https://images.unsplash.com/photo-1555949963-aa79dcee981c?w=400&h=200&fit=crop&crop=center"
    },
    {
      title: "Quantization Techniques: Making AI Models More Efficient",
      excerpt: "Explore various quantization methods and their impact on model performance and deployment.",
      author: "Emma Thompson",
      date: "Dec 30, 2024",
      readTime: "9 min read",
      category: "Optimization",
      image: "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=400&h=200&fit=crop&crop=center"
    }
  ];

  const categories = [
    { name: "All Posts", count: 247, active: true },
    { name: "LoRA Techniques", count: 89 },
    { name: "Context Understanding", count: 56 },
    { name: "Research Papers", count: 34 },
    { name: "Industry News", count: 23 },
    { name: "Tutorials", count: 45 }
  ];

  const trendingTopics = [
    "LoRA optimization",
    "Context windows",
    "Parameter efficiency",
    "QLoRA implementation",
    "Multi-modal AI",
    "Transformer architecture",
    "Attention mechanisms",
    "Model quantization"
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-purple-600 to-indigo-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">LoRA & AI Research Blog</h1>
            <p className="text-xl text-purple-100 max-w-3xl mx-auto">
              Latest insights, research, and tutorials on LoRA, context understanding, and AI model optimization
            </p>
            
            {/* Search Bar */}
            <div className="max-w-2xl mx-auto mt-8">
              <div className="relative">
                <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                <input 
                  type="text" 
                  placeholder="Search articles, tutorials, and research..."
                  className="w-full pl-12 pr-4 py-4 rounded-xl text-gray-900 placeholder-gray-500 focus:ring-2 focus:ring-purple-300 focus:outline-none"
                />
                <button className="absolute right-2 top-1/2 transform -translate-y-1/2 bg-purple-600 text-white px-6 py-2 rounded-lg hover:bg-purple-700 transition-colors">
                  Search
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid lg:grid-cols-4 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-3">
            {/* Featured Post */}
            <section className="mb-12">
              <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
                <div className="aspect-video">
                  <img 
                    src={featuredPost.image} 
                    alt={featuredPost.title}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-8">
                  <div className="flex flex-wrap gap-2 mb-4">
                    {featuredPost.tags.map(tag => (
                      <span key={tag} className="text-sm font-medium text-purple-600 bg-purple-50 px-3 py-1 rounded-full">
                        {tag}
                      </span>
                    ))}
                  </div>
                  <h2 className="text-3xl font-bold text-gray-900 mb-4">
                    <Link href="/blog/future-of-lora" className="hover:text-purple-600 transition-colors">
                      {featuredPost.title}
                    </Link>
                  </h2>
                  <p className="text-lg text-gray-600 mb-6">{featuredPost.excerpt}</p>
                  
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-6 text-sm text-gray-500">
                      <div className="flex items-center gap-2">
                        <User className="w-4 h-4" />
                        {featuredPost.author}
                      </div>
                      <div className="flex items-center gap-2">
                        <Calendar className="w-4 h-4" />
                        {featuredPost.date}
                      </div>
                      <div className="flex items-center gap-2">
                        <Clock className="w-4 h-4" />
                        {featuredPost.readTime}
                      </div>
                    </div>
                    
                    <div className="flex items-center gap-4 text-sm text-gray-500">
                      <div className="flex items-center gap-1">
                        <Eye className="w-4 h-4" />
                        {featuredPost.views}
                      </div>
                      <div className="flex items-center gap-1">
                        <MessageCircle className="w-4 h-4" />
                        {featuredPost.comments}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* Filter Bar */}
            <div className="flex items-center justify-between mb-8">
              <h3 className="text-2xl font-bold text-gray-900">Recent Articles</h3>
              <div className="flex items-center gap-4">
                <button className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors">
                  <Filter className="w-4 h-4" />
                  Filter
                </button>
                <select className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500">
                  <option>Latest First</option>
                  <option>Most Popular</option>
                  <option>Most Viewed</option>
                </select>
              </div>
            </div>

            {/* Recent Posts Grid */}
            <section>
              <div className="grid md:grid-cols-2 gap-8">
                {recentPosts.map((post, index) => (
                  <article key={index} className="bg-white rounded-xl shadow-sm hover:shadow-md transition-shadow overflow-hidden">
                    <div className="aspect-video">
                      <img 
                        src={post.image} 
                        alt={post.title}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="p-6">
                      <div className="flex items-center justify-between mb-3">
                        <span className="text-sm font-medium text-purple-600 bg-purple-50 px-3 py-1 rounded-full">
                          {post.category}
                        </span>
                        <span className="text-sm text-gray-500">{post.readTime}</span>
                      </div>
                      
                      <h3 className="text-xl font-bold text-gray-900 mb-3 hover:text-purple-600 transition-colors">
                        <Link href={`/blog/${post.title.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`}>
                          {post.title}
                        </Link>
                      </h3>
                      
                      <p className="text-gray-600 mb-4">{post.excerpt}</p>
                      
                      <div className="flex items-center justify-between text-sm text-gray-500">
                        <div className="flex items-center gap-4">
                          <div className="flex items-center gap-1">
                            <User className="w-4 h-4" />
                            {post.author}
                          </div>
                          <div className="flex items-center gap-1">
                            <Calendar className="w-4 h-4" />
                            {post.date}
                          </div>
                        </div>
                        <ArrowRight className="w-4 h-4" />
                      </div>
                    </div>
                  </article>
                ))}
              </div>
              
              {/* Load More */}
              <div className="text-center mt-12">
                <button className="bg-purple-600 text-white px-8 py-3 rounded-lg hover:bg-purple-700 transition-colors font-medium">
                  Load More Articles
                </button>
              </div>
            </section>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1">
            {/* Categories */}
            <div className="bg-white rounded-xl shadow-sm p-6 mb-8">
              <h4 className="text-lg font-bold text-gray-900 mb-4">Categories</h4>
              <div className="space-y-2">
                {categories.map(category => (
                  <Link 
                    key={category.name}
                    href={`/blog/category/${category.name.toLowerCase().replace(' ', '-')}`}
                    className={`block px-3 py-2 rounded-lg transition-colors ${
                      category.active 
                        ? 'bg-purple-50 text-purple-700 font-medium' 
                        : 'text-gray-600 hover:bg-gray-50'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span>{category.name}</span>
                      <span className="text-sm text-gray-400">({category.count})</span>
                    </div>
                  </Link>
                ))}
              </div>
            </div>

            {/* Trending Topics */}
            <div className="bg-white rounded-xl shadow-sm p-6 mb-8">
              <div className="flex items-center gap-2 mb-4">
                <TrendingUp className="w-5 h-5 text-orange-500" />
                <h4 className="text-lg font-bold text-gray-900">Trending Topics</h4>
              </div>
              <div className="flex flex-wrap gap-2">
                {trendingTopics.map(topic => (
                  <Link 
                    key={topic}
                    href={`/blog/topic/${topic.replace(' ', '-')}`}
                    className="text-sm text-gray-600 bg-gray-100 px-3 py-1 rounded-full hover:bg-purple-50 hover:text-purple-600 transition-colors"
                  >
                    #{topic.replace(' ', '')}
                  </Link>
                ))}
              </div>
            </div>

            {/* Newsletter Signup */}
            <div className="bg-gradient-to-r from-purple-600 to-indigo-600 text-white rounded-xl p-6 mb-8">
              <h4 className="text-lg font-bold mb-2">Stay Updated</h4>
              <p className="text-sm text-purple-100 mb-4">
                Get the latest LoRA research and tutorials delivered to your inbox.
              </p>
              <div className="space-y-3">
                <input 
                  type="email" 
                  placeholder="Your email address"
                  className="w-full px-4 py-2 rounded-lg text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-purple-300"
                />
                <button className="w-full bg-white text-purple-600 px-4 py-2 rounded-lg hover:bg-purple-50 transition-colors font-medium">
                  Subscribe
                </button>
              </div>
            </div>

            {/* Popular Posts */}
            <div className="bg-white rounded-xl shadow-sm p-6">
              <h4 className="text-lg font-bold text-gray-900 mb-4">Popular This Week</h4>
              <div className="space-y-4">
                {recentPosts.slice(0, 3).map((post, index) => (
                  <Link key={index} href="#" className="block group">
                    <div className="flex gap-3">
                      <div className="w-16 h-16 bg-gray-200 rounded-lg overflow-hidden flex-shrink-0">
                        <img 
                          src={post.image} 
                          alt={post.title}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div>
                        <h5 className="font-medium text-gray-900 group-hover:text-purple-600 transition-colors line-clamp-2">
                          {post.title}
                        </h5>
                        <div className="flex items-center gap-2 text-sm text-gray-500 mt-1">
                          <Clock className="w-3 h-3" />
                          {post.readTime}
                        </div>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}