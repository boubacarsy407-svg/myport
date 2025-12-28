
import React, { useState } from 'react';
import { Project, SocialLink, TrainingCourse, SiteSettings } from '../types';

interface AdminPanelProps {
  projects: Project[];
  socialLinks: SocialLink[];
  trainings: TrainingCourse[];
  settings: SiteSettings;
  onUpdateProjects: (p: Project[]) => void;
  onUpdateSocials: (s: SocialLink[]) => void;
  onUpdateTrainings: (t: TrainingCourse[]) => void;
  onUpdateSettings: (s: SiteSettings) => void;
  onClose: () => void;
}

export const AdminPanel: React.FC<AdminPanelProps> = ({ 
  projects, socialLinks, trainings, settings,
  onUpdateProjects, onUpdateSocials, onUpdateTrainings, onUpdateSettings, onClose 
}) => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [passwordInput, setPasswordInput] = useState('');
  const [activeTab, setActiveTab] = useState<'projects' | 'socials' | 'trainings' | 'settings'>('projects');
  
  // Form States
  const [projectForm, setProjectForm] = useState({ title: '', category: 'Cloud', description: '', tech: '', link: '' });
  const [socialForm, setSocialForm] = useState({ platform: '', url: '' });
  const [trainingForm, setTrainingForm] = useState({ title: '', price: '', description: '', duration: '', link: '', category: 'Cloud' });

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (passwordInput === settings.adminPassword) {
      setIsAuthenticated(true);
    } else {
      alert("Accès refusé : Mot de passe incorrect.");
    }
  };

  const addProject = (e: React.FormEvent) => {
    e.preventDefault();
    const newP: Project = {
      id: Date.now().toString(),
      ...projectForm,
      tech: projectForm.tech.split(',').map(t => t.trim())
    };
    onUpdateProjects([newP, ...projects]);
    setProjectForm({ title: '', category: 'Cloud', description: '', tech: '', link: '' });
  };

  const addSocial = (e: React.FormEvent) => {
    e.preventDefault();
    const newS: SocialLink = { id: Date.now().toString(), ...socialForm };
    onUpdateSocials([...socialLinks, newS]);
    setSocialForm({ platform: '', url: '' });
  };

  const addTraining = (e: React.FormEvent) => {
    e.preventDefault();
    const newT: TrainingCourse = { 
      id: Date.now().toString(), 
      ...trainingForm, 
      category: trainingForm.category as any 
    };
    onUpdateTrainings([newT, ...trainings]);
    setTrainingForm({ title: '', price: '', description: '', duration: '', link: '', category: 'Cloud' });
  };

  if (!isAuthenticated) {
    return (
      <div className="fixed inset-0 z-[110] flex items-center justify-center p-6 bg-black/95 backdrop-blur-3xl">
        <div className="glass w-full max-w-md rounded-[3rem] p-12 text-center space-y-8 border-white/10 shadow-2xl">
          <div className="w-20 h-20 bg-blue-600/20 rounded-3xl flex items-center justify-center mx-auto mb-4 border border-blue-500/20">
            <svg className="w-10 h-10 text-blue-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
            </svg>
          </div>
          <h2 className="text-3xl font-heading font-bold uppercase tracking-tighter">Terminal <span className="text-blue-600">Admin</span></h2>
          <form onSubmit={handleLogin} className="space-y-4 text-left">
            <div className="space-y-2">
              <label className="text-[10px] uppercase font-black text-gray-500 tracking-widest ml-1">Clé d'Accès</label>
              <input 
                type="password"
                autoFocus
                value={passwordInput}
                onChange={e => setPasswordInput(e.target.value)}
                className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 outline-none focus:border-blue-500 transition-all text-sm"
                placeholder="••••••••"
              />
            </div>
            <button type="submit" className="w-full py-4 bg-white text-black font-black uppercase tracking-widest text-[11px] rounded-2xl hover:bg-gray-200 transition-all">S'authentifier</button>
          </form>
          <button onClick={onClose} className="text-[10px] font-bold text-gray-500 uppercase tracking-widest hover:text-white transition-colors">Retour au Site</button>
        </div>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 z-[110] flex items-center justify-center p-6 bg-black/90 backdrop-blur-2xl overflow-hidden">
      <div className="glass w-full max-w-6xl h-[85vh] rounded-[4rem] flex flex-col border-white/10 shadow-[0_0_100px_rgba(59,130,246,0.15)] overflow-hidden">
        {/* Navigation Sidebar */}
        <div className="flex flex-1 overflow-hidden">
          <div className="w-72 border-r border-white/5 p-10 flex flex-col gap-8">
            <div className="space-y-1">
              <h2 className="text-xl font-heading font-black uppercase tracking-tighter">Boubacar <span className="text-blue-600">HQ</span></h2>
              <p className="text-[9px] text-gray-500 font-bold uppercase tracking-widest">Admin Control Center</p>
            </div>
            
            <nav className="flex flex-col gap-2">
              {[
                { id: 'projects', label: 'Projets', icon: '📁' },
                { id: 'trainings', label: 'Formations', icon: '🎓' },
                { id: 'socials', label: 'Réseaux', icon: '🌐' },
                { id: 'settings', label: 'Config', icon: '⚙️' }
              ].map(tab => (
                <button 
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id as any)}
                  className={`flex items-center gap-4 px-6 py-4 rounded-2xl text-[10px] font-bold uppercase tracking-widest transition-all ${activeTab === tab.id ? 'bg-blue-600 text-white shadow-lg shadow-blue-500/20' : 'hover:bg-white/5 text-gray-400'}`}
                >
                  <span className="text-lg">{tab.icon}</span>
                  {tab.label}
                </button>
              ))}
            </nav>

            <div className="mt-auto">
              <button onClick={onClose} className="w-full py-4 border border-white/10 rounded-2xl text-[10px] font-black uppercase tracking-widest text-gray-500 hover:text-white hover:bg-white/5 transition-all">Quitter Terminal</button>
            </div>
          </div>

          {/* Content Area */}
          <div className="flex-1 overflow-y-auto p-12 bg-white/[0.01]">
            {activeTab === 'projects' && (
              <div className="space-y-12">
                <h3 className="text-3xl font-heading font-bold uppercase tracking-tighter">Gestion des <span className="text-blue-600">Projets</span></h3>
                <form onSubmit={addProject} className="grid grid-cols-2 gap-6 p-8 glass rounded-3xl">
                  <input placeholder="Titre" value={projectForm.title} onChange={e => setProjectForm({...projectForm, title: e.target.value})} className="bg-black/50 border border-white/10 rounded-xl px-4 py-3 outline-none" required />
                  <select value={projectForm.category} onChange={e => setProjectForm({...projectForm, category: e.target.value})} className="bg-black/50 border border-white/10 rounded-xl px-4 py-3 outline-none">
                    <option value="Cloud">Cloud</option>
                    <option value="Dev">Dev</option>
                    <option value="Hardware">Hardware</option>
                  </select>
                  <input placeholder="Lien (URL)" value={projectForm.link} onChange={e => setProjectForm({...projectForm, link: e.target.value})} className="bg-black/50 border border-white/10 rounded-xl px-4 py-3 outline-none col-span-2" />
                  <textarea placeholder="Description" value={projectForm.description} onChange={e => setProjectForm({...projectForm, description: e.target.value})} className="bg-black/50 border border-white/10 rounded-xl px-4 py-3 outline-none col-span-2 h-32" required />
                  <input placeholder="Technologies (React, AWS, ...)" value={projectForm.tech} onChange={e => setProjectForm({...projectForm, tech: e.target.value})} className="bg-black/50 border border-white/10 rounded-xl px-4 py-3 outline-none col-span-2" />
                  <button className="col-span-2 py-4 bg-blue-600 rounded-xl font-bold uppercase text-[10px] tracking-[0.2em]">Ajouter au Portfolio</button>
                </form>
                <div className="space-y-4">
                  {projects.map(p => (
                    <div key={p.id} className="flex justify-between items-center p-6 glass rounded-2xl border-white/5">
                      <span className="font-bold text-sm uppercase">{p.title}</span>
                      <button onClick={() => onUpdateProjects(projects.filter(item => item.id !== p.id))} className="text-red-500 text-[10px] font-black uppercase">Supprimer</button>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === 'trainings' && (
              <div className="space-y-12">
                <h3 className="text-3xl font-heading font-bold uppercase tracking-tighter">Vendre des <span className="text-blue-600">Formations</span></h3>
                <form onSubmit={addTraining} className="grid grid-cols-2 gap-6 p-8 glass rounded-3xl">
                  <input placeholder="Titre de la Formation" value={trainingForm.title} onChange={e => setTrainingForm({...trainingForm, title: e.target.value})} className="bg-black/50 border border-white/10 rounded-xl px-4 py-3 outline-none" required />
                  <input placeholder="Prix (ex: 299€)" value={trainingForm.price} onChange={e => setTrainingForm({...trainingForm, price: e.target.value})} className="bg-black/50 border border-white/10 rounded-xl px-4 py-3 outline-none" required />
                  <input placeholder="Durée (ex: 12h)" value={trainingForm.duration} onChange={e => setTrainingForm({...trainingForm, duration: e.target.value})} className="bg-black/50 border border-white/10 rounded-xl px-4 py-3 outline-none" />
                  <select value={trainingForm.category} onChange={e => setTrainingForm({...trainingForm, category: e.target.value as any})} className="bg-black/50 border border-white/10 rounded-xl px-4 py-3 outline-none">
                    <option value="Cloud">Cloud</option>
                    <option value="Dev">Dev</option>
                    <option value="Electronics">Electronique</option>
                  </select>
                  <input placeholder="Lien de Paiement / Détails" value={trainingForm.link} onChange={e => setTrainingForm({...trainingForm, link: e.target.value})} className="bg-black/50 border border-white/10 rounded-xl px-4 py-3 outline-none col-span-2" required />
                  <textarea placeholder="Description de la formation..." value={trainingForm.description} onChange={e => setTrainingForm({...trainingForm, description: e.target.value})} className="bg-black/50 border border-white/10 rounded-xl px-4 py-3 outline-none col-span-2 h-32" required />
                  <button className="col-span-2 py-4 bg-orange-600 rounded-xl font-bold uppercase text-[10px] tracking-[0.2em]">Publier la Formation</button>
                </form>
                <div className="grid grid-cols-2 gap-4">
                  {trainings.map(t => (
                    <div key={t.id} className="p-6 glass rounded-2xl border-white/5 space-y-2">
                      <div className="flex justify-between items-center">
                        <span className="font-bold text-sm uppercase">{t.title}</span>
                        <span className="text-orange-500 font-bold">{t.price}</span>
                      </div>
                      <button onClick={() => onUpdateTrainings(trainings.filter(item => item.id !== t.id))} className="text-red-500 text-[9px] font-black uppercase">Supprimer</button>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === 'socials' && (
              <div className="space-y-12">
                <h3 className="text-3xl font-heading font-bold uppercase tracking-tighter">Réseaux <span className="text-blue-600">Sociaux</span></h3>
                <form onSubmit={addSocial} className="flex gap-4 p-8 glass rounded-3xl">
                  <input placeholder="Plateforme (ex: LinkedIn)" value={socialForm.platform} onChange={e => setSocialForm({...socialForm, platform: e.target.value})} className="bg-black/50 border border-white/10 rounded-xl px-4 py-3 outline-none flex-1" required />
                  <input placeholder="Lien URL" value={socialForm.url} onChange={e => setSocialForm({...socialForm, url: e.target.value})} className="bg-black/50 border border-white/10 rounded-xl px-4 py-3 outline-none flex-2" required />
                  <button className="px-8 py-4 bg-white text-black rounded-xl font-bold uppercase text-[10px] tracking-[0.2em]">Ajouter</button>
                </form>
                <div className="space-y-4">
                  {socialLinks.map(s => (
                    <div key={s.id} className="flex justify-between items-center p-6 glass rounded-2xl border-white/5">
                      <span className="font-bold text-sm uppercase">{s.platform} — {s.url}</span>
                      <button onClick={() => onUpdateSocials(socialLinks.filter(item => item.id !== s.id))} className="text-red-500 text-[10px] font-black uppercase">Supprimer</button>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === 'settings' && (
              <div className="space-y-12">
                <h3 className="text-3xl font-heading font-bold uppercase tracking-tighter">Paramètres <span className="text-blue-600">Système</span></h3>
                <div className="p-10 glass rounded-[3rem] space-y-8">
                  <div className="space-y-2">
                    <label className="text-[10px] uppercase font-black text-gray-500 tracking-widest">URL Photo de Profil (SVG Masked)</label>
                    <input 
                      value={settings.profileImage}
                      onChange={e => onUpdateSettings({...settings, profileImage: e.target.value})}
                      className="w-full bg-black/50 border border-white/10 rounded-xl px-4 py-4 outline-none focus:border-blue-500"
                      placeholder="https://votre-photo.com/image.jpg"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] uppercase font-black text-gray-500 tracking-widest">Modifier Mot de Passe Admin</label>
                    <input 
                      type="password"
                      value={settings.adminPassword}
                      onChange={e => onUpdateSettings({...settings, adminPassword: e.target.value})}
                      className="w-full bg-black/50 border border-white/10 rounded-xl px-4 py-4 outline-none focus:border-blue-500"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] uppercase font-black text-gray-500 tracking-widest">Slogan (Hero Text)</label>
                    <input 
                      value={settings.tagline}
                      onChange={e => onUpdateSettings({...settings, tagline: e.target.value})}
                      className="w-full bg-black/50 border border-white/10 rounded-xl px-4 py-4 outline-none focus:border-blue-500"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] uppercase font-black text-gray-500 tracking-widest">Bio (Hero Bio)</label>
                    <textarea 
                      value={settings.bio}
                      onChange={e => onUpdateSettings({...settings, bio: e.target.value})}
                      className="w-full bg-black/50 border border-white/10 rounded-xl px-4 py-4 outline-none focus:border-blue-500 h-32"
                    />
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
