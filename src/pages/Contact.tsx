import { motion } from "motion/react";
import React, { useState } from "react";
import { Mail, Instagram, Linkedin, Send, CheckCircle2 } from "lucide-react";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    project_type: "Visual Design",
    budget: "협의 가능",
    message: ""
  });
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("submitting");
    
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData)
      });
      
      if (res.ok) {
        setStatus("success");
        setFormData({ name: "", email: "", project_type: "Visual Design", budget: "협의 가능", message: "" });
      } else {
        setStatus("error");
      }
    } catch (err) {
      setStatus("error");
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-6 py-20">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
        {/* Left: Info */}
        <div>
          <h1 className="text-5xl md:text-7xl font-bold tracking-tighter mb-8">Get in Touch</h1>
          <p className="text-xl text-gray-400 font-light leading-relaxed mb-12">
            새로운 프로젝트나 협업 제안을 기다리고 있습니다. <br />
            아래 폼을 작성해 주시면 빠른 시일 내에 답변 드리겠습니다.
          </p>

          <div className="space-y-8">
            <div className="flex items-center gap-6 group">
              <div className="w-14 h-14 bg-zinc-900 rounded-2xl flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-black transition-all">
                <Mail size={24} />
              </div>
              <div>
                <p className="text-xs text-gray-500 uppercase tracking-widest mb-1">Email</p>
                <a href="mailto:email@example.com" className="text-lg font-bold hover:text-primary transition-colors">email@example.com</a>
              </div>
            </div>
            <div className="flex items-center gap-6 group">
              <div className="w-14 h-14 bg-zinc-900 rounded-2xl flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-black transition-all">
                <Instagram size={24} />
              </div>
              <div>
                <p className="text-xs text-gray-500 uppercase tracking-widest mb-1">Instagram</p>
                <a href="#" className="text-lg font-bold hover:text-primary transition-colors">@jihye_design</a>
              </div>
            </div>
            <div className="flex items-center gap-6 group">
              <div className="w-14 h-14 bg-zinc-900 rounded-2xl flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-black transition-all">
                <Linkedin size={24} />
              </div>
              <div>
                <p className="text-xs text-gray-500 uppercase tracking-widest mb-1">LinkedIn</p>
                <a href="#" className="text-lg font-bold hover:text-primary transition-colors">Jihye Park</a>
              </div>
            </div>
          </div>
        </div>

        {/* Right: Form */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="bg-zinc-950 border border-white/5 p-8 md:p-12 rounded-[3rem]"
        >
          {status === "success" ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-12">
              <div className="w-20 h-20 bg-green-500/10 text-green-500 rounded-full flex items-center justify-center mb-6">
                <CheckCircle2 size={40} />
              </div>
              <h3 className="text-2xl font-bold mb-4">메시지가 전송되었습니다!</h3>
              <p className="text-gray-500 mb-8">확인 후 빠른 시일 내에 연락드리겠습니다.</p>
              <button 
                onClick={() => setStatus("idle")}
                className="px-8 py-3 bg-zinc-900 text-white rounded-full hover:bg-zinc-800 transition-colors"
              >
                다른 문의 보내기
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-xs font-bold text-gray-500 uppercase tracking-widest mb-2">Name</label>
                  <input
                    required
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full bg-zinc-900 border border-white/5 rounded-2xl px-6 py-4 text-white focus:outline-none focus:border-primary transition-colors"
                    placeholder="성함을 입력해주세요"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-500 uppercase tracking-widest mb-2">Email</label>
                  <input
                    required
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full bg-zinc-900 border border-white/5 rounded-2xl px-6 py-4 text-white focus:outline-none focus:border-primary transition-colors"
                    placeholder="이메일을 입력해주세요"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-xs font-bold text-gray-500 uppercase tracking-widest mb-2">Project Type</label>
                  <select
                    value={formData.project_type}
                    onChange={(e) => setFormData({ ...formData, project_type: e.target.value })}
                    className="w-full bg-zinc-900 border border-white/5 rounded-2xl px-6 py-4 text-white focus:outline-none focus:border-primary transition-colors appearance-none"
                  >
                    <option>Visual Design</option>
                    <option>Motion Graphics</option>
                    <option>AI Design</option>
                    <option>Other</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-500 uppercase tracking-widest mb-2">Budget</label>
                  <input
                    type="text"
                    value={formData.budget}
                    onChange={(e) => setFormData({ ...formData, budget: e.target.value })}
                    className="w-full bg-zinc-900 border border-white/5 rounded-2xl px-6 py-4 text-white focus:outline-none focus:border-primary transition-colors"
                    placeholder="예상 예산을 입력해주세요"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-500 uppercase tracking-widest mb-2">Message</label>
                <textarea
                  required
                  rows={5}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="w-full bg-zinc-900 border border-white/5 rounded-2xl px-6 py-4 text-white focus:outline-none focus:border-primary transition-colors resize-none"
                  placeholder="프로젝트에 대해 설명해주세요"
                />
              </div>

              <button
                disabled={status === "submitting"}
                type="submit"
                className="w-full py-5 bg-primary text-black font-bold rounded-2xl hover:bg-primary/80 transition-all flex items-center justify-center gap-3 disabled:opacity-50"
              >
                {status === "submitting" ? "전송 중..." : "메시지 보내기"}
                <Send size={18} />
              </button>
              
              {status === "error" && (
                <p className="text-red-500 text-sm text-center">전송 중 오류가 발생했습니다. 다시 시도해 주세요.</p>
              )}
            </form>
          )}
        </motion.div>
      </div>
    </div>
  );
}
