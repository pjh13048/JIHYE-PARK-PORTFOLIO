import React, { useState, useEffect } from "react";
import { motion } from "motion/react";
import { Plus, Trash2, Edit2, LogOut, MessageSquare, Briefcase, Save, X } from "lucide-react";

export default function Admin() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [password, setPassword] = useState("");
  const [activeTab, setActiveTab] = useState<"projects" | "messages">("projects");
  const [projects, setProjects] = useState<any[]>([]);
  const [messages, setMessages] = useState<any[]>([]);
  const [editingProject, setEditingProject] = useState<any>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const [formData, setFormData] = useState({
    title: "",
    category: "Visual Design",
    year: new Date().getFullYear().toString(),
    thumbnail: "",
    images: [] as string[],
    description: "",
    concept: "",
    role: "",
    tools: "",
    outcome: "",
    is_featured: false
  });

  const [isUploading, setIsUploading] = useState(false);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (password === "9167") {
      setIsLoggedIn(true);
      fetchData();
    } else {
      alert("비밀번호가 틀렸습니다.");
    }
  };

  const fetchData = async () => {
    const [projRes, msgRes] = await Promise.all([
      fetch("/api/projects"),
      fetch("/api/messages")
    ]);
    setProjects(await projRes.json());
    setMessages(await msgRes.json());
  };

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>, type: "thumbnail" | "gallery") => {
    const files = e.target.files;
    if (!files || files.length === 0) return;

    setIsUploading(true);
    const uploadData = new FormData();
    for (let i = 0; i < files.length; i++) {
      uploadData.append("files", files[i]);
    }

    try {
      const res = await fetch("/api/upload", {
        method: "POST",
        body: uploadData,
      });
      const data = await res.json();
      
      if (type === "thumbnail") {
        setFormData({ ...formData, thumbnail: data.paths[0] });
      } else {
        setFormData({ ...formData, images: [...formData.images, ...data.paths] });
      }
    } catch (err) {
      console.error("Upload failed", err);
      alert("업로드에 실패했습니다.");
    } finally {
      setIsUploading(false);
    }
  };

  const removeImage = (index: number) => {
    const newImages = [...formData.images];
    newImages.splice(index, 1);
    setFormData({ ...formData, images: newImages });
  };

  const handleSubmitProject = async (e: React.FormEvent) => {
    e.preventDefault();
    const method = editingProject ? "PUT" : "POST";
    const url = editingProject ? `/api/projects/${editingProject.id}` : "/api/projects";

    const res = await fetch(url, {
      method,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(formData)
    });

    if (res.ok) {
      fetchData();
      closeModal();
    }
  };

  const handleDeleteProject = async (id: number) => {
    if (confirm("정말 삭제하시겠습니까?")) {
      await fetch(`/api/projects/${id}`, { method: "DELETE" });
      fetchData();
    }
  };

  const openModal = (project?: any) => {
    if (project) {
      setEditingProject(project);
      setFormData({ 
        ...project, 
        is_featured: !!project.is_featured,
        images: project.images || []
      });
    } else {
      setEditingProject(null);
      setFormData({
        title: "",
        category: "Visual Design",
        year: new Date().getFullYear().toString(),
        thumbnail: "",
        images: [],
        description: "",
        concept: "",
        role: "",
        tools: "",
        outcome: "",
        is_featured: false
      });
    }
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setEditingProject(null);
  };

  if (!isLoggedIn) {
    return (
      <div className="min-h-[80vh] flex items-center justify-center px-6">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="w-full max-w-md p-12 bg-zinc-950 border border-white/5 rounded-[3rem] text-center"
        >
          <h1 className="text-3xl font-bold mb-8">Admin Access</h1>
          <form onSubmit={handleLogin} className="space-y-6">
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="비밀번호를 입력하세요"
              className="w-full bg-zinc-900 border border-white/5 rounded-2xl px-6 py-4 text-white text-center focus:outline-none focus:border-primary transition-colors"
            />
            <button
              type="submit"
              className="w-full py-4 bg-primary text-black font-bold rounded-2xl hover:bg-primary/80 transition-colors"
            >
              Login
            </button>
          </form>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-6 py-20">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-8 mb-16">
        <div>
          <h1 className="text-5xl font-bold tracking-tighter mb-2">Admin Panel</h1>
          <p className="text-gray-500">포트폴리오 및 문의 관리</p>
        </div>
        <div className="flex gap-4">
          <button
            onClick={() => setActiveTab("projects")}
            className={`flex items-center gap-2 px-6 py-3 rounded-full font-bold transition-all ${
              activeTab === "projects" ? "bg-primary text-black" : "bg-zinc-900 text-gray-400"
            }`}
          >
            <Briefcase size={18} /> Projects
          </button>
          <button
            onClick={() => setActiveTab("messages")}
            className={`flex items-center gap-2 px-6 py-3 rounded-full font-bold transition-all ${
              activeTab === "messages" ? "bg-primary text-black" : "bg-zinc-900 text-gray-400"
            }`}
          >
            <MessageSquare size={18} /> Messages
          </button>
          <button
            onClick={() => setIsLoggedIn(false)}
            className="p-3 bg-zinc-900 text-gray-500 rounded-full hover:text-red-500 transition-colors"
          >
            <LogOut size={20} />
          </button>
        </div>
      </div>

      {activeTab === "projects" ? (
        <div className="space-y-6">
          <div className="flex justify-end">
            <button
              onClick={() => openModal()}
              className="flex items-center gap-2 px-8 py-4 bg-white text-black font-bold rounded-full hover:scale-105 transition-all"
            >
              <Plus size={20} /> Add New Project
            </button>
          </div>

          <div className="grid grid-cols-1 gap-4">
            {projects.map((project) => (
              <div key={project.id} className="flex items-center justify-between p-6 bg-zinc-950 border border-white/5 rounded-3xl group hover:border-primary/30 transition-all">
                <div className="flex items-center gap-6">
                  <img src={project.thumbnail} className="w-20 h-20 object-cover rounded-xl bg-zinc-900" referrerPolicy="no-referrer" />
                  <div>
                    <h3 className="text-xl font-bold">{project.title}</h3>
                    <p className="text-sm text-gray-500">{project.category} · {project.year}</p>
                    {project.is_featured ? <span className="text-[10px] bg-primary/20 text-primary px-2 py-0.5 rounded-full uppercase font-bold tracking-widest">Featured</span> : null}
                  </div>
                </div>
                <div className="flex gap-2">
                  <button onClick={() => openModal(project)} className="p-3 bg-zinc-900 text-gray-400 rounded-xl hover:text-primary transition-colors"><Edit2 size={18} /></button>
                  <button onClick={() => handleDeleteProject(project.id)} className="p-3 bg-zinc-900 text-gray-400 rounded-xl hover:text-red-500 transition-colors"><Trash2 size={18} /></button>
                </div>
              </div>
            ))}
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {messages.map((msg) => (
            <div key={msg.id} className="p-8 bg-zinc-950 border border-white/5 rounded-[2rem]">
              <div className="flex justify-between items-start mb-6">
                <div>
                  <h3 className="text-xl font-bold">{msg.name}</h3>
                  <p className="text-sm text-primary">{msg.email}</p>
                </div>
                <span className="text-xs text-gray-600 font-mono">{new Date(msg.created_at).toLocaleDateString()}</span>
              </div>
              <div className="grid grid-cols-2 gap-4 mb-6">
                <div className="p-3 bg-zinc-900 rounded-xl">
                  <p className="text-[10px] text-gray-500 uppercase tracking-widest mb-1">Type</p>
                  <p className="text-sm font-bold">{msg.project_type}</p>
                </div>
                <div className="p-3 bg-zinc-900 rounded-xl">
                  <p className="text-[10px] text-gray-500 uppercase tracking-widest mb-1">Budget</p>
                  <p className="text-sm font-bold">{msg.budget}</p>
                </div>
              </div>
              <p className="text-gray-400 text-sm leading-relaxed bg-zinc-900/50 p-4 rounded-xl border border-white/5">
                {msg.message}
              </p>
            </div>
          ))}
          {messages.length === 0 && <p className="text-gray-500 text-center col-span-2 py-20">수신된 메시지가 없습니다.</p>}
        </div>
      )}

      {/* Project Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-6 bg-black/90 backdrop-blur-sm">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="w-full max-w-4xl bg-zinc-950 border border-white/10 rounded-[3rem] overflow-hidden flex flex-col max-h-[90vh]"
          >
            <div className="p-8 border-b border-white/5 flex justify-between items-center">
              <h2 className="text-2xl font-bold">{editingProject ? "Edit Project" : "Add New Project"}</h2>
              <button onClick={closeModal} className="p-2 hover:bg-white/5 rounded-full transition-colors"><X /></button>
            </div>
            
            <form onSubmit={handleSubmitProject} className="p-8 overflow-y-auto space-y-8">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-6">
                  <div>
                    <label className="block text-xs font-bold text-gray-500 uppercase tracking-widest mb-2">Title</label>
                    <input required value={formData.title} onChange={(e) => setFormData({...formData, title: e.target.value})} className="w-full bg-zinc-900 border border-white/5 rounded-2xl px-6 py-4" />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-gray-500 uppercase tracking-widest mb-2">Category</label>
                    <select value={formData.category} onChange={(e) => setFormData({...formData, category: e.target.value})} className="w-full bg-zinc-900 border border-white/5 rounded-2xl px-6 py-4 appearance-none">
                      <option>Visual Design</option>
                      <option>Motion Graphics</option>
                      <option>AI Design</option>
                    </select>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-gray-500 uppercase tracking-widest mb-2">Year</label>
                      <input required value={formData.year} onChange={(e) => setFormData({...formData, year: e.target.value})} className="w-full bg-zinc-900 border border-white/5 rounded-2xl px-6 py-4" />
                    </div>
                    <div className="flex items-end pb-4">
                      <label className="flex items-center gap-3 cursor-pointer">
                        <input type="checkbox" checked={formData.is_featured} onChange={(e) => setFormData({...formData, is_featured: e.target.checked})} className="w-5 h-5 rounded bg-zinc-900 border-white/5 text-primary focus:ring-primary" />
                        <span className="text-sm font-bold">Featured</span>
                      </label>
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-gray-500 uppercase tracking-widest mb-2">Thumbnail</label>
                    <div className="flex gap-4 items-center">
                      {formData.thumbnail && (
                        <img src={formData.thumbnail} className="w-16 h-16 object-cover rounded-xl bg-zinc-900" referrerPolicy="no-referrer" />
                      )}
                      <input 
                        type="file" 
                        accept="image/*" 
                        onChange={(e) => handleFileUpload(e, "thumbnail")}
                        className="hidden" 
                        id="thumbnail-upload" 
                      />
                      <label 
                        htmlFor="thumbnail-upload"
                        className="flex-1 bg-zinc-900 border border-white/5 rounded-2xl px-6 py-4 cursor-pointer hover:bg-zinc-800 transition-colors text-sm text-gray-400"
                      >
                        {formData.thumbnail ? "Change Image" : "Upload Image"}
                      </label>
                    </div>
                  </div>
                </div>

                <div className="space-y-6">
                  <div>
                    <label className="block text-xs font-bold text-gray-500 uppercase tracking-widest mb-2">Gallery Images</label>
                    <div className="grid grid-cols-4 gap-2 mb-4">
                      {formData.images.map((img, idx) => (
                        <div key={idx} className="relative group aspect-square">
                          <img src={img} className="w-full h-full object-cover rounded-xl bg-zinc-900" referrerPolicy="no-referrer" />
                          <button 
                            type="button"
                            onClick={() => removeImage(idx)}
                            className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full p-1 opacity-0 group-hover:opacity-100 transition-opacity"
                          >
                            <X size={12} />
                          </button>
                        </div>
                      ))}
                      <input 
                        type="file" 
                        multiple 
                        accept="image/*" 
                        onChange={(e) => handleFileUpload(e, "gallery")}
                        className="hidden" 
                        id="gallery-upload" 
                      />
                      <label 
                        htmlFor="gallery-upload"
                        className="aspect-square bg-zinc-900 border border-dashed border-white/10 rounded-xl flex items-center justify-center cursor-pointer hover:bg-zinc-800 transition-colors text-gray-500"
                      >
                        <Plus size={24} />
                      </label>
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-gray-500 uppercase tracking-widest mb-2">Description</label>
                    <textarea value={formData.description} onChange={(e) => setFormData({...formData, description: e.target.value})} className="w-full bg-zinc-900 border border-white/5 rounded-2xl px-6 py-4 h-32 resize-none" />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-gray-500 uppercase tracking-widest mb-2">Concept</label>
                    <textarea value={formData.concept} onChange={(e) => setFormData({...formData, concept: e.target.value})} className="w-full bg-zinc-900 border border-white/5 rounded-2xl px-6 py-4 h-32 resize-none" />
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div>
                  <label className="block text-xs font-bold text-gray-500 uppercase tracking-widest mb-2">Role</label>
                  <input value={formData.role} onChange={(e) => setFormData({...formData, role: e.target.value})} className="w-full bg-zinc-900 border border-white/5 rounded-2xl px-6 py-4" />
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-500 uppercase tracking-widest mb-2">Tools</label>
                  <input value={formData.tools} onChange={(e) => setFormData({...formData, tools: e.target.value})} className="w-full bg-zinc-900 border border-white/5 rounded-2xl px-6 py-4" />
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-500 uppercase tracking-widest mb-2">Outcome</label>
                  <input value={formData.outcome} onChange={(e) => setFormData({...formData, outcome: e.target.value})} className="w-full bg-zinc-900 border border-white/5 rounded-2xl px-6 py-4" />
                </div>
              </div>

              <div className="pt-8 border-t border-white/5 flex justify-end gap-4">
                <button type="button" onClick={closeModal} className="px-8 py-4 bg-zinc-900 text-white font-bold rounded-full">Cancel</button>
                <button 
                  type="submit" 
                  disabled={isUploading}
                  className="px-12 py-4 bg-primary text-black font-bold rounded-full hover:bg-primary/80 transition-colors flex items-center gap-2 disabled:opacity-50"
                >
                  <Save size={20} /> {isUploading ? "Uploading..." : "Save Project"}
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      )}
    </div>
  );
}
