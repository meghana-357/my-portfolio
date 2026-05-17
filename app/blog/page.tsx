import Link from 'next/link';
import { getAllBlogPosts } from '@/lib/blogData';
import { Calendar, Clock, ArrowRight, ArrowLeft } from 'lucide-react';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Blog | Pasumarthi Meghana',
  description: 'Technical articles on AI, NLP, Computer Vision, and Deep Learning',
};

export default function BlogPage() {
  const posts = getAllBlogPosts();

  return (
    <main className="min-h-screen bg-slate-950 pt-20">
      {/* Back to Home */}
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Link 
          href="/"
          className="inline-flex items-center gap-2 text-slate-400 hover:text-blue-400 transition-colors group"
        >
          <ArrowLeft size={20} className="group-hover:-translate-x-1 transition-transform" />
          Back to Home
        </Link>
      </div>

      {/* Hero Section */}
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pb-12">
        <h1 className="text-5xl md:text-6xl font-bold mb-6">
          <span className="gradient-text">Technical Blog</span>
        </h1>
        <p className="text-xl text-slate-400 max-w-3xl">
          Deep dives into AI, NLP, Computer Vision, and Deep Learning. Exploring the technical challenges and solutions in real-world applications.
        </p>
      </div>

      {/* Blog Posts Grid */}
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">
        <div className="space-y-8">
          {posts.map((post, index) => (
            <Link key={index} href={`/blog/${post.slug}`}>
              <article className="glass p-8 rounded-2xl hover:glow-blue transition-all duration-300 group cursor-pointer">
                <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4 mb-4">
                  <div className="flex-1">
                    <h2 className="text-3xl font-bold text-white group-hover:text-blue-400 transition-colors mb-3">
                      {post.title}
                    </h2>
                    <div className="flex flex-wrap items-center gap-4 text-slate-400 text-sm mb-4">
                      <div className="flex items-center gap-2">
                        <Calendar size={16} />
                        <span>{post.date}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Clock size={16} />
                        <span>{post.readTime}</span>
                      </div>
                    </div>
                  </div>
                  <ArrowRight 
                    size={24} 
                    className="text-blue-400 group-hover:translate-x-2 transition-transform flex-shrink-0" 
                  />
                </div>

                <p className="text-slate-300 leading-relaxed mb-6">
                  {post.excerpt}
                </p>

                <div className="flex flex-wrap gap-2">
                  {post.tags.map((tag, tagIndex) => (
                    <span
                      key={tagIndex}
                      className="px-3 py-1 bg-blue-500/10 border border-blue-500/30 rounded-full text-xs text-blue-400"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </article>
            </Link>
          ))}
        </div>

        {/* Empty State if no posts */}
        {posts.length === 0 && (
          <div className="glass p-12 rounded-2xl text-center">
            <p className="text-slate-400 text-lg">No blog posts yet. Check back soon!</p>
          </div>
        )}
      </div>
    </main>
  );
}
