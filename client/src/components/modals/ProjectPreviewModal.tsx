import React from 'react';
import { Link } from 'react-router-dom';
import {
  CheckCircle2,
  Clock,
  GraduationCap,
  School,
  Sparkles,
  ArrowRight,
  User,
} from 'lucide-react';
import { Modal } from '../ui/Modal';
import { Button } from '../ui/Button';
import { StudentProject } from '../../data/studentProjects';

interface ProjectPreviewModalProps {
  project: StudentProject | null;
  onClose: () => void;
  showViewAllButton?: boolean;
}

export const ProjectPreviewModal: React.FC<ProjectPreviewModalProps> = ({
  project,
  onClose,
  showViewAllButton = false,
}) => {
  if (!project) return null;

  return (
    <Modal
      isOpen={!!project}
      onClose={onClose}
      title={project.title}
      subtitle={`${project.categoryLabel} • ${project.grade}`}
      maxWidth="2xl"
    >
      <div className="space-y-5">
        {/* Hero Thumbnail */}
        <div className="rounded-2xl overflow-hidden border border-slate-200 relative h-52 sm:h-64 bg-navy-900">
          <img
            src={project.thumbnail}
            alt={project.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-navy-950/80 via-navy-950/15 to-transparent" />
          <div className="absolute top-3 left-3 flex items-center gap-2">
            <span className="bg-brand-500 text-white text-[11px] font-bold px-2.5 py-1 rounded-full shadow-md">
              {project.categoryLabel}
            </span>
            <span className="bg-navy-950/80 backdrop-blur-sm text-white text-[11px] font-semibold px-2.5 py-1 rounded-full">
              {project.grade}
            </span>
          </div>
          <div className="absolute bottom-3 left-4 right-4 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-slate-200">
            <span className="inline-flex items-center gap-1.5 font-semibold text-white">
              <User className="w-3.5 h-3.5 text-brand-300" />
              {project.student}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <School className="w-3.5 h-3.5 text-brand-300" />
              {project.school}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Clock className="w-3.5 h-3.5 text-brand-300" />
              {project.duration}
            </span>
          </div>
        </div>

        {/* Summary */}
        <div>
          <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-1.5">
            About This Project
          </h4>
          <p className="text-sm text-slate-600 leading-relaxed">{project.description}</p>
        </div>

        {/* What the student built */}
        <div className="bg-slate-50 rounded-2xl p-4 border border-slate-200/80">
          <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-2.5 flex items-center gap-1.5">
            <GraduationCap className="w-4 h-4 text-brand-600" />
            Key Highlights
          </h4>
          <ul className="space-y-2">
            {project.highlights.map((item) => (
              <li key={item} className="flex items-start gap-2 text-xs sm:text-sm text-slate-700">
                <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Outcome */}
        <div className="flex items-start gap-2.5 bg-brand-50 border border-brand-100 rounded-xl p-3.5">
          <Sparkles className="w-4 h-4 text-brand-600 shrink-0 mt-0.5" />
          <p className="text-xs sm:text-sm text-navy-900">
            <span className="font-bold">Outcome:</span> {project.outcome}
          </p>
        </div>

        {/* Tools */}
        <div>
          <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">
            Tools &amp; Skills Used
          </h4>
          <div className="flex flex-wrap gap-2">
            {project.tools.map((tool) => (
              <span
                key={tool}
                className="text-xs font-semibold px-3 py-1 bg-white text-brand-700 rounded-lg border border-brand-200/80 shadow-sm"
              >
                {tool}
              </span>
            ))}
          </div>
        </div>

        {/* Footer Actions */}
        <div className="pt-3 border-t border-slate-100 flex flex-col-reverse sm:flex-row sm:items-center sm:justify-end gap-2.5">
          {showViewAllButton && (
            <Link to="/projects" onClick={onClose} className="w-full sm:w-auto">
              <Button
                variant="outline"
                size="sm"
                className="w-full sm:w-auto"
                rightIcon={<ArrowRight className="w-3.5 h-3.5" />}
              >
                Explore All Projects
              </Button>
            </Link>
          )}
          <Button variant="primary" size="sm" onClick={onClose} className="w-full sm:w-auto">
            Close Preview
          </Button>
        </div>
      </div>
    </Modal>
  );
};
