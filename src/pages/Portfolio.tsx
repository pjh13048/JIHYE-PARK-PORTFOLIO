import { motion, AnimatePresence } from "motion/react";
import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { Filter } from "lucide-react";

export default function Portfolio() {
  const [projects, setProjects] = useState<any[]>([]);
  const [filter, setFilter] = useState("All");

  useEffect(() => {
    fetch("/api/projects")
      .then((res) => res.json())
      .then((data) => setProjects(data));
  }, []);

  const categories = ["All", "Visual Design", "Motion Graphics", "AI Design"];
  
  const filteredProjects = filter === "All" 
    ? projects 
    : projects.filter(p => p.category === filter);

  return (
    <div className="max-w-7xl mx-auto px-6 py-20">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-8 mb-16">
        <div>
          <h1 className="text-5xl md:text-7xl font-bold tracking-tighter mb-4">Portfolio</h1>
          <p className="text-gray-500">창의적인 시각과 기술의 조화</p>
        </div>
        
        <div className="flex flex-wrap gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`px-6 py-2 rounded-full text-sm font-medium transition-all ${
                filter === cat 
                  ? "bg-primary text-black shadow-lg shadow-primary/20" 
                  : "bg-zinc-900 text-gray-400 hover:bg-zinc-800"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      <motion.div 
        layout
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
      >
        <AnimatePresence mode="popLayout">
          {filteredProjects.map((project) => (
            <motion.div
              key={project.id}
              layout
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.4 }}
              className="group"
            >
              <Link to={`/portfolio/${project.id}`}>
                <div className="relative aspect-[4/3] overflow-hidden rounded-2xl mb-6 bg-zinc-900">
                  <img
                    src={project.thumbnail}
                    alt={project.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col items-center justify-center p-8 text-center">
                    <p className="text-xs font-bold tracking-widest uppercase text-primary mb-2">{project.category}</p>
                    <h3 className="text-2xl font-bold text-white mb-4">{project.title}</h3>
                    <span className="px-6 py-2 bg-white text-black text-xs font-bold rounded-full">
                      View Details
                    </span>
                  </div>
                </div>
                <div className="flex justify-between items-center">
                  <h3 className="text-xl font-bold group-hover:text-primary transition-colors">{project.title}</h3>
                  <span className="text-sm text-gray-600 font-mono">{project.year}</span>
                </div>
              </Link>
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>

      {filteredProjects.length === 0 && (
        <div className="py-40 text-center">
          <p className="text-gray-500 text-lg">해당 카테고리의 프로젝트가 아직 없습니다.</p>
        </div>
      )}
    </div>
  );
}
