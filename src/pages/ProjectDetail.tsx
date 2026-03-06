import { motion } from "motion/react";
import React, { useState, useEffect } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { ArrowLeft, ExternalLink, Calendar, User, Wrench, Target } from "lucide-react";

export default function ProjectDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [project, setProject] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/projects")
      .then((res) => res.json())
      .then((data) => {
        const found = data.find((p: any) => p.id === Number(id));
        if (found) {
          setProject(found);
        } else {
          navigate("/portfolio");
        }
        setLoading(false);
      });
  }, [id, navigate]);

  if (loading) return <div className="min-h-screen flex items-center justify-center">Loading...</div>;
  if (!project) return null;

  return (
    <div className="max-w-7xl mx-auto px-6 py-20">
      <Link to="/portfolio" className="inline-flex items-center gap-2 text-gray-500 hover:text-primary transition-colors mb-12 group">
        <ArrowLeft size={20} className="group-hover:-translate-x-1 transition-transform" /> Back to Portfolio
      </Link>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-16 mb-20">
          <div className="lg:col-span-2">
            <h1 className="text-5xl md:text-7xl font-bold tracking-tighter mb-8">{project.title}</h1>
            <p className="text-xl text-gray-400 font-light leading-relaxed mb-12">
              {project.description}
            </p>
            
            <div className="aspect-video rounded-3xl overflow-hidden bg-zinc-900 border border-white/5">
              <img
                src={project.thumbnail}
                alt={project.title}
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
          </div>

          <div className="space-y-12">
            <div className="grid grid-cols-1 gap-8 p-8 bg-zinc-900/50 border border-white/5 rounded-3xl">
              <div className="flex items-start gap-4">
                <Calendar className="text-primary mt-1" size={20} />
                <div>
                  <p className="text-xs text-gray-500 uppercase tracking-widest mb-1">Year</p>
                  <p className="font-bold">{project.year}</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <User className="text-primary mt-1" size={20} />
                <div>
                  <p className="text-xs text-gray-500 uppercase tracking-widest mb-1">Role</p>
                  <p className="font-bold">{project.role}</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <Wrench className="text-primary mt-1" size={20} />
                <div>
                  <p className="text-xs text-gray-500 uppercase tracking-widest mb-1">Tools</p>
                  <p className="font-bold">{project.tools}</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <Target className="text-primary mt-1" size={20} />
                <div>
                  <p className="text-xs text-gray-500 uppercase tracking-widest mb-1">Category</p>
                  <p className="font-bold">{project.category}</p>
                </div>
              </div>
            </div>

            <div className="p-8 border border-primary/20 rounded-3xl bg-primary/5">
              <h4 className="text-lg font-bold mb-4 text-primary">Outcome</h4>
              <p className="text-gray-300 leading-relaxed">
                {project.outcome}
              </p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-20 py-20 border-t border-white/5">
          <div>
            <h2 className="text-3xl font-bold mb-8">Concept</h2>
            <p className="text-gray-400 leading-relaxed text-lg">
              {project.concept}
            </p>
          </div>
          <div>
            <h2 className="text-3xl font-bold mb-8">Process</h2>
            <div className="space-y-6">
              {[
                { step: "01", title: "Research", desc: "시장 분석 및 레퍼런스 수집" },
                { step: "02", title: "Idea", desc: "브레인스토밍 및 컨셉 도출" },
                { step: "03", title: "Design", desc: "비주얼 제작 및 피드백 반영" },
                { step: "04", title: "Result", desc: "최종 결과물 도출 및 전달" },
              ].map((item) => (
                <div key={item.step} className="flex gap-6 items-center p-4 bg-zinc-900/30 rounded-2xl border border-white/5">
                  <span className="text-2xl font-bold text-primary/30">{item.step}</span>
                  <div>
                    <h4 className="font-bold">{item.title}</h4>
                    <p className="text-sm text-gray-500">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {project.images && project.images.length > 0 && (
          <div className="py-20 border-t border-white/5">
            <h2 className="text-3xl font-bold mb-12">Gallery</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {project.images.map((img: string, i: number) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, scale: 0.95 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="rounded-3xl overflow-hidden bg-zinc-900 border border-white/5"
                >
                  <img
                    src={img}
                    alt={`${project.title} gallery ${i + 1}`}
                    className="w-full h-auto"
                    referrerPolicy="no-referrer"
                  />
                </motion.div>
              ))}
            </div>
          </div>
        )}
      </motion.div>
    </div>
  );
}
