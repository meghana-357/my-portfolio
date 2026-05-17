import { notFound } from 'next/navigation';
import { getProjectBySlug, getAllProjectSlugs } from '@/lib/projectsData';
import Link from 'next/link';
import { ArrowLeft, Calendar, Code2, Database, Lightbulb, Wrench } from 'lucide-react';
import { Metadata } from 'next';

interface ProjectPageProps {
  params: {
    slug: string;
  };
}

export async function generateStaticParams() {
  const slugs = getAllProjectSlugs();
  return slugs.map((slug) => ({
    slug: slug,
  }));
}

export async function generateMetadata({ params }: ProjectPageProps): Promise<Metadata> {
  const project = getProjectBySlug(params.slug);
  
  if (!project) {
    return {
      title: 'Project Not Found',
    };
  }

  return {
    title: `${project.title} | Pasumarthi Meghana`,
    description: project.description,
  };
}

export default function ProjectPage({ params }: ProjectPageProps) {
  const project = getProjectBySlug(params.slug);

  if (!project) {
    notFound();
  }

  return (
    <main className="min-h-screen bg-slate-950 pt-20">
      {/* Back Button */}
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Link 
          href="/#projects"
          className="inline-flex items-center gap-2 text-slate-400 hover:text-blue-400 transition-colors group"
        >
          <ArrowLeft size={20} className="group-hover:-translate-x-1 transition-transform" />
          Back to Projects
        </Link>
      </div>

      {/* Hero Section */}
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pb-12">
        <div className={`h-2 w-32 bg-gradient-to-r ${project.gradient} rounded-full mb-8`}></div>
        
        <h1 className="text-4xl md:text-5xl font-bold mb-4">
          <span className="gradient-text">{project.title}</span>
        </h1>

        <div className="flex items-center gap-2 text-slate-400 mb-6">
          <Calendar size={18} />
          <span>{project.period}</span>
        </div>

        <div className="flex flex-wrap gap-2 mb-8">
          {project.tech.map((tech, index) => (
            <span
              key={index}
              className="px-4 py-2 bg-slate-800/50 border border-slate-700 rounded-full text-sm text-slate-300"
            >
              {tech}
            </span>
          ))}
        </div>

        <p className="text-lg text-slate-300 leading-relaxed mb-12">
          {project.description}
        </p>
      </div>

      {/* Content Sections */}
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12 pb-20">
        {/* Architecture */}
        <section className="glass p-8 rounded-2xl">
          <div className="flex items-center gap-3 mb-6">
            <Wrench className="text-blue-400" size={28} />
            <h2 className="text-3xl font-bold text-white">Architecture</h2>
          </div>
          <p className="text-slate-300 leading-relaxed text-lg">
            {project.architecture}
          </p>
        </section>

        {/* Dataset & Processing */}
        <section className="glass p-8 rounded-2xl">
          <div className="flex items-center gap-3 mb-6">
            <Database className="text-purple-400" size={28} />
            <h2 className="text-3xl font-bold text-white">Dataset & Processing</h2>
          </div>
          <p className="text-slate-300 leading-relaxed text-lg">
            {project.datasetProcessing}
          </p>
        </section>

        {/* Challenges */}
        <section className="glass p-8 rounded-2xl">
          <div className="flex items-center gap-3 mb-6">
            <Lightbulb className="text-yellow-400" size={28} />
            <h2 className="text-3xl font-bold text-white">Challenges & Solutions</h2>
          </div>
          <p className="text-slate-300 leading-relaxed text-lg">
            {project.challenges}
          </p>
        </section>

        {/* Code Snippet */}
        <section className="glass p-8 rounded-2xl">
          <div className="flex items-center gap-3 mb-6">
            <Code2 className="text-green-400" size={28} />
            <h2 className="text-3xl font-bold text-white">Code Implementation</h2>
          </div>
          <div className="relative">
            <div className="absolute top-4 right-4 px-3 py-1 bg-slate-700 rounded text-xs text-slate-300 font-mono">
              {project.codeLanguage}
            </div>
            <pre className="bg-slate-900 p-6 rounded-xl overflow-x-auto border border-slate-700">
              <code className="text-sm text-slate-300 font-mono leading-relaxed">
                {project.codeSnippet}
              </code>
            </pre>
          </div>
        </section>

        {/* Back to Projects CTA */}
        <div className="text-center pt-8">
          <Link
            href="/#projects"
            className="inline-flex items-center gap-2 px-8 py-3 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full font-semibold hover:shadow-lg hover:shadow-blue-500/50 transition-all duration-300"
          >
            <ArrowLeft size={20} />
            View All Projects
          </Link>
        </div>
      </div>
    </main>
  );
}
