import { motion } from "motion/react";
import { User, MapPin, Briefcase, Wrench, Award } from "lucide-react";

export default function About() {
  const tools = [
    "Photoshop", "Illustrator", "After Effects", "Premiere", 
    "Blender", "Midjourney", "Stable Diffusion", "Runway"
  ];

  const experiences = [
    { year: "2025", title: "AI Design Project", desc: "Generative AI based visual campaign" },
    { year: "2024", title: "Motion Graphic Project", desc: "Startup brand identity motion" },
    { year: "2023", title: "Visual Branding", desc: "Corporate identity design" },
  ];

  return (
    <div className="max-w-7xl mx-auto px-6 py-20">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-start"
      >
        {/* Left: Intro */}
        <div>
          <h1 className="text-5xl md:text-7xl font-bold tracking-tighter mb-12 leading-tight">
            안녕하세요. <br />
            디자이너 <span className="text-primary">박지혜</span>입니다.
          </h1>
          <div className="space-y-6 text-lg text-gray-400 font-light leading-relaxed">
            <p>
              시각, 영상, AI 기반 디자인을 통해 브랜드의 이야기를 시각적으로 풀어내는 작업을 합니다.
            </p>
            <p>
              단순히 아름다운 것을 만드는 것을 넘어, 기술과 감각의 조화를 통해 
              사용자에게 새로운 디지털 경험을 제공하는 것을 목표로 합니다.
            </p>
            <p>
              브랜드, 콘텐츠, 디지털 경험을 위한 최적의 비주얼 솔루션을 제안합니다.
            </p>
          </div>

          <div className="mt-16 grid grid-cols-1 sm:grid-cols-2 gap-8">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-zinc-900 rounded-full flex items-center justify-center text-primary">
                <User size={20} />
              </div>
              <div>
                <p className="text-xs text-gray-500 uppercase tracking-widest">Name</p>
                <p className="font-bold">Jihye Park</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-zinc-900 rounded-full flex items-center justify-center text-primary">
                <MapPin size={20} />
              </div>
              <div>
                <p className="text-xs text-gray-500 uppercase tracking-widest">Location</p>
                <p className="font-bold">Seoul, Korea</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-zinc-900 rounded-full flex items-center justify-center text-primary">
                <Briefcase size={20} />
              </div>
              <div>
                <p className="text-xs text-gray-500 uppercase tracking-widest">Specialty</p>
                <p className="font-bold">Visual / Motion / AI</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-zinc-900 rounded-full flex items-center justify-center text-primary">
                <Award size={20} />
              </div>
              <div>
                <p className="text-xs text-gray-500 uppercase tracking-widest">Status</p>
                <p className="font-bold text-green-500">Freelance Available</p>
              </div>
            </div>
          </div>
        </div>

        {/* Right: Tools & Experience */}
        <div className="space-y-16">
          <section>
            <h3 className="text-2xl font-bold mb-8 flex items-center gap-3">
              <span className="w-8 h-px bg-primary" /> Tools
            </h3>
            <div className="flex flex-wrap gap-3">
              {tools.map((tool) => (
                <span key={tool} className="px-5 py-2.5 bg-zinc-900 border border-white/5 rounded-full text-sm hover:border-primary/50 transition-colors">
                  {tool}
                </span>
              ))}
            </div>
          </section>

          <section>
            <h3 className="text-2xl font-bold mb-8 flex items-center gap-3">
              <span className="w-8 h-px bg-primary" /> Experience
            </h3>
            <div className="space-y-8">
              {experiences.map((exp, i) => (
                <div key={i} className="group flex gap-6">
                  <div className="text-primary font-bold text-lg pt-1">{exp.year}</div>
                  <div>
                    <h4 className="text-xl font-bold mb-1 group-hover:text-primary transition-colors">{exp.title}</h4>
                    <p className="text-gray-500 text-sm">{exp.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>
      </motion.div>
    </div>
  );
}
