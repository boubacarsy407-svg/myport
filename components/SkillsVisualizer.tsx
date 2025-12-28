
import React from 'react';

interface SkillBarProps {
  label: string;
  percentage: number;
  color: string;
}

const SkillBar: React.FC<SkillBarProps> = ({ label, percentage, color }) => (
  <div className="space-y-2">
    <div className="flex justify-between text-[9px] font-black uppercase tracking-[0.2em] text-gray-500">
      <span>{label}</span>
      <span className="text-white/80">{percentage}%</span>
    </div>
    <div className="h-[1px] w-full bg-white/5 overflow-hidden">
      <div 
        className={`h-full transition-all duration-1000 ease-out`}
        style={{ width: `${percentage}%`, backgroundColor: color, boxShadow: `0 0 15px ${color}33` }}
      ></div>
    </div>
  </div>
);

export const SkillsVisualizer: React.FC = () => {
  return (
    <div className="glass p-12 md:p-16 rounded-[4rem] space-y-20 border-white/5 relative overflow-hidden">
      <div className="absolute top-0 right-0 w-96 h-96 bg-blue-500/5 blur-[120px] rounded-full -mr-48 -mt-48"></div>
      
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-10 relative z-10">
        <div className="space-y-4">
          <div className="inline-block px-4 py-1.5 bg-blue-500/10 rounded-full border border-blue-500/20 text-[10px] font-black uppercase tracking-widest text-blue-400">
            Expertise Matrix 2026
          </div>
          <h3 className="text-4xl md:text-5xl font-heading font-bold tracking-tighter uppercase leading-none">Spectre <br /><span className="text-blue-600 italic">Technique</span></h3>
        </div>
        <p className="text-gray-500 text-sm max-w-sm italic font-light leading-relaxed">
          "La maîtrise du code traditionnel est le socle, le Vibe Coding est l'accélérateur. Une synergie totale pour des performances maximales."
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-x-24 gap-y-16 relative z-10">
        <div className="space-y-10">
          <h4 className="text-[11px] font-black text-blue-500 uppercase tracking-[0.3em] border-l-4 border-blue-500 pl-6 leading-none">Engineering & Development</h4>
          <div className="space-y-8">
            <SkillBar label="Full-Stack Engineering (React/Node)" percentage={98} color="#3b82f6" />
            <SkillBar label="TypeScript & System Logic" percentage={95} color="#3b82f6" />
            <SkillBar label="Vibe Coding (AI-Assisted)" percentage={100} color="#60a5fa" />
          </div>
        </div>
        
        <div className="space-y-10">
          <h4 className="text-[11px] font-black text-orange-500 uppercase tracking-[0.3em] border-l-4 border-orange-500 pl-6 leading-none">Cloud & Infrastructure</h4>
          <div className="space-y-8">
            <SkillBar label="AWS Cloud Architecture (EC2/S3)" percentage={96} color="#f97316" />
            <SkillBar label="Cloud Transition Strategy" percentage={94} color="#f97316" />
            <SkillBar label="Security & Compliance" percentage={90} color="#f97316" />
          </div>
        </div>

        <div className="space-y-10">
          <h4 className="text-[11px] font-black text-purple-500 uppercase tracking-[0.3em] border-l-4 border-purple-500 pl-6 leading-none">Hardware & Networking</h4>
          <div className="space-y-8">
            <SkillBar label="Electronics GELN (Analog/Digital)" percentage={94} color="#a855f7" />
            <SkillBar label="Cisco Network Engineering" percentage={92} color="#a855f7" />
            <SkillBar label="IoT & Edge Interfacing" percentage={88} color="#a855f7" />
          </div>
        </div>

        <div className="space-y-10">
          <h4 className="text-[11px] font-black text-emerald-500 uppercase tracking-[0.3em] border-l-4 border-emerald-500 pl-6 leading-none">Productivity & Ops</h4>
          <div className="space-y-8">
            <SkillBar label="CI/CD & DevOps Pipelines" percentage={85} color="#10b981" />
            <SkillBar label="AI Workflow Orchestration" percentage={100} color="#10b981" />
            <SkillBar label="Agile Business Consulting" percentage={92} color="#10b981" />
          </div>
        </div>
      </div>
    </div>
  );
};
