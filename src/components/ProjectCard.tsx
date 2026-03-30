import { motion } from 'framer-motion'
import type { Project } from '../types'

interface ProjectCardProps {
  project: Project
}

function ProjectCard({ project }: ProjectCardProps) {
  return (
    <motion.article 
      whileHover={{ y: -10, boxShadow: "0 30px 60px -12px rgba(99, 102, 241, 0.15)" }} 
      className="bento-card group flex flex-col !p-0 overflow-hidden border-indigo-50/50 bg-white"
    >
      <div className="relative overflow-hidden aspect-[16/10]">
        <img 
          src={project.image} 
          alt={project.name} 
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" 
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
      </div>
      
      <div className="p-8">
        <h3 className="text-2xl font-black text-slate-900 leading-tight group-hover:text-indigo-600 transition-colors">
          {project.name}
        </h3>
        <p className="mt-4 text-sm font-medium leading-relaxed text-slate-500 line-clamp-2">
          {project.description}
        </p>
        
        <div className="mt-6 space-y-4">
          <div className="flex flex-wrap gap-2">
            {project.technologies.slice(0, 3).map((tech) => (
              <span key={tech} className="rounded-lg bg-slate-50 px-3 py-1.5 text-[10px] font-black uppercase tracking-wider text-slate-500 border border-slate-100">
                {tech}
              </span>
            ))}
            {project.technologies.length > 3 && (
              <span className="rounded-lg bg-indigo-50 px-3 py-1.5 text-[10px] font-black uppercase tracking-wider text-indigo-600 border border-indigo-100">
                +{project.technologies.length - 3}
              </span>
            )}
          </div>
          
          <div className="flex items-center justify-between pt-6 border-t border-slate-50">
            <span className="text-xs font-bold text-slate-400">Team: <span className="text-indigo-500">{project.team}</span></span>
            <button type="button" className="text-sm font-black text-indigo-600 hover:text-indigo-700 transition-colors">
              Chi tiết →
            </button>
          </div>
        </div>
      </div>
    </motion.article>
  )
}


export default ProjectCard
