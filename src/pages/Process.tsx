import { motion } from "motion/react";
import { MessageSquare, Users, Lightbulb, PenTool, CheckCircle } from "lucide-react";

export default function Process() {
  const steps = [
    {
      icon: <MessageSquare size={32} />,
      title: "Inquiry",
      subtitle: "문의 접수",
      desc: "프로젝트의 규모, 일정, 예산 등 기본적인 정보를 확인하고 상담을 시작합니다."
    },
    {
      icon: <Users size={32} />,
      title: "Discussion",
      subtitle: "프로젝트 논의",
      desc: "상세한 요구사항을 분석하고 프로젝트의 목표와 방향성을 함께 논의합니다."
    },
    {
      icon: <Lightbulb size={32} />,
      title: "Concept",
      subtitle: "디자인 방향 제안",
      desc: "논의된 내용을 바탕으로 최적의 디자인 컨셉과 무드보드를 제안합니다."
    },
    {
      icon: <PenTool size={32} />,
      title: "Design",
      subtitle: "제작",
      desc: "확정된 컨셉을 바탕으로 실제 디자인 작업을 진행하며 중간 피드백을 주고받습니다."
    },
    {
      icon: <CheckCircle size={32} />,
      title: "Delivery",
      subtitle: "최종 전달",
      desc: "최종 검수 후 프로젝트 결과물을 약속된 형식으로 안전하게 전달합니다."
    }
  ];

  return (
    <div className="max-w-7xl mx-auto px-6 py-20">
      <div className="text-center mb-24">
        <h1 className="text-5xl md:text-7xl font-bold tracking-tighter mb-8">Work Process</h1>
        <p className="text-xl text-gray-500 max-w-2xl mx-auto font-light">
          체계적인 프로세스를 통해 클라이언트의 아이디어를 현실로 구현합니다. 
          신뢰할 수 있는 작업 방식을 약속드립니다.
        </p>
      </div>

      <div className="relative">
        {/* Connection Line */}
        <div className="hidden lg:block absolute top-1/2 left-0 w-full h-px bg-gradient-to-r from-transparent via-primary/30 to-transparent -translate-y-1/2" />

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 relative z-10">
          {steps.map((step, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="group"
            >
              <div className="bg-zinc-950 border border-white/5 p-8 rounded-[2rem] h-full flex flex-col items-center text-center hover:border-primary/50 transition-all hover:-translate-y-2">
                <div className="w-20 h-20 bg-zinc-900 rounded-3xl flex items-center justify-center text-primary mb-8 group-hover:scale-110 transition-transform">
                  {step.icon}
                </div>
                <div className="mb-4">
                  <span className="text-xs font-bold text-primary uppercase tracking-widest mb-2 block">Step 0{i + 1}</span>
                  <h3 className="text-2xl font-bold mb-1">{step.title}</h3>
                  <p className="text-sm text-gray-500 font-medium">{step.subtitle}</p>
                </div>
                <p className="text-sm text-gray-400 leading-relaxed mt-auto pt-6 border-t border-white/5">
                  {step.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      <div className="mt-32 p-12 bg-zinc-900/50 border border-white/5 rounded-[3rem] text-center">
        <h3 className="text-2xl md:text-3xl font-bold mb-6">프로젝트를 시작할 준비가 되셨나요?</h3>
        <p className="text-gray-400 mb-10 max-w-xl mx-auto">
          작업 방식에 대해 더 궁금한 점이 있다면 언제든 편하게 문의해 주세요. 
          상세히 안내해 드리겠습니다.
        </p>
        <button className="px-10 py-4 bg-primary text-black font-bold rounded-full hover:bg-primary/80 transition-colors">
          상담 시작하기
        </button>
      </div>
    </div>
  );
}
