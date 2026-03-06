import { motion } from "motion/react";
import { Palette, Video, Sparkles, Layout, Monitor, Layers } from "lucide-react";

export default function Category() {
  const categories = [
    {
      icon: <Palette size={40} />,
      title: "Visual Design",
      items: ["포스터 디자인", "브랜드 아이덴티티", "그래픽 디자인", "패키지 디자인"],
      desc: "브랜드의 핵심 가치를 시각적으로 정의하고, 일관된 브랜드 경험을 위한 디자인 시스템을 구축합니다."
    },
    {
      icon: <Video size={40} />,
      title: "Motion / Video",
      items: ["모션 그래픽", "영상 편집", "콘텐츠 영상", "SNS 광고 영상"],
      desc: "정적인 이미지를 넘어 생동감 넘치는 움직임을 통해 메시지를 효과적으로 전달하고 시선을 사로잡습니다."
    },
    {
      icon: <Sparkles size={40} />,
      title: "AI Design",
      items: ["AI 이미지 생성", "AI 기반 비주얼 제작", "AI 영상 제작", "프롬프트 엔지니어링"],
      desc: "최신 AI 기술을 디자인 프로세스에 결합하여 창의적인 한계를 넓히고 효율적인 비주얼 솔루션을 제공합니다."
    }
  ];

  return (
    <div className="max-w-7xl mx-auto px-6 py-20">
      <div className="mb-24">
        <h1 className="text-5xl md:text-7xl font-bold tracking-tighter mb-8">Service Categories</h1>
        <p className="text-xl text-gray-500 max-w-2xl font-light">
          전문적인 기술과 감각을 바탕으로 제공하는 디자인 서비스 분야입니다.
        </p>
      </div>

      <div className="space-y-12">
        {categories.map((cat, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, x: i % 2 === 0 ? -30 : 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="group grid grid-cols-1 lg:grid-cols-2 gap-12 p-12 bg-zinc-950 border border-white/5 rounded-[3rem] hover:border-primary/30 transition-all"
          >
            <div className="flex flex-col justify-center">
              <div className="w-20 h-20 bg-zinc-900 rounded-3xl flex items-center justify-center text-primary mb-8 group-hover:scale-110 transition-transform">
                {cat.icon}
              </div>
              <h2 className="text-4xl font-bold mb-6">{cat.title}</h2>
              <p className="text-lg text-gray-400 leading-relaxed mb-8">
                {cat.desc}
              </p>
              <div className="flex flex-wrap gap-3">
                {cat.items.map((item) => (
                  <span key={item} className="px-4 py-2 bg-zinc-900 text-sm text-gray-300 rounded-full border border-white/5">
                    {item}
                  </span>
                ))}
              </div>
            </div>
            <div className="relative aspect-video lg:aspect-square rounded-2xl overflow-hidden bg-zinc-900">
              <img
                src={`https://picsum.photos/seed/${cat.title}/800/800`}
                alt={cat.title}
                className="w-full h-full object-cover opacity-50 group-hover:opacity-80 transition-opacity duration-700"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent" />
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
