
import React, { useEffect, useState } from 'react';
import { SkillsVisualizer } from './components/SkillsVisualizer';
import { AdminPanel } from './components/AdminPanel';
import { ProfileAvatar } from './components/ProfileAvatar';
import { Project, SocialLink, TrainingCourse, SiteSettings } from './types';

const DEFAULT_PROJECTS: Project[] = [
  {
    id: '1',
    title: 'Cloud Migration Framework',
    category: 'Cloud',
    description: 'Framework complet de transition cloud pour PME : Migration de serveurs physiques vers AWS EC2 avec auto-scaling and monitoring CloudWatch.',
    tech: ['AWS', 'EC2', 'TypeScript', 'Infrastructure as Code'],
    link: 'https://aws.amazon.com/ec2/'
  },
  {
    id: '2',
    title: 'Vibe-Ops Dashboard',
    category: 'Dev',
    description: 'Interface de gestion opérationnelle développée en Full-Stack avec un workflow Vibe Coding pour une itération rapide et un code robuste.',
    tech: ['React', 'Next.js', 'Node.js', 'AI-Driven Workflow'],
    link: 'https://github.com/boubacar-sy/vibe-ops'
  }
];

const App: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [isAdminOpen, setIsAdminOpen] = useState(false);
  
  const [projects, setProjects] = useState<Project[]>(DEFAULT_PROJECTS);
  const [socialLinks, setSocialLinks] = useState<SocialLink[]>([
    { id: 'l1', platform: 'LinkedIn', url: '#' },
    { id: 'l2', platform: 'GitHub', url: '#' }
  ]);
  const [trainings, setTrainings] = useState<TrainingCourse[]>([
    {
      id: 't1',
      title: 'Maîtrise AWS EC2',
      price: '149€',
      description: 'Apprenez à migrer des infrastructures critiques vers le Cloud avec sécurité et performance.',
      duration: '10h',
      link: '#',
      category: 'Cloud'
    }
  ]);
  const [settings, setSettings] = useState<SiteSettings>({
    adminPassword: 'admin',
    profileImage: '', 
    tagline: "L'Art du Code & du Cloud",
    bio: "Je suis avant tout un Développeur passionné. J'intègre le Vibe Coding comme une méthodologie de pointe pour sculpter des solutions Cloud AWS (EC2) et des infrastructures hybrides."
  });

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
      const elements = document.querySelectorAll('.reveal');
      elements.forEach(el => {
        const rect = el.getBoundingClientRect();
        if (rect.top < window.innerHeight * 0.85) {
          el.classList.add('active');
        }
      });
    };
    window.addEventListener('scroll', handleScroll);
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen selection:bg-blue-500 selection:text-white pb-32">
      {isAdminOpen && (
        <AdminPanel 
          projects={projects} 
          socialLinks={socialLinks}
          trainings={trainings}
          settings={settings}
          onUpdateProjects={setProjects}
          onUpdateSocials={setSocialLinks}
          onUpdateTrainings={setTrainings}
          onUpdateSettings={setSettings}
          onClose={() => setIsAdminOpen(false)} 
        />
      )}

      {/* Dynamic Background */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none -z-10 bg-[#020202]">
        <div className="absolute top-0 right-[10%] w-[600px] h-[600px] bg-blue-600/5 blur-[180px] rounded-full"></div>
        <div className="absolute bottom-[20%] left-[5%] w-[500px] h-[500px] bg-purple-600/5 blur-[180px] rounded-full"></div>
      </div>

      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${scrolled ? 'bg-black/80 backdrop-blur-xl py-4 border-b border-white/5' : 'py-10'}`}>
        <div className="max-w-7xl mx-auto px-10 flex justify-between items-center">
          <div className="flex items-center gap-3 cursor-pointer group" onDoubleClick={() => setIsAdminOpen(true)}>
            <div className="w-10 h-10 bg-gradient-to-tr from-blue-600 to-purple-600 rounded-xl flex items-center justify-center font-heading font-black text-xl text-white group-hover:rotate-12 transition-transform shadow-lg shadow-blue-500/20">B</div>
            <span className="font-heading font-bold text-lg tracking-tight hidden sm:block uppercase">Boubacar <span className="text-gray-500">SY</span></span>
          </div>
          <div className="flex gap-12 items-center">
            <div className="hidden lg:flex gap-10 items-center">
              <a href="#expertise" className="text-[11px] font-bold uppercase tracking-[0.2em] text-gray-400 hover:text-white transition-colors">Expertise</a>
              <a href="#projects" className="text-[11px] font-bold uppercase tracking-[0.2em] text-gray-400 hover:text-white transition-colors">Projets</a>
              <a href="#academy" className="text-[11px] font-bold uppercase tracking-[0.2em] text-gray-400 hover:text-white transition-colors">Academy</a>
            </div>
            <a href="#contact" className="px-6 py-3 bg-white text-black text-[11px] font-black uppercase tracking-widest rounded-full hover:bg-gray-200 transition-all shadow-xl shadow-white/5">Consultation Cloud</a>
          </div>
        </div>
      </nav>

      <main className="pt-48 px-6 lg:px-20 max-w-screen-2xl mx-auto">
        
        {/* HERO SECTION - REBALANCED FOR THE PREMIUM AVATAR */}
        <section className="mb-64 flex flex-col lg:flex-row gap-20 items-center lg:items-start">
          <div className="flex-1 max-w-4xl pt-10">
            <div className="reveal inline-flex items-center gap-2 mb-8 px-4 py-2 glass rounded-full border border-blue-500/20 text-[10px] font-bold uppercase tracking-[0.3em] text-blue-400">
              <span className="w-2 h-2 rounded-full bg-blue-500 animate-pulse"></span>
              Architecte Systèmes & Expert Cloud 2026
            </div>
            <h1 className="reveal text-7xl md:text-[8rem] font-heading font-bold tracking-tighter leading-[0.85] mb-12 uppercase">
              {settings.tagline.split('&').map((part, i) => (
                <React.Fragment key={i}>
                  {i === 1 && <br />}
                  {part} {i === 0 && <span className="gradient-text italic">&</span>}
                </React.Fragment>
              ))}
            </h1>
            <p className="reveal text-2xl md:text-3xl text-gray-400 font-light leading-relaxed max-w-3xl mb-12 border-l-4 border-blue-600/30 pl-8">
              {settings.bio}
            </p>
            <div className="reveal flex flex-wrap gap-12 pt-4 items-center">
               <div className="flex flex-col gap-4">
                 <span className="text-[10px] uppercase font-black tracking-[0.4em] text-gray-600">Core Expertise</span>
                 <div className="flex gap-4">
                   {['Engineering', 'Cloud Ops', 'Hardware'].map((text, i) => (
                     <div key={i} className="px-5 py-3 glass border-white/10 rounded-2xl text-[10px] font-black uppercase tracking-widest text-white hover:border-blue-500/50 transition-colors">
                       {text}
                     </div>
                   ))}
                 </div>
               </div>
            </div>
          </div>
          
          <div className="reveal flex-shrink-0 lg:sticky lg:top-48">
             <ProfileAvatar />
          </div>
        </section>

        <section id="expertise" className="reveal mb-64">
          <SkillsVisualizer />
        </section>

        <section id="projects" className="mb-64">
           <div className="reveal mb-20 space-y-4">
              <h2 className="text-5xl md:text-6xl font-heading font-bold uppercase tracking-tighter">Réalisations <span className="text-blue-600 italic">Techniques</span></h2>
              <p className="text-gray-500 max-w-xl text-lg font-light italic">Infrastructures haute disponibilité et ingénierie logicielle avancée.</p>
           </div>

           <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">
              {projects.map((project, idx) => (
                <div key={project.id} className="reveal glass glass-hover p-10 rounded-[3.5rem] space-y-8 group border-white/5 flex flex-col justify-between relative overflow-hidden" style={{ transitionDelay: `${idx * 100}ms` }}>
                  <div className="absolute top-0 right-0 p-8 opacity-[0.03] group-hover:opacity-[0.08] transition-opacity">
                    <svg className="w-32 h-32" fill="currentColor" viewBox="0 0 24 24"><path d="M12 21a9 9 0 100-18 9 9 0 000 18zM12 7v5l3 3" /></svg>
                  </div>
                  <div className="space-y-6 relative z-10">
                    <div className="flex justify-between items-start">
                      <div className={`w-14 h-14 rounded-2xl flex items-center justify-center border transition-all duration-500 group-hover:scale-110 ${
                        project.category === 'Cloud' ? 'bg-orange-500/10 border-orange-500/20 text-orange-500 shadow-xl shadow-orange-500/5' :
                        project.category === 'Dev' ? 'bg-blue-500/10 border-blue-500/20 text-blue-500 shadow-xl shadow-blue-500/5' :
                        'bg-purple-500/10 border-purple-500/20 text-purple-500 shadow-xl shadow-purple-500/5'
                      }`}>
                         {project.category === 'Cloud' ? '☁️' : project.category === 'Dev' ? '💻' : '⚙️'}
                      </div>
                      <span className="text-[9px] font-black uppercase tracking-widest text-gray-500 px-3 py-1 bg-white/5 rounded-full border border-white/5">{project.category}</span>
                    </div>
                    <h3 className="text-2xl font-heading font-bold group-hover:text-blue-500 transition-colors uppercase tracking-tight leading-none">{project.title}</h3>
                    <p className="text-gray-400 text-sm font-light leading-relaxed">{project.description}</p>
                  </div>
                  
                  <div className="space-y-6 relative z-10">
                    <div className="flex flex-wrap gap-2">
                      {project.tech.map(t => (
                        <span key={t} className="text-[9px] font-bold uppercase tracking-widest text-gray-500 bg-white/5 border border-white/5 px-3 py-1.5 rounded-lg group-hover:text-white transition-colors">{t}</span>
                      ))}
                    </div>
                    {project.link && (
                      <a 
                        href={project.link} 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="w-full py-4 glass border-white/10 rounded-2xl text-[10px] font-black uppercase tracking-[0.3em] flex items-center justify-center gap-3 hover:bg-white text-gray-300 hover:text-black transition-all group/btn shadow-lg"
                      >
                        Consulter_Archive
                      </a>
                    )}
                  </div>
                </div>
              ))}
           </div>
        </section>

        {/* Dynamic Training Academy Section */}
        <section id="academy" className="mb-64">
           <div className="reveal mb-20 space-y-4">
              <h2 className="text-5xl md:text-6xl font-heading font-bold uppercase tracking-tighter">Boubacar <span className="text-blue-600 italic">Academy</span></h2>
              <p className="text-gray-500 max-w-xl text-lg font-light italic">Formations d'élite pour maîtriser les technologies hybrides et le Cloud.</p>
           </div>
           
           <div className="grid md:grid-cols-2 gap-10">
              {trainings.map((course) => (
                <div key={course.id} className="reveal glass p-12 rounded-[4rem] border-white/5 space-y-8 flex flex-col justify-between group">
                   <div className="space-y-6">
                      <div className="flex justify-between items-start">
                         <div className="px-5 py-2 bg-blue-500/10 rounded-full border border-blue-500/20 text-[10px] font-black uppercase tracking-widest text-blue-400">
                            {course.category} Certification
                         </div>
                         <div className="text-2xl font-black text-white">{course.price}</div>
                      </div>
                      <h3 className="text-3xl font-heading font-bold uppercase tracking-tighter">{course.title}</h3>
                      <p className="text-gray-400 font-light leading-relaxed">{course.description}</p>
                      <div className="flex items-center gap-6 text-[10px] font-black uppercase tracking-widest text-gray-500">
                         <span className="flex items-center gap-2">⏱️ {course.duration}</span>
                         <span className="flex items-center gap-2">👥 Accès Illimité</span>
                      </div>
                   </div>
                   <a 
                     href={course.link}
                     className="w-full py-6 bg-white text-black rounded-3xl text-xs font-black uppercase tracking-[0.3em] text-center hover:scale-[1.02] transition-all shadow-xl shadow-white/5"
                   >
                     Accéder à la formation
                   </a>
                </div>
              ))}
           </div>
        </section>

        <footer id="contact" className="reveal glass rounded-[5rem] p-20 text-center overflow-hidden relative border-white/5">
          <div className="absolute inset-0 shimmer opacity-30"></div>
          <div className="relative z-10 space-y-12">
            <h2 className="text-6xl md:text-[8rem] font-heading font-bold tracking-tighter uppercase leading-none">Connecter <br /> <span className="gradient-text italic">L'Expertise</span>.</h2>
            <div className="flex flex-col items-center gap-12 pt-10">
              <a href="mailto:contact@boubacar-sy.tech" className="group relative px-20 py-8 bg-white text-black text-xs font-black uppercase tracking-[0.4em] rounded-3xl hover:scale-105 transition-all overflow-hidden shadow-2xl shadow-white/5">
                <span className="relative z-10">Demande de Consultation</span>
                <div className="absolute inset-0 bg-blue-600 translate-y-full group-hover:translate-y-0 transition-transform duration-500"></div>
              </a>
              <div className="flex gap-16 items-center">
                {socialLinks.map(link => (
                  <React.Fragment key={link.id}>
                    <a href={link.url} target="_blank" rel="noopener noreferrer" className="text-gray-500 hover:text-white transition-colors uppercase text-[10px] font-black tracking-[0.3em]">{link.platform}</a>
                    <div className="w-1 h-1 rounded-full bg-white/10 last:hidden"></div>
                  </React.Fragment>
                ))}
              </div>
            </div>
            <div className="pt-24 mt-24 border-t border-white/5 flex flex-col md:flex-row justify-between items-center text-[10px] text-gray-600 font-bold uppercase tracking-[0.2em] gap-8">
               <p>© 2026 BOUBACAR SY — EXPERT ARCHITECTURES HYBRIDES</p>
               <div className="flex gap-12">
                 <span className="flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-blue-500"></div> Dev & Cloud Hybrid</span>
                 <span className="flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-orange-500"></div> AWS Certified</span>
               </div>
            </div>
          </div>
        </footer>

      </main>
    </div>
  );
};

export default App;
