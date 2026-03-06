import { motion } from "motion/react";
import { Link } from "react-router-dom";
import { ArrowRight, Sparkles, Video, Palette, Box, Zap } from "lucide-react";
import { useState, useEffect } from "react";

export default function Home() {
  const [featuredProjects, setFeaturedProjects] = useState<any[]>([]);

  useEffect(() => {
    fetch("/api/projects")
      .then((res) => res.json())
      .then((data) => setFeaturedProjects(data.filter((p: any) => p.is_featured).slice(0, 3)));
  }, []);

  return (
    <div className="overflow-hidden">
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center justify-center px-6 py-20">
        <div className="absolute inset-0 z-0 overflow-hidden">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/20 rounded-full blur-[120px] animate-pulse" />
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-blue-600/10 rounded-full blur-[120px] animate-pulse delay-1000" />
        </div>

        <div className="relative z-10 max-w-5xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="inline-block px-4 py-1.5 mb-6 text-xs font-bold tracking-widest uppercase bg-primary/10 text-primary border border-primary/20 rounded-full">
              Visual / Motion / AI Designer
            </span>
            <h1 className="text-5xl md:text-8xl font-bold tracking-tighter mb-8 leading-[0.9]">
              I Design Visual, <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-primary/80">
                Motion, and AI.
              </span>
            </h1>
            <p className="text-lg md:text-xl text-gray-400 mb-12 max-w-2xl mx-auto font-light leading-relaxed">
              Defining brand value visually and creating futuristic digital experiences 
              through the harmony of technology and sensibility.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
              <Link
                to="/portfolio"
                className="group relative px-8 py-4 bg-white text-black font-bold rounded-full overflow-hidden transition-all hover:scale-105"
              >
                <span className="relative z-10 flex items-center gap-2">
                  View Portfolio <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                </span>
              </Link>
              <Link
                to="/contact"
                className="px-8 py-4 bg-transparent border border-white/20 text-white font-bold rounded-full hover:bg-white/5 transition-all"
              >
                Contact Me
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Featured Work */}
      <section className="py-32 px-6 bg-zinc-950">
        <div className="max-w-7xl mx-auto">
          <div className="flex justify-between items-end mb-16">
            <div>
              <h2 className="text-3xl md:text-5xl font-bold tracking-tight mb-4">Featured Work</h2>
              <p className="text-gray-500">3 Curated Featured Projects</p>
            </div>
            <Link to="/portfolio" className="hidden md:flex items-center gap-2 text-primary font-bold hover:gap-4 transition-all">
              View All <ArrowRight size={20} />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {featuredProjects.map((project, index) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.2 }}
                className="group cursor-pointer"
              >
                <Link to={`/portfolio/${project.id}`}>
                  <div className="relative aspect-[4/3] overflow-hidden rounded-2xl mb-6 bg-zinc-900">
                    <img
                      src={project.thumbnail}
                      alt={project.title}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                      <span className="px-6 py-2 bg-white text-black text-sm font-bold rounded-full transform translate-y-4 group-hover:translate-y-0 transition-transform">
                        View Project
                      </span>
                    </div>
                  </div>
                  <h3 className="text-xl font-bold mb-1 group-hover:text-primary transition-colors">{project.title}</h3>
                  <p className="text-sm text-gray-500 uppercase tracking-widest">{project.category}</p>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Skills Preview */}
      <section className="py-32 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20">
            <h2 className="text-3xl md:text-5xl font-bold mb-6">Expertise</h2>
            <p className="text-gray-500 max-w-xl mx-auto">
              Creating the best results using various tools and technologies.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { icon: <Palette className="text-primary" />, title: "Visual Design", desc: "Brand identity and graphic design" },
              { icon: <Video className="text-primary" />, title: "Motion Graphics", desc: "Vibrant videos and animations" },
              { icon: <Sparkles className="text-primary" />, title: "AI Generation", desc: "Innovative visual production using AI" },
              { icon: <Box className="text-primary" />, title: "3D / Video", desc: "Three-dimensional space and professional video editing" },
            ].map((skill, i) => (
              <div key={i} className="p-8 bg-zinc-900/50 border border-white/5 rounded-3xl hover:border-primary/30 transition-colors">
                <div className="mb-6">{skill.icon}</div>
                <h4 className="text-xl font-bold mb-3">{skill.title}</h4>
                <p className="text-sm text-gray-500 leading-relaxed">{skill.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-32 px-6 bg-primary relative overflow-hidden">
        <div className="absolute top-0 right-0 w-1/2 h-full bg-white/5 skew-x-[-20deg] translate-x-1/2" />
        <div className="max-w-4xl mx-auto text-center relative z-10">
          <h2 className="text-4xl md:text-6xl font-bold mb-8 text-black">I am open for new projects</h2>
          <p className="text-xl text-black/80 mb-12 font-light">
            Looking for partners to create amazing results together.
          </p>
          <Link
            to="/contact"
            className="inline-flex items-center gap-3 px-10 py-5 bg-black text-white font-bold rounded-full hover:bg-black/90 transition-colors"
          >
            Contact Me <ArrowRight size={20} />
          </Link>
        </div>
      </section>
    </div>
  );
}
