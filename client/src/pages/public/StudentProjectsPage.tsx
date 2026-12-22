import React, { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { Badge } from '../../components/ui/Badge';
import { ProjectPreviewModal } from '../../components/modals/ProjectPreviewModal';
import { studentProjects, StudentProject } from '../../data/studentProjects';

export const StudentProjectsPage: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<string>('ALL');
  const [selectedProject, setSelectedProject] = useState<StudentProject | null>(null);

  const filtered = studentProjects.filter((p) => {
    if (activeCategory === 'ALL') return true;
    return p.category === activeCategory;
  });

  return (
    <div className="min-h-screen bg-slate-50 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <Badge variant="primary" className="mb-2">Student Showcase</Badge>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-navy-950 font-display tracking-tight mb-2">
            Student Projects
          </h1>
          <p className="text-sm sm:text-base text-slate-600">
            Real Projects. Usable Skills. Tap any project to inspect what the student built, tools used, and outcome.
          </p>

          {/* Filter Pills */}
          <div className="flex flex-wrap items-center justify-center gap-2 mt-8">
            {[
              { id: 'ALL', label: 'All Projects' },
              { id: 'AI', label: 'AI Tools' },
              { id: 'CODING', label: 'Coding' },
              { id: 'VIDEO', label: 'Video Editing' },
              { id: 'FREELANCING', label: 'Freelancing & Portfolios' },
            ].map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => setActiveCategory(cat.id)}
                className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all ${
                  activeCategory === cat.id
                    ? 'bg-brand-500 text-white shadow-md shadow-brand-500/25'
                    : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-100'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {filtered.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setSelectedProject(item)}
              className="text-left bg-white rounded-2xl overflow-hidden border border-slate-200 shadow-soft hover:shadow-card hover:border-brand-300 hover:-translate-y-1 active:scale-[0.98] transition-all group flex flex-col justify-between cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-500"
            >
              <div>
                <div className="relative h-48 overflow-hidden bg-navy-900">
                  <img
                    src={item.thumbnail}
                    alt={item.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-navy-950/60 via-transparent to-transparent" />
                  <span className="absolute top-3 left-3 bg-navy-950/80 backdrop-blur-sm text-white text-[10px] font-bold px-2.5 py-0.5 rounded-md">
                    {item.grade}
                  </span>
                  <span className="absolute bottom-3 right-3 bg-white/95 text-navy-950 text-[10px] font-bold px-2.5 py-1 rounded-full shadow-md flex items-center gap-1 group-hover:bg-brand-500 group-hover:text-white transition-colors">
                    Open <ArrowRight className="w-3 h-3" />
                  </span>
                </div>

                <div className="p-5">
                  <span className="text-[11px] font-bold text-brand-600 uppercase tracking-wider">
                    {item.categoryLabel}
                  </span>
                  <h3 className="text-base font-bold text-slate-900 mt-1 mb-1 group-hover:text-brand-700 transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-xs text-slate-500 line-clamp-2 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>

              <div className="px-5 py-3.5 border-t border-slate-100 flex items-center justify-between text-xs text-slate-400">
                <span className="font-semibold text-slate-600 truncate pr-2">{item.student}</span>
                <span className="text-brand-600 font-bold shrink-0 group-hover:underline">View →</span>
              </div>
            </button>
          ))}
        </div>
      </div>

      <ProjectPreviewModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </div>
  );
};
