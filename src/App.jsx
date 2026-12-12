import React, { useState, useEffect, lazy, Suspense } from 'react';
import { Routes, Route, Link, NavLink, useNavigate, useParams, useLocation } from 'react-router-dom';

import { 
  UserCheck, 
  Trophy, 
  MessageSquare, 
  BookOpen, 
  ChevronRight, 
  Globe, 
  Menu, 
  X,
  ArrowRight,
  Languages,
  MessageCircle,
  Bot,
  Play,
  Home,
  Download,
  ArrowRightCircle
} from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { auth } from './firebase';
import { 
  GoogleAuthProvider, 
  signInWithPopup, 
  signOut, 
  onAuthStateChanged 
} from 'firebase/auth';
import { ensureUserProfile, seedMockUsers } from './utils/points';
import AuthModal from './components/AuthModal';
import { useSEO } from './hooks/useSEO';

// 라우트 단위 코드 분할: 각 페이지는 해당 경로에 들어갈 때만 불러온다.
const Feedback = lazy(() => import('./pages/Feedback/Feedback'));
const LeadershipTest = lazy(() => import('./pages/LeadershipTest/LeadershipTest'));
const SaemaulTest = lazy(() => import('./pages/SaemaulTest/SaemaulTest'));
const SpiritTest = lazy(() => import('./pages/SaemaulTest/SpiritTest'));
const VillageMap = lazy(() => import('./pages/SaemaulTest/VillageMap'));
const DocViewer = lazy(() => import('./pages/DocViewer/DocViewer'));
const KnowledgeHub = lazy(() => import('./pages/KnowledgeHub/KnowledgeHub'));
const Community = lazy(() => import('./pages/Community/Community'));
const Chatbot = lazy(() => import('./pages/Chatbot/Chatbot'));
const BookReader = lazy(() => import('./pages/BookReader/BookReader'));

const NavItem = ({ label, to }) => (
  <NavLink
    to={to || '#!'}
    className={({ isActive }) =>
      `nav-link flex flex-col items-start group whitespace-nowrap transition-all ${
        isActive ? 'text-saemaul-green' : ''
      }`
    }
  >
    {({ isActive }) => (
      <span className={`text-sm font-semibold relative ${
        isActive
          ? 'after:absolute after:bottom-[-4px] after:left-0 after:w-full after:h-[2px] after:bg-saemaul-green after:rounded-full'
          : ''
      }`}>{label}</span>
    )}
  </NavLink>
);

const FeatureCard = ({ icon: Icon, title, description, color, learnMoreText, to }) => {
  const navigate = useNavigate();

  const colorMap = {
    blue: "from-blue-500/20 to-indigo-500/10 text-blue-600",
    amber: "from-amber-500/20 to-orange-500/10 text-amber-600",
    emerald: "from-emerald-500/20 to-saemaul-green/10 text-emerald-600",
    indigo: "from-indigo-500/20 to-purple-500/10 text-indigo-600"
  };

  return (
    <div 
      onClick={() => to && navigate(to)}
      className="glass-card p-10 rounded-[32px] cursor-pointer group relative overflow-hidden h-full flex flex-col transition-all duration-500 hover:-translate-y-3 hover:shadow-2xl hover:shadow-saemaul-green/10"
    >
      <div className={`absolute -top-10 -right-10 w-40 h-40 bg-gradient-to-br ${colorMap[color] || 'from-slate-500/10 to-transparent'} rounded-full blur-2xl transition-all group-hover:scale-150 duration-700 opacity-50`} />
      <div className={`w-16 h-16 bg-gradient-to-br ${colorMap[color] || 'from-slate-500/10 to-slate-200/10'} rounded-2xl flex items-center justify-center mb-8 group-hover:bg-saemaul-green group-hover:text-white transition-all duration-500 shadow-sm`}>
        {Icon && <Icon size={32} className="transition-all duration-500 group-hover:scale-110" />}
      </div>
      <h3 className="text-2xl font-black mb-4 text-slate-800 tracking-tight">{title}</h3>
      <p className="text-slate-500 text-base leading-relaxed mb-8 flex-grow font-medium line-clamp-4">
        {description}
      </p>
      <div className="flex items-center text-saemaul-green font-black text-sm gap-2 transform translate-x-[-10px] group-hover:translate-x-0 transition-all duration-300">
        <span className="w-6 h-px bg-saemaul-green/30" /> {learnMoreText} <ChevronRight size={18} />
      </div>
    </div>
  );
};

const PartnerBanner = () => {
  const { t } = useTranslation();
  const partners = [
    { name: t('app.partners.dept'), url: "https://intdev.yu.ac.kr/intdev/index.do" },
    { name: t('app.partners.psps'), url: "https://www.yu.ac.kr/pspsk/index.do" },
    { name: t('app.partners.unesco'), url: "https://unesco.or.kr/%EC%83%88%EB%A7%88%EC%9D%84%EC%9A%B4%EB%8F%99-%EA%B8%B0%EB%A1%9D%EB%AC%BC/" },
    { name: t('app.partners.foundation'), url: "https://www.smuf.or.kr/" },
    { name: t('app.partners.center'), url: "https://www.saemaul.or.kr/home/?mode=main" },
  ];

  const doublePartners = [...partners, ...partners];

  return (
    <section className="py-24 bg-white/50 backdrop-blur-sm border-y border-slate-100 overflow-hidden relative z-10">
      <div className="container mx-auto px-6 mb-12 text-center">
        <h4 className="text-slate-400 text-[10px] font-black uppercase tracking-[0.4em] mb-4">Partnerships & Cooperation</h4>
        <div className="w-16 h-1 bg-gradient-to-r from-transparent via-saemaul-green to-transparent mx-auto rounded-full opacity-30" />
      </div>
      <div className="relative flex overflow-hidden">
        <div className="flex animate-scroll whitespace-nowrap gap-32 items-center py-4">
          {doublePartners.map((partner, idx) => (
            <a 
              key={idx} 
              href={partner.url} 
              target="_blank" 
              rel="noopener noreferrer" 
              className="flex items-center gap-4 group transition-all duration-500"
            >
              <div className="w-3 h-3 rounded-full bg-saemaul-green opacity-20 group-hover:scale-125 group-hover:opacity-100 group-hover:shadow-[0_0_15px_rgba(0,146,71,0.5)] transition-all" />
              <span className="text-slate-400 font-bold text-xl tracking-tight group-hover:text-saemaul-green transition-all duration-500 filter grayscale group-hover:grayscale-0">
                {partner.name}
              </span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
};

const ChatbotPage = () => {
  const { t } = useTranslation();
  return (
    <div className="min-h-screen bg-slate-50 pt-20">
      <div className="container mx-auto px-6 py-8">
        <div className="text-center mb-6">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-emerald-50 text-emerald-600 text-sm font-bold mb-4 border border-emerald-200">
            <Bot size={16} />
            {t('features.card3.title')}
          </div>
          <h1 className="text-3xl font-black text-slate-900 mb-2">{t('nav.chatbot')}</h1>
          <p className="text-slate-500">{t('features.card3.desc')}</p>
        </div>
        <div className="rounded-3xl overflow-hidden shadow-2xl border border-slate-200 bg-white" style={{ height: '80vh', position: 'relative' }}>
          <Chatbot />
        </div>
      </div>
    </div>
  );
};

const SpiritMapPage = () => {
  const { t } = useTranslation();
  return (
    <div className="min-h-screen bg-slate-50 pt-28 pb-20">
      <div className="container mx-auto px-6 max-w-5xl">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-amber-50 text-amber-600 text-sm font-bold mb-4 border border-amber-200 shadow-sm animate-pulse">
            <Home size={16} />
            {t('app.spiritMap.badge')}
          </div>
          <h1 className="text-4xl font-black text-slate-900 mb-3 tracking-tight">{t('app.spiritMap.title')}</h1>
          <p className="text-slate-500 max-w-xl mx-auto font-medium">{t('app.spiritMap.subtitle')}</p>
        </div>

        {/* Game Viewport Container */}
        <div className="rounded-[32px] overflow-hidden shadow-2xl border-4 border-slate-900 bg-black relative mb-8" style={{ height: '70vh', minHeight: '520px' }}>
          <VillageMap />
        </div>

        {/* External Instructions Card */}
        <div className="grid md:grid-cols-3 gap-6">
          {/* Movement Controls Card */}
          <div className="bg-white p-6 rounded-2xl border border-slate-200/60 shadow-sm flex flex-col justify-center">
            <h4 className="text-slate-800 font-black text-base mb-4 flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-amber-500" />
              {t('app.spiritMap.controlsTitle')}
            </h4>
            <div className="flex flex-col gap-3">
              <div className="flex items-center gap-3">
                <kbd className="px-3 py-1.5 bg-slate-100 border-2 border-b-4 border-slate-300 rounded-lg text-xs font-black shadow-sm">W A S D</kbd>
                <span className="text-slate-400 text-sm">{t('app.spiritMap.or')}</span>
                <kbd className="px-3 py-1.5 bg-slate-100 border-2 border-b-4 border-slate-300 rounded-lg text-xs font-black shadow-sm">↑ ↓ ← →</kbd>
              </div>
              <p className="text-slate-500 text-xs font-semibold leading-relaxed">
                {t('app.spiritMap.controlsDesc')}
              </p>
            </div>
          </div>

          {/* Goal & Interaction Card */}
          <div className="bg-white p-6 rounded-2xl border border-slate-200/60 shadow-sm flex flex-col justify-center">
            <h4 className="text-slate-800 font-black text-base mb-4 flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
              {t('app.spiritMap.questTitle')}
            </h4>
            <p className="text-slate-500 text-xs font-semibold leading-relaxed">
              {t('app.spiritMap.questDescPre')}<span className="text-amber-500 font-black">{t('app.spiritMap.questSign')}</span>{t('app.spiritMap.questDescPost')}
            </p>
          </div>

          {/* Mobile D-Pad Card */}
          <div className="bg-white p-6 rounded-2xl border border-slate-200/60 shadow-sm flex flex-col justify-center">
            <h4 className="text-slate-800 font-black text-base mb-4 flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-blue-500" />
              {t('app.spiritMap.mobileTitle')}
            </h4>
            <p className="text-slate-500 text-xs font-semibold leading-relaxed">
              {t('app.spiritMap.mobileDescPre')}<span className="font-bold text-slate-700">{t('app.spiritMap.mobileDpad')}</span>{t('app.spiritMap.mobileDescPost')}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};



// 팀원 표시 문구(이름·소속·경력 등)는 src/locales/app.js의 team.* 키에서 가져온다.
const TEAM_DATA = {
  kwon: {
    id: 'kwon',
    roleKey: 'leader',
    studentId: import.meta.env.VITE_TEAM_MEMBER_1_STUDENT_ID || '',
    tel: import.meta.env.VITE_TEAM_MEMBER_1_TEL || '',
    email: import.meta.env.VITE_TEAM_MEMBER_1_EMAIL || ''
  },
  yoon: {
    id: 'yoon',
    roleKey: 'member',
    studentId: import.meta.env.VITE_TEAM_MEMBER_2_STUDENT_ID || '',
    tel: import.meta.env.VITE_TEAM_MEMBER_2_TEL || '',
    email: import.meta.env.VITE_TEAM_MEMBER_2_EMAIL || ''
  },
  park: {
    id: 'park',
    roleKey: 'member',
    studentId: import.meta.env.VITE_TEAM_MEMBER_3_STUDENT_ID || '',
    tel: import.meta.env.VITE_TEAM_MEMBER_3_TEL || '',
    email: import.meta.env.VITE_TEAM_MEMBER_3_EMAIL || ''
  }
};

const ProfilePage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { t } = useTranslation();
  const member = TEAM_DATA[id];
  const [isProjectsOpen, setIsProjectsOpen] = useState(false);

  if (!member) return <div className="min-h-screen flex items-center justify-center">Member not found</div>;

  const name = t(`team.${id}.name`);
  const role = t(`team.${id}.role`);
  const dept = t(`team.${id}.dept`);
  const year = t(`team.${id}.year`);
  const intro = t(`team.${id}.intro`, { defaultValue: '' });
  const education = t(`team.${id}.education`, { returnObjects: true });
  const activities = t(`team.${id}.activities`, { returnObjects: true });
  const projectsRaw = t(`team.${id}.projects`, { returnObjects: true });
  const projects = Array.isArray(projectsRaw) ? projectsRaw : null;
  const footprintRaw = t(`team.${id}.footprint`, { returnObjects: true });
  const footprint = footprintRaw && typeof footprintRaw === 'object' ? footprintRaw : null;

  return (
    <div className="min-h-screen bg-white pt-20">
      {/* Corporate Breadcrumb */}
      <div className="bg-slate-50 border-b border-slate-200">
        <div className="container mx-auto px-6 md:px-12 py-3 flex items-center gap-3 text-xs text-slate-500 font-medium">
          <button onClick={() => navigate('/')} className="hover:text-saemaul-green">HOME</button>
          <span>&gt;</span>
          <button onClick={() => navigate('/contact')} className="hover:text-saemaul-green">{t('profile.members')}</button>
          <span>&gt;</span>
          <span className="text-slate-900 font-bold">{name}</span>
        </div>
      </div>

      {/* Hero Section inspired by Shin & Kim */}
      <div className="relative bg-slate-900 overflow-hidden group" style={{ height: '360px' }}>
        {/* Abstract background decor */}
        <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-900 to-transparent z-10" />
        <div className="absolute right-0 top-0 h-full w-1/2 opacity-30 grayscale z-0 transition-transform duration-[10s] group-hover:scale-110" 
             style={{ backgroundImage: "url('https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1000')", backgroundSize: 'cover' }} 
        />
        
        <div className="container mx-auto px-6 md:px-12 h-full flex flex-col justify-center relative z-20 text-white">
          <span className="inline-block text-saemaul-green font-bold tracking-[0.2em] text-sm mb-3">{role.toUpperCase()}</span>
          <h1 className="text-5xl md:text-6xl font-black tracking-tight mb-6 leading-tight">{name}</h1>
          <p className="text-slate-400 text-xl max-w-xl font-medium border-l-4 border-saemaul-green pl-5">
            {dept} | {year}
          </p>
        </div>
      </div>

      {/* Contact Bar */}
      {(member.tel || member.email) && (
      <div className="bg-[#f8f9fa] border-b border-slate-200 py-5 sticky top-20 z-30 shadow-sm">
        <div className="container mx-auto px-6 md:px-12 flex flex-wrap items-center gap-x-12 gap-y-3">
          {member.tel && (
          <div className="flex items-center gap-2 text-sm">
            <span className="text-slate-400 font-black tracking-wider w-10">TEL</span>
            <a href={`tel:${member.tel}`} className="font-medium text-slate-800 hover:text-saemaul-green hover:underline transition-all">{member.tel}</a>
          </div>
          )}
          {member.email && (
          <div className="flex items-center gap-2 text-sm">
            <span className="text-slate-400 font-black tracking-wider w-10">MAIL</span>
            <a href={`mailto:${member.email}`} className="font-medium text-slate-800 hover:text-saemaul-green hover:underline transition-all">{member.email}</a>
          </div>
          )}
        </div>
      </div>
      )}

      {/* Content Layout: 2-Column */}
      <div className="container mx-auto px-6 md:px-12 py-16">
        <div className="flex flex-col lg:flex-row gap-16">
          
          {/* Left Content (75%) */}
          <div className="lg:w-3/4">
            
            {/* Intro Statement */}
            <section id="intro" className="mb-16">
              <h2 className="text-2xl font-black text-slate-900 mb-8 pb-4 border-b-2 border-slate-900 tracking-tight">{t('profile.introTitle')}</h2>
              <p className="text-lg leading-relaxed text-slate-700 font-medium whitespace-pre-line">
                {intro || t('profile.defaultIntro', { name, role, dept })}
              </p>
            </section>

            {/* Education Section */}
            <section id="education" className="mb-16">
              <h2 className="text-2xl font-black text-slate-900 mb-8 pb-4 border-b-2 border-slate-900 tracking-tight">{t('profile.educationTitle')}</h2>
              <div className="space-y-0 border-t border-slate-100">
                {education.map((edu, idx) => (
                  <div key={idx} className="flex flex-col sm:flex-row sm:items-start border-b border-slate-100 py-6 group hover:bg-slate-50 px-4 transition-colors duration-200">
                    <div className="sm:w-1/4 text-sm font-bold text-slate-500 tracking-tight mb-2 sm:mb-0 group-hover:text-saemaul-green transition-colors">
                      {edu.period}
                    </div>
                    <div className="sm:w-3/4 text-[15px] font-medium text-slate-800">
                      {edu.desc}
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* Activities Timeline Section */}
            {activities.length > 0 && (
              <section id="activities" className="mb-16">
                <h2 className="text-2xl font-black text-slate-900 mb-8 pb-4 border-b-2 border-slate-900 tracking-tight">{t('profile.activitiesTitle')}</h2>
                <div className="space-y-0 border-t border-slate-100">
                  {activities.map((item, idx) => {
                    const isTarget = item.expandable === true;
                    return (
                      <div 
                        key={idx} 
                        onClick={isTarget ? () => setIsProjectsOpen(!isProjectsOpen) : undefined}
                        className={`flex flex-col sm:flex-row sm:items-start border-b border-slate-100 py-6 group px-4 transition-colors duration-200 ${isTarget ? 'cursor-pointer hover:bg-slate-50/80' : 'hover:bg-slate-50'}`}
                      >
                        <div className="sm:w-1/4 text-sm font-bold text-slate-500 tracking-tight mb-2 sm:mb-0 group-hover:text-saemaul-green transition-colors">
                          {item.period}
                        </div>
                        <div className="sm:w-3/4 flex flex-col">
                          <div className="flex items-center justify-between gap-4 text-[15px] leading-relaxed text-slate-800 font-medium group-hover:font-semibold transition-all">
                            <span>{item.desc}</span>
                            {isTarget && (
                              <svg className={`w-5 h-5 text-slate-400 group-hover:text-saemaul-green transition-transform duration-300 shrink-0 ${isProjectsOpen ? 'rotate-180' : ''}`} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                                <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                              </svg>
                            )}
                          </div>
                          
                          {/* Collapsible Projects Table */}
                          {isTarget && projects && projects.length > 0 && (
                            <div 
                              onClick={(e) => e.stopPropagation()} // 테이블 내부 클릭 시 토글 방지
                              className={`w-full overflow-hidden transition-all duration-500 ease-in-out ${isProjectsOpen ? 'max-h-[1000px] opacity-100 mt-6' : 'max-h-0 opacity-0'}`}
                            >
                              <div className="overflow-x-auto rounded-2xl border border-slate-200 shadow-sm bg-white">
                                <table className="min-w-full divide-y divide-slate-200 text-left">
                                  <thead className="bg-slate-50/50">
                                    <tr>
                                      <th className="px-8 py-5 text-xs font-black text-slate-500 uppercase tracking-wider">{t('profile.agency')}</th>
                                      <th className="px-8 py-5 text-xs font-black text-slate-500 uppercase tracking-wider">{t('profile.projectName')}</th>
                                      <th className="px-8 py-5 text-xs font-black text-slate-500 uppercase tracking-wider">{t('profile.projectPeriod')}</th>
                                    </tr>
                                  </thead>
                                  <tbody className="divide-y divide-slate-100 bg-white">
                                    {projects.map((proj, pIdx) => (
                                      <tr key={pIdx} className="hover:bg-slate-50/50 transition-colors">
                                        <td className="px-8 py-6 text-sm font-semibold text-slate-700 whitespace-nowrap leading-relaxed">{proj.agency}</td>
                                        <td className="px-8 py-6 text-sm font-bold text-slate-900 leading-relaxed">{proj.title}</td>
                                        <td className="px-8 py-6 text-sm font-medium text-slate-500 whitespace-nowrap leading-relaxed">{proj.period}</td>
                                      </tr>
                                    ))}
                                  </tbody>
                                </table>
                              </div>
                            </div>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </section>
            )}

            {/* Global Footprint Section */}
            {footprint && (
              <section id="footprint" className="mb-16">
                <h2 className="text-2xl font-black text-slate-900 mb-8 pb-4 border-b-2 border-slate-900 tracking-tight">Global Footprint</h2>
                <div className="space-y-6 border-t border-slate-100 pt-6">
                  {Object.entries(footprint).map(([continent, countries]) => (
                    <div key={continent} className="flex flex-col sm:flex-row sm:items-start border-b border-slate-100 pb-6 last:border-b-0 last:pb-0">
                      <div className="sm:w-1/4 text-sm font-black text-slate-800 tracking-tight mb-3 sm:mb-0 flex items-center">
                        <span className="inline-block px-3 py-1 bg-slate-900 text-white text-xs font-black rounded-lg tracking-wider">
                          {continent}
                        </span>
                      </div>
                      <div className="sm:w-3/4 flex flex-wrap gap-2">
                        {countries.map((country, cIdx) => (
                          <span 
                            key={cIdx} 
                            className="px-3 py-1.5 bg-slate-50 border border-slate-200/80 hover:border-saemaul-green hover:bg-saemaul-light hover:text-saemaul-green rounded-full text-xs font-bold text-slate-600 transition-all duration-200 cursor-default"
                          >
                            {country}
                          </span>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            )}
          </div>

          {/* Right Floating Index (25%) */}
          <div className="lg:w-1/4 hidden lg:block">
            <div className="sticky top-48">
              <h4 className="text-sm font-black text-slate-900 mb-6 border-b pb-2">TABLE OF CONTENTS</h4>
              <nav className="relative border-l-2 border-slate-200 ml-2">
                <div className="space-y-6">
                  <a href="#intro" className="flex items-center group -ml-[9px]">
                    <div className="w-4 h-4 rounded-full bg-white border-2 border-slate-300 group-hover:border-saemaul-green transition-colors z-10"></div>
                    <span className="ml-4 text-sm font-bold text-slate-500 group-hover:text-slate-900 transition-colors">{t('profile.introTitle')}</span>
                  </a>
                  <a href="#education" className="flex items-center group -ml-[9px]">
                    <div className="w-4 h-4 rounded-full bg-white border-2 border-slate-300 group-hover:border-saemaul-green transition-colors z-10"></div>
                    <span className="ml-4 text-sm font-bold text-slate-500 group-hover:text-slate-900 transition-colors">{t('profile.educationTitle')}</span>
                  </a>
                  {activities.length > 0 && (
                    <a href="#activities" className="flex items-center group -ml-[9px]">
                      <div className="w-4 h-4 rounded-full bg-white border-2 border-slate-300 group-hover:border-saemaul-green transition-colors z-10"></div>
                      <span className="ml-4 text-sm font-bold text-slate-500 group-hover:text-slate-900 transition-colors">{t('profile.activitiesTitle')}</span>
                    </a>
                  )}
                  {projects && projects.length > 0 && (
                    <button 
                      onClick={() => {
                        setIsProjectsOpen(true);
                        const element = document.getElementById('activities');
                        if (element) {
                          element.scrollIntoView({ behavior: 'smooth' });
                        }
                      }}
                      className="flex items-center group -ml-[9px] text-left bg-transparent border-0 p-0 focus:outline-none w-full cursor-pointer"
                    >
                      <div className="w-4 h-4 rounded-full bg-white border-2 border-slate-300 group-hover:border-saemaul-green transition-colors z-10"></div>
                      <span className="ml-4 text-sm font-bold text-slate-500 group-hover:text-slate-900 transition-colors">{t('profile.projectsTitle')}</span>
                    </button>
                  )}
                  {footprint && (
                    <a href="#footprint" className="flex items-center group -ml-[9px]">
                      <div className="w-4 h-4 rounded-full bg-white border-2 border-slate-300 group-hover:border-saemaul-green transition-colors z-10"></div>
                      <span className="ml-4 text-sm font-bold text-slate-500 group-hover:text-slate-900 transition-colors">Global Footprint</span>
                    </a>
                  )}
                </div>
              </nav>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const ContactPage = () => {
  const { t } = useTranslation();
  const members = Object.values(TEAM_DATA);

  return (
    <div className="min-h-screen bg-slate-50 pt-32 pb-20">
      <div className="container mx-auto px-6 max-w-5xl">
        <div className="text-center mb-16">
          <h1 className="text-4xl font-black text-slate-900 mb-4">{t('contact.title')}</h1>
          <p className="text-slate-500 text-lg">{t('contact.subtitle')}</p>
          <p className="text-sm text-slate-400 mt-2 font-medium">{t('contact.hint')}</p>
        </div>

        <div className="bg-white rounded-3xl shadow-sm border border-slate-100 p-8 mb-10 text-left">
          <h2 className="text-xl font-black text-slate-900 mb-4">{t('contact.deptName')}</h2>
          <ul className="space-y-2 text-sm text-slate-600 font-medium">
            <li>{t('contact.address')}</li>
            <li>{t('contact.phone')}: <a href="tel:053-810-2680" className="hover:text-saemaul-green hover:underline">053-810-2680</a></li>
            <li>{t('contact.homepage')}: <a href="https://intdev.yu.ac.kr/intdev/index.do" target="_blank" rel="noopener noreferrer" className="hover:text-saemaul-green hover:underline">intdev.yu.ac.kr</a></li>
          </ul>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {members.map((m) => {
            const activities = t(`team.${m.id}.activities`, { returnObjects: true });
            const year = t(`team.${m.id}.year`);
            return (
            <Link 
              key={m.id} 
              to={`/profile/${m.id}`}
              className="bg-white p-8 rounded-3xl shadow-xl shadow-slate-200/50 border border-slate-100 relative overflow-hidden group hover:-translate-y-2 transition-all duration-500 flex flex-col active:scale-95 cursor-pointer"
            >
              <div className={`absolute top-0 left-0 w-full h-2 ${m.roleKey === 'leader' ? 'bg-saemaul-green' : 'bg-slate-200'} transition-colors group-hover:bg-saemaul-green`} />
              <div className="absolute top-6 right-6 opacity-0 group-hover:opacity-100 transition-all transform group-hover:translate-x-2">
                <ArrowRightCircle className="text-saemaul-green" size={24} />
              </div>

              <div className="mb-6 pt-2 flex justify-between items-start">
                <div>
                  <h3 className="text-2xl font-black text-slate-900 flex items-center gap-2 transition-colors group-hover:text-saemaul-green">
                    {t(`team.${m.id}.name`)}
                    {m.roleKey === 'leader' && <span className="text-xs font-bold px-2 py-0.5 rounded bg-saemaul-light text-saemaul-green">{t('contact.leaderBadge')}</span>}
                  </h3>
                  <p className="text-slate-400 text-xs font-medium mt-1">{t(`team.${m.id}.dept`)}</p>
                </div>
              </div>
              
              <div className="space-y-3 text-sm text-slate-600 font-medium mb-8">
                <div className="flex items-center gap-3">
                  <span className="text-slate-400 w-12 shrink-0 text-xs uppercase">{t('contact.yearLabel')}</span>
                  <span>{m.studentId ? `${year} / ${m.studentId}` : year}</span>
                </div>
                {m.tel && (
                  <div className="flex items-center gap-3">
                    <span className="text-slate-400 w-12 shrink-0 text-xs uppercase">{t('contact.phone')}</span>
                    <span>{m.tel}</span>
                  </div>
                )}
                {m.email && (
                  <div className="flex items-center gap-3">
                    <span className="text-slate-400 w-12 shrink-0 text-xs uppercase">{t('contact.email')}</span>
                    <span className="text-xs truncate">{m.email}</span>
                  </div>
                )}
              </div>

              {activities.length > 0 && (
                <div className="mt-auto pt-6 border-t border-slate-100">
                  <h4 className="text-xs font-black text-slate-400 uppercase tracking-wider mb-4">{t('contact.mainActivities')}</h4>
                  <ul className="space-y-2.5">
                    {activities.slice(0, 3).map((act, idx) => (
                      <li key={idx} className="flex items-start gap-2 text-xs font-medium text-slate-600 truncate">
                        <div className="w-1 h-1 rounded-full bg-saemaul-green mt-1.5 shrink-0" />
                        {act.desc}
                      </li>
                    ))}
                    {activities.length > 3 && <li className="text-[10px] text-saemaul-green font-bold mt-1">{t('contact.moreCount', { count: activities.length - 3 })}</li>}
                  </ul>
                </div>
              )}
            </Link>
            );
          })}
        </div>
      </div>
    </div>
  );
};

const NotFoundPage = () => {
  const { t } = useTranslation();
  return (
  <div className="min-h-screen bg-slate-50 pt-32 pb-20 flex items-start justify-center">
    <div className="container mx-auto px-6 max-w-2xl text-center">
      <p className="text-7xl font-black text-saemaul-green mb-4">404</p>
      <h1 className="text-3xl font-black text-slate-900 mb-4">{t('app.notFound.title')}</h1>
      <p className="text-slate-500 text-lg mb-10">{t('app.notFound.desc')}</p>
      <Link to="/" className="btn-primary py-3 px-8 text-base inline-block">{t('app.notFound.home')}</Link>
    </div>
  </div>
  );
};

// 개인정보 처리방침·이용약관 본문은 src/locales/app.js의 privacy.*/terms.* 키에 있다.
// 영어본에는 법적 효력이 한국어본 기준이라는 notice 문구가 포함된다.
const LegalPage = ({ ns }) => {
  const { t } = useTranslation();
  const sections = t(`${ns}.sections`, { returnObjects: true });
  const notice = t(`${ns}.notice`);
  return (
  <div className="min-h-screen bg-slate-50 pt-32 pb-20">
    <div className="container mx-auto px-6 max-w-3xl bg-white p-10 rounded-3xl shadow-sm border text-slate-800 text-sm leading-relaxed">
      <h1 className="text-3xl font-black mb-8 text-slate-900 border-b pb-4">{t(`${ns}.title`)}</h1>
      <div className="space-y-6">
        {notice && (
          <p className="p-4 rounded-2xl bg-amber-50 border border-amber-200 text-amber-800 font-semibold">{notice}</p>
        )}
        <p>{t(`${ns}.intro`)}</p>

        {sections.map((section, sIdx) => (
        <div key={sIdx}>
          <h3 className="font-extrabold text-base text-slate-900 mb-2">{section.heading}</h3>
          {section.blocks.map((block, bIdx) => (
            block.type === 'list' ? (
              <ul key={bIdx} className="list-disc pl-5 space-y-1">
                {block.items.map((item, iIdx) => (
                  <li key={iIdx}>{item.label && <strong>{item.label}</strong>} {item.text}</li>
                ))}
              </ul>
            ) : (
              <p key={bIdx} className={bIdx > 0 ? 'mt-2' : undefined}>{block.text}</p>
            )
          ))}
          {sIdx === sections.length - 1 && (
            <p className="mt-2 font-bold">{t(`${ns}.effectiveDate`)}</p>
          )}
        </div>
        ))}
      </div>
    </div>
  </div>
  );
};

const PrivacyPage = () => <LegalPage ns="privacy" />;

const TermsPage = () => <LegalPage ns="terms" />;


function App() {
  const location = useLocation();
  // 동적 SEO 최적화 제어 훅 작동
  useSEO();

  const [isScrolled, setIsScrolled] = useState(false);
  // 어두운 배경 페이지에서는 투명 네비가 묻히므로 흰 배경을 강제한다
  const isDarkPage = ['/feedback', '/contact', '/chatbot'].includes(location.pathname);
  const [user, setUser] = useState(null);
  const [isMenuOpen, setIsMenuOpen] = useState(false); // 모바일 메뉴 토글 상태
  const [isVideoOpen, setIsVideoOpen] = useState(false); // 영상 플레이어 모달 토글 상태
  const [isAuthOpen, setIsAuthOpen] = useState(false);
  const [authInitialTab, setAuthInitialTab] = useState('login');
  const { t, i18n } = useTranslation();

  // 라우트 전환 시 스크롤 최상단으로 리셋
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location.pathname]);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    
    const unsubscribe = onAuthStateChanged(auth, async (currentUser) => {
      setUser(currentUser);
      if (currentUser) {
        try {
          await ensureUserProfile(currentUser.uid, currentUser.displayName, currentUser.email);
          if (currentUser.email === import.meta.env.VITE_ADMIN_EMAIL && import.meta.env.DEV) {
            await seedMockUsers();
          }
        } catch (e) {
          console.error("Failed to ensure user profile:", e);
        }
      }
    });

    return () => {
      window.removeEventListener('scroll', handleScroll);
      unsubscribe();
    };
  }, []);

  const handleLogin = async () => {
    try {
      const provider = new GoogleAuthProvider();
      await signInWithPopup(auth, provider);
    } catch (error) {
      console.error("Login failed:", error);
      alert(t('app.loginFailed'));
    }
  };

  const handleLogout = async () => {
    try {
      await signOut(auth);
    } catch (error) {
      console.error("Logout failed:", error);
    }
  };

  const shareToKakao = () => {
    if (window.Kakao && window.Kakao.isInitialized()) {
      window.Kakao.Share.sendDefault({
        objectType: 'feed',
        content: {
          title: 'Saemaul-SDGs Platform',
          description: 'Towards a Safer and Happier World, Saemaul-SDGs Platform',
          imageUrl: 'https://globalsaemaul.com/assets/og-image.png',
          link: {
            mobileWebUrl: 'https://globalsaemaul.com',
            webUrl: 'https://globalsaemaul.com',
          },
        },
        buttons: [
          {
            title: t('app.kakaoShareButton'),
            link: {
              mobileWebUrl: 'https://globalsaemaul.com',
              webUrl: 'https://globalsaemaul.com',
            },
          },
        ],
      });
    } else {
      alert(t('app.kakaoShareSetup'));
    }
  };

  const toggleLang = () => {
    i18n.changeLanguage(i18n.language === 'ko' ? 'en' : 'ko');
  };

  return (
    <div className="min-h-screen bg-slate-50 overflow-x-hidden">
      {/* Navigation */}
      {/* Navigation */}
      <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${isScrolled || isMenuOpen || isDarkPage ? 'bg-white/95 backdrop-blur py-3 shadow-sm' : 'bg-white/80 backdrop-blur sm:bg-transparent sm:backdrop-blur-0 py-3 sm:py-6'}`}>
        <div className="container mx-auto px-6 flex items-center justify-between relative">
          <Link to="/" onClick={() => setIsMenuOpen(false)} className="flex items-center gap-2 group z-50">
            <div className="w-10 h-10 overflow-hidden rounded-xl shadow-lg shadow-saemaul-green/20 flex items-center justify-center bg-white border border-slate-100 group-hover:scale-105 transition-transform">
              <img src="https://www.saemaul.or.kr/images/sub/company/ci_2img2.png" alt="Saemaul Logo" className="w-full h-full object-contain p-1" />
            </div>
            <span className="text-xl font-black tracking-tight text-slate-800 group-hover:text-saemaul-green transition-colors">
              Saemaul<span className="text-saemaul-green">-SDGs</span>
            </span>
          </Link>

          <div className="hidden lg:flex items-center gap-8">
            <NavItem label={t('nav.home')} to="/" />
            <NavItem label={t('nav.test')} to="/saemaul-test" />
            <NavItem label={t('nav.chatbot')} to="/chatbot" />
            <NavItem label={t('nav.community')} to="/community" />
            <NavItem label={t('nav.hub')} to="/hub" />
          </div>

          <div className="flex items-center gap-4 sm:gap-6">
            <button 
              onClick={toggleLang}
              className="flex items-center gap-1.5 sm:gap-2 px-3 py-1.5 sm:px-4 sm:py-2 rounded-xl border border-slate-200/50 text-xs font-bold hover:bg-white/50 hover:shadow-sm transition-all uppercase bg-white z-50"
            >
              <Languages size={14} className="text-saemaul-green" />
              <span className="hidden sm:inline">{i18n.language === 'ko' ? 'English' : '한국어'}</span>
              <span className="sm:hidden">{i18n.language === 'ko' ? 'EN' : 'KO'}</span>
            </button>
            
            <div className="hidden sm:block">
              {user ? (
                <div className="flex items-center gap-3">
                  <img 
                    src={user.photoURL || `https://api.dicebear.com/7.x/bottts/svg?seed=${user.uid}`} 
                    alt="Profile" 
                    className="w-9 h-9 rounded-full border-2 border-saemaul-green shadow-sm" 
                  />
                  <button onClick={handleLogout} className="text-xs font-bold text-slate-500 hover:text-red-500 transition-colors">
                    {t('app.logout')}
                  </button>
                </div>
              ) : (
                <button onClick={() => { setAuthInitialTab('signup'); setIsAuthOpen(true); }} className="btn-primary py-2.5 px-6 text-sm">
                  {t('nav.join')}
                </button>
              )}
            </div>

            {/* Hamburger Menu Button */}
            <button 
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="lg:hidden p-2 rounded-xl hover:bg-slate-100 transition-colors text-slate-700 focus:outline-none z-50"
              aria-label="Toggle navigation menu"
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>

          {/* Mobile Dropdown Menu Panel */}
          <div className={`absolute top-[100%] left-0 w-full bg-white border-t border-slate-100 shadow-2xl flex-col py-6 px-6 lg:hidden z-40 transition-all duration-300 ${isMenuOpen ? 'flex opacity-100 translate-y-0' : 'hidden opacity-0 -translate-y-4'}`}>
            <div className="flex flex-col gap-2 font-bold text-slate-600 mb-6">
              {[
                { label: t('nav.home'), to: "/" },
                { label: t('nav.test'), to: "/saemaul-test" },
                { label: t('nav.chatbot'), to: "/chatbot" },
                { label: t('nav.community'), to: "/community" },
                { label: t('nav.hub'), to: "/hub" }
              ].map((item, idx) => (
                <Link 
                  key={idx} 
                  to={item.to} 
                  onClick={() => setIsMenuOpen(false)}
                  className="py-3.5 px-4 hover:bg-slate-50 hover:text-saemaul-green rounded-xl transition-all flex items-center justify-between group"
                >
                  <span className="text-base">{item.label}</span>
                  <ChevronRight size={18} className="opacity-0 group-hover:opacity-100 text-saemaul-green transition-all transform translate-x-[-10px] group-hover:translate-x-0" />
                </Link>
              ))}
            </div>
            <div className="pt-6 border-t border-slate-100">
              {user ? (
                <div className="flex flex-col gap-4">
                  <div className="flex items-center gap-3 px-4 py-2 bg-slate-50 rounded-2xl">
                    <img src={user.photoURL || `https://api.dicebear.com/7.x/bottts/svg?seed=${user.uid}`} alt="Profile" className="w-10 h-10 rounded-full border-2 border-saemaul-green shadow-sm" />
                    <div>
                      <p className="font-bold text-slate-800 text-sm">{user.displayName}</p>
                      <p className="text-slate-400 text-xs">{user.email}</p>
                    </div>
                  </div>
                  <button 
                    onClick={() => { handleLogout(); setIsMenuOpen(false); }} 
                    className="w-full py-3.5 rounded-xl bg-red-50 text-red-500 font-bold text-sm hover:bg-red-100 transition-all"
                  >
                    {t('app.logout')}
                  </button>
                </div>
              ) : (
                <button 
                  onClick={() => { setAuthInitialTab('signup'); setIsAuthOpen(true); setIsMenuOpen(false); }} 
                  className="btn-primary w-full py-3.5 text-base font-bold shadow-lg shadow-saemaul-green/20"
                >
                  {t('nav.join')}
                </button>
              )}
            </div>
          </div>
        </div>
      </nav>

      <main>
        <Suspense fallback={<div className="min-h-screen flex items-center justify-center bg-slate-50"><div className="w-10 h-10 rounded-full border-4 border-slate-200 border-t-saemaul-green animate-spin" aria-label="Loading" /></div>}>
        <Routes>
          <Route path="/" element={
            <>
              {/* Hero Section */}
              <section className="relative pt-32 pb-16 sm:pt-40 sm:pb-24 lg:pt-48 lg:pb-32 overflow-hidden min-h-[80vh] flex items-center">
            <div className="absolute inset-0 z-0">
              <img 
                src="/assets/national-sm-map.png" 
                alt="Global Connection Map" 
                className="w-full h-full object-cover opacity-30 sm:opacity-40"
              />
              <div className="absolute inset-0 bg-gradient-to-b from-slate-50 via-transparent to-slate-50" />
            </div>

            <div className="container mx-auto px-6 relative z-10">
              <div className="max-w-4xl mx-auto text-center animate-fade-in flex flex-col items-center">
                <span className="inline-block px-4 py-1.5 mb-6 rounded-full bg-saemaul-green/10 text-saemaul-green text-xs sm:text-sm font-bold break-keep">
                  {t('hero.badge')}
                </span>
                <h1 className="text-4xl sm:text-5xl md:text-6xl xl:text-7xl font-black text-slate-900 leading-[1.2] sm:leading-tight mb-6 tracking-tight break-keep">
                  {t('hero.title1')} <br />
                  <span className="text-saemaul-green">{t('hero.title2')}</span>
                </h1>
                <p className="text-slate-600 text-sm sm:text-base md:text-lg max-w-2xl mb-10 leading-relaxed font-medium break-keep mx-auto">
                  {t('hero.subtitle')}
                </p>
                <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 w-full sm:w-auto justify-center">
                  <button 
                    onClick={() => setIsVideoOpen(true)}
                    className="px-8 py-3.5 sm:py-4 rounded-full font-bold border-2 border-slate-200 text-slate-600 hover:bg-slate-50 hover:border-slate-300 bg-white/50 backdrop-blur-sm transition-all flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <Play size={16} className="fill-slate-600 text-slate-600" />
                    {t('hero.cta_demo')}
                  </button>
                </div>
              </div>
            </div>
          </section>

          {/* Feature Grid */}
          <section className="py-24 bg-white relative">
            <div className="container mx-auto px-6">
              <div className="text-center max-w-3xl mx-auto mb-20">
                <h2 className="text-4xl font-black text-slate-900 mb-4">
                  {t('features.title')}
                </h2>
                <p className="text-slate-500 font-medium">
                  {t('features.subtitle')}
                </p>
              </div>

              <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
                <FeatureCard 
                  icon={Bot}
                  title={t('features.card3.title')}
                  description={t('features.card3.desc')}
                  color="emerald"
                  learnMoreText={t('features.learn_more')}
                  to="/chatbot"
                />
                <FeatureCard 
                  icon={Home}
                  title={t('features.card2.title')}
                  description={t('features.card2.desc')}
                  color="amber"
                  learnMoreText={t('features.learn_more')}
                  to="/community"
                />
                <FeatureCard 
                  icon={UserCheck}
                  title={t('features.card1.title')}
                  description={t('features.card1.desc')}
                  color="blue"
                  learnMoreText={t('features.learn_more')}
                  to="/saemaul-test"
                />
                <FeatureCard 
                  icon={BookOpen}
                  title={t('features.card4.title')}
                  description={t('features.card4.desc')}
                  color="indigo"
                  learnMoreText={t('features.learn_more')}
                  to="/hub"
                />
              </div>
            </div>
          </section>

              {/* Feedback Invitation Banner Card */}
              <section className="py-16 bg-slate-50">
                <div className="container mx-auto px-6 max-w-5xl">
                  <div className="bg-gradient-to-r from-slate-900 to-slate-950 p-8 sm:p-12 rounded-[32px] border border-slate-800 relative overflow-hidden shadow-xl flex flex-col md:flex-row items-center justify-between gap-8 group">
                    <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_30%,rgba(0,146,71,0.12),transparent_50%)]" />
                    <div className="text-left relative z-10 max-w-xl">
                      <div className="inline-flex items-center gap-2 px-3.5 py-1 bg-saemaul-green/10 text-saemaul-green text-xs font-bold rounded-full border border-saemaul-green/20 mb-4 uppercase tracking-wider">
                        Feedback & Community
                      </div>
                      <h3 className="text-2xl sm:text-3xl font-black text-white mb-3 tracking-tight">{t('app.feedbackBanner.title')}</h3>
                      <p className="text-slate-400 text-sm sm:text-base leading-relaxed font-medium">
                        {t('app.feedbackBanner.desc')}
                      </p>
                    </div>
                    <Link 
                      to="/feedback" 
                      className="btn-primary py-3.5 px-8 text-sm font-bold shadow-lg shadow-saemaul-green/20 relative z-10 hover:-translate-y-1 transition-all flex items-center gap-2 whitespace-nowrap cursor-pointer"
                    >
                      <MessageSquare size={16} />
                      {t('app.feedbackBanner.cta')}
                    </Link>
                  </div>
                </div>
              </section>

              {/* Partner Marquee */}
              <PartnerBanner />
            </>
          } />
          <Route path="/saemaul-test" element={<SaemaulTest />} />
          <Route path="/test" element={<LeadershipTest />} />
          <Route path="/spirit-test" element={<SpiritTest />} />
          <Route path="/spirit-map" element={<SpiritMapPage />} />
          <Route path="/archive/:filename" element={<DocViewer />} />
          <Route path="/reader/:bookId" element={<BookReader />} />
          <Route path="/chatbot" element={<ChatbotPage />} />
          <Route path="/community" element={<Community />} />
          <Route path="/hub" element={<KnowledgeHub />} />
          <Route path="/privacy" element={<PrivacyPage />} />
          <Route path="/terms" element={<TermsPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/feedback" element={<Feedback />} />
          <Route path="/profile/:id" element={<ProfilePage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
        </Suspense>
      </main>

      {/* Footer */}
      {!location.pathname.startsWith('/reader/') && (
        <footer className="bg-slate-950 text-white py-16 sm:py-20">
          <div className="container mx-auto px-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12">
              <div className="sm:col-span-2 flex flex-col items-center sm:items-start text-center sm:text-left">
                <Link to="/" className="flex items-center gap-2 mb-6 hover:opacity-80 transition-opacity inline-flex">
                  <div className="w-12 h-12 overflow-hidden rounded-2xl shadow-lg flex items-center justify-center bg-white border border-slate-100">
                    <img src="https://www.saemaul.or.kr/images/sub/company/ci_2img2.png" alt="Saemaul Logo" className="w-full h-full object-contain p-1.5" />
                  </div>
                  <span className="text-2xl font-black tracking-tight">Saemaul<span className="text-saemaul-green">-SDGs</span></span>
                </Link>
                <p className="text-slate-400 max-w-sm mb-8">
                  {t('footer.desc')}
                </p>
              </div>
              <div className="text-center sm:text-left">
                <h5 className="font-bold mb-6">{t('footer.links')}</h5>
                <ul className="space-y-4 text-slate-400 text-sm">
                  <li><Link to="/privacy" className="hover:text-saemaul-green transition-colors">{t('footer.p_policy')}</Link></li>
                  <li><Link to="/terms" className="hover:text-saemaul-green transition-colors">{t('footer.terms')}</Link></li>
                  <li><Link to="/contact" className="hover:text-saemaul-green transition-colors">{t('footer.contact')}</Link></li>
                  <li><Link to="/feedback" className="hover:text-saemaul-green transition-colors">{t('app.feedbackLink')}</Link></li>
                </ul>
              </div>
              <div className="text-center sm:text-left flex flex-col items-center sm:items-start">
                <h5 className="font-bold mb-6">{t('footer.connect')}</h5>
                <div className="flex gap-4">
                  <button onClick={shareToKakao} aria-label="Share to Kakao" className="px-5 h-10 rounded-full bg-[#FEE500] flex items-center justify-center hover:bg-[#eacc00] transition-colors cursor-pointer text-slate-900 font-bold text-sm gap-2">
                    <MessageCircle size={18} className="text-slate-900" />
                    {t('app.kakaoShare')}
                  </button>
                  <a href="https://www.youtube.com/@globalsaemaul" target="_blank" rel="noopener noreferrer" aria-label={t('app.youtubeChannel')} className="w-11 h-11 rounded-full bg-slate-800 flex items-center justify-center hover:bg-red-600 transition-colors cursor-pointer text-white">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.5 12 3.5 12 3.5s-7.5 0-9.4.6A3 3 0 0 0 .5 6.2 31 31 0 0 0 0 12a31 31 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.6 9.4.6 9.4.6s7.5 0 9.4-.6a3 3 0 0 0 2.1-2.1A31 31 0 0 0 24 12a31 31 0 0 0-.5-5.8zM9.6 15.6V8.4L15.8 12z"/></svg>
                  </a>
                </div>
              </div>
            </div>
            <div className="mt-20 pt-8 border-t border-slate-900 text-center text-slate-500 text-sm">
              © 2026 Global Saemaul-SDGs Platform. {t('footer.rights')}.<br />
              <span className="mt-2 block">{t('app.copyrightNames')}</span>
            </div>
          </div>
        </footer>
      )}

      {/* Video Modal Overlay */}
      {isVideoOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/80 backdrop-blur-sm animate-fadeIn">
          <div className="relative w-full max-w-4xl bg-white rounded-3xl shadow-2xl overflow-hidden border border-slate-200">
            
            {/* Modal Header */}
            <div className="flex items-center justify-between p-5 border-b border-slate-100 bg-slate-50">
              <div className="flex items-center gap-3 overflow-hidden">
                <div className="w-10 h-10 rounded-xl bg-[#00843D]/10 text-[#00843D] flex items-center justify-center flex-shrink-0">
                  <Play size={20} className="fill-[#00843D] text-[#00843D]" />
                </div>
                <div className="overflow-hidden">
                  <h4 className="font-black text-slate-900 truncate">Saemaul-SDGs Platform Strategy 🎥</h4>
                  <p className="text-xs text-slate-500 font-medium">Towards a Safer and Happier World</p>
                </div>
              </div>
              <button 
                onClick={() => setIsVideoOpen(false)}
                className="w-10 h-10 rounded-xl bg-slate-200/50 text-slate-500 flex items-center justify-center hover:bg-red-50 hover:text-red-500 transition-colors flex-shrink-0 cursor-pointer"
              >
                <X size={20} />
              </button>
            </div>

            {/* YouTube Embed Player (unlisted demo video) */}
            <div className="relative w-full bg-black flex items-center justify-center" style={{ aspectRatio: '16/9' }}>
              <iframe
                src="https://www.youtube.com/embed/GgRK1xzyQPc?autoplay=1&rel=0"
                title="Saemaul-SDGs Platform Demo Video"
                className="w-full h-full"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
              />
            </div>
          </div>
        </div>
      )}
      <AuthModal isOpen={isAuthOpen} onClose={() => setIsAuthOpen(false)} initialTab={authInitialTab} />
    </div>
  );
}

export default App;
