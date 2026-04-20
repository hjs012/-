/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { 
  ChevronRight, 
  Phone, 
  MapPin, 
  Clock, 
  Users, 
  TrendingUp, 
  CheckCircle2, 
  Menu, 
  X,
  MessageSquare,
  BookOpen,
  GraduationCap,
  Calendar,
  Send,
  Loader2
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  LineChart, 
  Line, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer 
} from 'recharts';
import { 
  ACADEMY_INFO, 
  NAVIGATION, 
  TEACHERS, 
  CURRICULUM, 
  SUCCESS_STORIES, 
  FAQS 
} from './constants';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

// --- Components ---

const SectionTitle = ({ title, subtitle, light = false }: { title: string; subtitle?: string; light?: boolean }) => (
  <div className="mb-12 text-center">
    <motion.h2 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className={cn("text-3xl md:text-4xl font-bold mb-4", light ? "text-white" : "text-primary")}
    >
      {title}
    </motion.h2>
    {subtitle && (
      <motion.p 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.1 }}
        className={cn("max-w-2xl mx-auto text-lg", light ? "text-sky-100" : "text-slate-600")}
      >
        {subtitle}
      </motion.p>
    )}
    <motion.div 
      initial={{ scaleX: 0 }}
      whileInView={{ scaleX: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8, ease: "circOut" }}
      className="w-20 h-1 bg-accent mx-auto mt-6"
    />
  </div>
);

const Button = ({ 
  children, 
  variant = 'primary', 
  className, 
  ...props 
}: React.ButtonHTMLAttributes<HTMLButtonElement> & { variant?: 'primary' | 'secondary' | 'accent' | 'outline' }) => {
  const variants = {
    primary: "bg-primary text-white hover:bg-primary/90",
    secondary: "bg-secondary text-primary hover:bg-secondary/90",
    accent: "bg-accent text-white hover:bg-accent/90 shadow-lg shadow-accent/20",
    outline: "border-2 border-primary text-primary hover:bg-primary hover:text-white"
  };

  return (
    <button 
      className={cn(
        "px-6 py-3 rounded-lg font-semibold transition-all active:scale-95 disabled:opacity-50",
        variants[variant],
        className
      )}
      {...props}
    >
      {children}
    </button>
  );
};

// --- Main App ---

export default function App() {
  const [activeNav, setActiveNav] = useState('home');
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeTab, setActiveTab] = useState<'middle' | 'high'>('high');
  const [scrolled, setScrolled] = useState(false);
  const [consultationSubmitted, setConsultationSubmitted] = useState(false);
  const [formData, setFormData] = useState({ name: '', phone: '', grade: '', message: '' });
  const [loading, setLoading] = useState(false);

  // Sync scroll for navbar
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    
    // Load local storage if exists
    const saved = localStorage.getItem('academy_consultation');
    if (saved) {
      setConsultationSubmitted(true);
    }

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (id: string) => {
    setActiveNav(id);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setIsMenuOpen(false);
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    
    // Simulate API call
    setTimeout(() => {
      setLoading(false);
      setConsultationSubmitted(true);
      localStorage.setItem('academy_consultation', JSON.stringify({ ...formData, date: new Date().toISOString() }));
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-white">
      {/* --- Sticky Header --- */}
      <header className={cn(
        "fixed top-0 w-full z-50 transition-all duration-300",
        scrolled ? "glass shadow-sm py-3" : "bg-transparent py-6"
      )}>
        <div className="container mx-auto px-6 flex justify-between items-center">
          <div 
            className="flex items-center gap-2 cursor-pointer" 
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          >
            <div className="w-10 h-10 bg-primary flex items-center justify-center rounded-lg">
              <GraduationCap className="text-accent" size={24} />
            </div>
            <span className={cn(
              "text-xl font-bold tracking-tighter",
              scrolled ? "text-primary" : "text-white"
            )}>
              엘리트 스칼라스
            </span>
          </div>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-8">
            {NAVIGATION.map((item) => (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className={cn(
                  "text-sm font-medium transition-colors hover:text-accent",
                  scrolled ? "text-slate-600" : "text-white/90",
                  activeNav === item.id && "text-accent font-bold underline underline-offset-8"
                )}
              >
                {item.label}
              </button>
            ))}
            <Button 
              variant="accent" 
              className="text-sm px-4 py-2"
              onClick={() => handleNavClick('contact')}
            >
              1:1 상담 예약
            </Button>
          </nav>

          {/* Mobile Overlay Toggle */}
          <button 
            className="md:hidden text-primary" 
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X size={28} className={scrolled ? "" : "text-white"} /> : <Menu size={28} className={scrolled ? "" : "text-white"} />}
          </button>
        </div>
      </header>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-0 z-40 bg-white md:hidden pt-24 px-6"
          >
            <div className="flex flex-col gap-6">
              {NAVIGATION.map((item) => (
                <button
                  key={item.id}
                  onClick={() => handleNavClick(item.id)}
                  className="text-2xl font-bold text-primary text-left border-b border-slate-100 pb-4"
                >
                  {item.label}
                </button>
              ))}
              <Button variant="accent" className="w-full mt-4">
                무료 레벨 테스트 신청
              </Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* --- HERO SECTION --- */}
      <section id="home" className="relative h-screen flex items-center overflow-hidden bg-primary">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://picsum.photos/seed/academy/1920/1080?blur=5" 
            alt="학원 배경 배경" 
            className="w-full h-full object-cover opacity-30"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-primary via-primary/80 to-transparent" />
        </div>

        <div className="container mx-auto px-6 relative z-10 pt-20">
          <div className="max-w-3xl">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <div className="inline-flex items-center gap-2 bg-accent/20 text-accent px-4 py-2 rounded-full text-sm font-bold mb-6 backdrop-blur-md border border-accent/30">
                <TrendingUp size={16} />
                <span>2027년 입시 전략 상담 중</span>
              </div>
              <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight">
                당신의 <span className="text-accent underline decoration-accent/30">목표</span>가,<br />
                우리의 <span className="text-secondary">증명</span>이 됩니다.
              </h1>
              <p className="text-xl text-slate-300 mb-10 max-w-xl leading-relaxed">
                단순한 지식 전달을 넘어, 데이터 기반의 정밀한 진단과 
                상위 1%를 위한 프리미엄 입시 매니지먼트를 제공합니다.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4">
                <Button variant="accent" className="text-lg px-8 py-4 transition-transform hover:scale-105">
                  무료 레벨 테스트 신청
                </Button>
                <Button variant="outline" className="text-lg px-8 py-4 border-white text-white hover:bg-white hover:text-primary">
                  커리큘럼 자세히 보기
                </Button>
              </div>

              {/* Quick Stats */}
              <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-8 border-t border-white/10 pt-8">
                <div>
                  <h3 className="text-3xl font-bold text-white">98%</h3>
                  <p className="text-slate-400 text-sm">목표 대학 진학률</p>
                </div>
                <div>
                  <h3 className="text-3xl font-bold text-white">1:6</h3>
                  <p className="text-slate-400 text-sm">실전 소수 정예</p>
                </div>
                <div>
                  <h3 className="text-3xl font-bold text-white">12,400+</h3>
                  <p className="text-slate-400 text-sm">누적 합격 데이터</p>
                </div>
                <div>
                  <h3 className="text-3xl font-bold text-white">120%</h3>
                  <p className="text-slate-400 text-sm">평균 성적 향상도</p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Floating Scroll Indicator */}
        <motion.div 
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 text-white/50"
        >
          <div className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center p-1">
            <div className="w-1 h-2 bg-accent rounded-full" />
          </div>
        </motion.div>
      </section>

      {/* --- ABOUT SECTION --- */}
      <section id="about" className="py-24 bg-brand-gray">
        <div className="container mx-auto px-6">
          <SectionTitle 
            title="교육 철학 및 강사진" 
            subtitle="대한민국 입시의 정점에서 입증된 베테랑 강사진이 학생의 가능성을 현실로 만듭니다."
          />

          <div className="grid md:grid-cols-3 gap-12 mb-24">
            <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100 transition-transform hover:-translate-y-2">
              <div className="w-12 h-12 bg-primary/5 rounded-xl flex items-center justify-center mb-6">
                <Users className="text-primary" />
              </div>
              <h3 className="text-xl font-bold text-primary mb-4">초밀착 개인별 관리</h3>
              <p className="text-slate-600">
                획일화된 수업이 아닌, 학생 개개인의 성향과 취약점을 분석하여 최적화된 1:1 보충 학습을 진행합니다.
              </p>
            </div>
            <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100 transition-transform hover:-translate-y-2">
              <div className="w-12 h-12 bg-primary/5 rounded-xl flex items-center justify-center mb-6">
                <TrendingUp className="text-primary" />
              </div>
              <h3 className="text-xl font-bold text-primary mb-4">데이터 기반 진단</h3>
              <p className="text-slate-600">
                방대한 입시 합격 데이터베이스를 바탕으로 현재 위치를 객관적으로 진단하고 합격 시뮬레이션을 제공합니다.
              </p>
            </div>
            <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100 transition-transform hover:-translate-y-2">
              <div className="w-12 h-12 bg-primary/5 rounded-xl flex items-center justify-center mb-6">
                <CheckCircle2 className="text-primary" />
              </div>
              <h3 className="text-xl font-bold text-primary mb-4">완벽한 실전 대비</h3>
              <p className="text-slate-600">
                실제 고사장과 동일한 환경에서의 모의고사를 수시로 진행하여 실전 감각을 극대화합니다.
              </p>
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {TEACHERS.map((teacher, idx) => (
              <motion.div
                key={idx}
                whileHover={{ y: -10 }}
                className="group relative overflow-hidden rounded-2xl aspect-[3/4]"
              >
                <img 
                  src={teacher.image} 
                  alt={teacher.name} 
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary via-transparent to-transparent opacity-80" />
                <div className="absolute bottom-0 left-0 right-0 p-8 transform transition-transform duration-300">
                  <div className="mb-2 inline-block px-3 py-1 bg-accent text-white text-xs font-bold rounded-full">
                    {teacher.subject}
                  </div>
                  <h4 className="text-2xl font-bold text-white mb-1">{teacher.name} 강사</h4>
                  <p className="text-slate-300 text-sm mb-4">{teacher.education}</p>
                  
                  {/* Philosophy on hover */}
                  <div className="max-h-0 group-hover:max-h-32 overflow-hidden transition-all duration-500 ease-in-out">
                    <p className="text-white/80 text-sm italic font-light border-l-2 border-accent pl-4">
                      "{teacher.philosophy}"
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* --- CURRICULUM SECTION --- */}
      <section id="curriculum" className="py-24">
        <div className="container mx-auto px-6">
          <SectionTitle 
            title="맞춤형 커리큘럼" 
            subtitle="학년별, 수준별로 세분화된 단계적 로드맵을 통해 흔들리지 않는 실력을 완성합니다."
          />

          {/* Tabs */}
          <div className="flex justify-center mb-12">
            <div className="inline-flex bg-slate-100 p-1 rounded-xl">
              <button
                onClick={() => setActiveTab('middle')}
                className={cn(
                  "px-8 py-3 rounded-lg font-bold transition-all",
                  activeTab === 'middle' ? "bg-white text-primary shadow-sm" : "text-slate-500 hover:text-primary"
                )}
              >
                중등부 과정
              </button>
              <button
                onClick={() => setActiveTab('high')}
                className={cn(
                  "px-8 py-3 rounded-lg font-bold transition-all",
                  activeTab === 'high' ? "bg-white text-primary shadow-sm" : "text-slate-500 hover:text-primary"
                )}
              >
                고등부 과정
              </button>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            <AnimatePresence mode="wait">
              {CURRICULUM[activeTab].map((course, idx) => (
                <motion.div
                  key={`${activeTab}-${idx}`}
                  initial={{ opacity: 0, x: idx % 2 === 0 ? -20 : 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: idx % 2 === 0 ? -20 : 20 }}
                  transition={{ delay: idx * 0.1 }}
                  className="bg-white border border-slate-200 rounded-2xl p-8 hover:border-accent transition-colors"
                >
                  <div className="flex items-start gap-6">
                    <div className="w-14 h-14 bg-secondary/10 rounded-full flex items-center justify-center shrink-0">
                      <BookOpen className="text-primary" />
                    </div>
                    <div>
                      <h4 className="text-2xl font-bold text-primary mb-2">{course.title}</h4>
                      <p className="text-slate-600 mb-6">{course.content}</p>
                      
                      <div className="flex flex-col gap-4">
                        {course.steps.map((step, sIdx) => (
                          <div key={sIdx} className="flex items-center gap-3">
                            <div className="w-6 h-6 rounded-full bg-accent text-white flex items-center justify-center text-[10px] font-bold">
                              0{sIdx + 1}
                            </div>
                            <span className="font-semibold text-slate-700">{step}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        </div>
      </section>

      {/* --- RESULTS (DASHBOARD) SECTION --- */}
      <section id="results" className="py-24 bg-primary text-white overflow-hidden relative">
        {/* Background elements */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-accent opacity-10 blur-[120px] -mr-48 -mt-48" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-secondary opacity-10 blur-[120px] -ml-48 -mb-48" />

        <div className="container mx-auto px-6 relative z-10">
          <SectionTitle 
            light 
            title="독보적인 성장 데이터" 
            subtitle="말로만 하는 성과가 아닙니다. 숫자로 증명된 실제 학생들의 성적 향상 스토리를 확인하세요."
          />

          <div className="grid lg:grid-cols-2 gap-16 items-center">
            {/* Story Cards */}
            <div className="space-y-6">
              {SUCCESS_STORIES.map((story, idx) => (
                <motion.div 
                  key={idx}
                  whileHover={{ x: 10 }}
                  className="bg-white/10 backdrop-blur-md border border-white/10 rounded-2xl p-8"
                >
                  <div className="flex justify-between items-start mb-6">
                    <div>
                      <h4 className="text-2xl font-bold text-accent mb-1">{story.student}</h4>
                      <p className="text-secondary font-semibold">{story.score}</p>
                    </div>
                    <div className="bg-accent/20 p-2 rounded-lg">
                      <TrendingUp className="text-accent" />
                    </div>
                  </div>
                  <p className="text-slate-300 italic mb-0">"{story.review}"</p>
                </motion.div>
              ))}
            </div>

            {/* Interactive Chart Dashboard */}
            <div className="bg-white rounded-3xl p-8 shadow-2xl">
              <div className="flex justify-between items-center mb-8">
                <div>
                  <h4 className="text-primary font-bold text-xl">성적 향상 시뮬레이션</h4>
                  <p className="text-slate-500 text-sm">주요 과목 평균 점수 추이 (1월 - 수능)</p>
                </div>
                <div className="flex items-center gap-2 text-primary font-bold">
                  <div className="w-3 h-3 bg-accent rounded-full" />
                  <span>엘리트 클래스</span>
                </div>
              </div>
              
              <div className="h-[300px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={SUCCESS_STORIES[0].chartData}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                    <XAxis 
                      dataKey="month" 
                      axisLine={false} 
                      tickLine={false} 
                      tick={{ fill: '#64748b', fontSize: 12 }} 
                    />
                    <YAxis 
                      axisLine={false} 
                      tickLine={false} 
                      tick={{ fill: '#64748b', fontSize: 12 }} 
                      domain={[50, 100]}
                    />
                    <Tooltip 
                      contentStyle={{ 
                        borderRadius: '12px', 
                        border: 'none', 
                        boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)',
                        fontSize: '12px'
                      }} 
                    />
                    <Line 
                      type="monotone" 
                      dataKey="score" 
                      stroke="#D4AF37" 
                      strokeWidth={4} 
                      dot={{ r: 6, fill: '#D4AF37', strokeWidth: 2, stroke: '#fff' }}
                      activeDot={{ r: 8 }}
                      animationDuration={2000}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </div>
              
              <div className="mt-8 pt-8 border-t border-slate-100 grid grid-cols-2 gap-4">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 bg-slate-50 rounded-lg flex items-center justify-center">
                    <ChartIcon className="text-primary" />
                  </div>
                  <div>
                    <p className="text-xs text-slate-500">평균 상승폭</p>
                    <p className="text-lg font-bold text-primary">+34.2점</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 bg-slate-50 rounded-lg flex items-center justify-center">
                    <CheckCircle2 className="text-primary" />
                  </div>
                  <div>
                    <p className="text-xs text-slate-500">목표 달성률</p>
                    <p className="text-lg font-bold text-primary">124%</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* --- FAQ SECTION --- */}
      <section className="py-24 bg-brand-gray">
        <div className="container mx-auto px-6">
          <SectionTitle 
            title="자주 묻는 질문" 
            subtitle="학부모님들께서 가장 궁금해하시는 사항들을 정리했습니다."
          />

          <div className="max-w-3xl mx-auto space-y-4">
            {FAQS.map((faq, idx) => (
              <AccordionItem key={idx} question={faq.question} answer={faq.answer} />
            ))}
          </div>
        </div>
      </section>

      {/* --- CONTACT SECTION --- */}
      <section id="contact" className="py-24 relative">
        <div className="container mx-auto px-6">
          <div className="bg-white rounded-[3rem] overflow-hidden shadow-2xl border border-slate-100 flex flex-col lg:flex-row">
            {/* Info Side */}
            <div className="lg:w-2/5 bg-primary p-12 text-white flex flex-col justify-between">
              <div>
                <h3 className="text-4xl font-bold mb-8">상담 예약 신청</h3>
                <p className="text-slate-300 mb-12">
                  학생에게 꼭 맞는 완벽한 로드맵을 제안해 드립니다. 
                  고민하지 말고 전문가와 상담하세요.
                </p>
                
                <div className="space-y-8">
                  <div className="flex items-start gap-4">
                    <Phone className="text-accent shrink-0" />
                    <div>
                      <p className="text-xs text-slate-400 uppercase tracking-widest mb-1">전화 상담</p>
                      <p className="text-xl font-bold">{ACADEMY_INFO.phone}</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <MapPin className="text-accent shrink-0" />
                    <div>
                      <p className="text-xs text-slate-400 uppercase tracking-widest mb-1">학원 주소</p>
                      <p className="text-base text-slate-200">{ACADEMY_INFO.address}</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <Clock className="text-accent shrink-0" />
                    <div>
                      <p className="text-xs text-slate-400 uppercase tracking-widest mb-1">상담 가능 시간</p>
                      <p className="text-base text-slate-200">평일 14:00 - 22:00 / 토요일 10:00 - 18:00</p>
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="mt-12 p-6 bg-white/5 rounded-2xl border border-white/10 flex items-center gap-4">
                <div className="w-12 h-12 bg-accent rounded-full flex items-center justify-center">
                  <CheckCircle2 className="text-white" />
                </div>
                <p className="text-sm font-medium text-slate-200">
                  신청 시 정밀 레벨 테스트 무료 바우처를 드립니다.
                </p>
              </div>
            </div>

            {/* Form Side */}
            <div className="lg:w-3/5 p-12 lg:p-20 bg-white">
              <AnimatePresence mode="wait">
                {consultationSubmitted ? (
                  <motion.div 
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="h-full flex flex-col items-center justify-center text-center py-12"
                  >
                    <div className="w-24 h-24 bg-green-100 text-green-600 rounded-full flex items-center justify-center mb-8">
                      <CheckCircle2 size={48} />
                    </div>
                    <h4 className="text-3xl font-bold text-primary mb-4">상담 신청 완료!</h4>
                    <p className="text-slate-600 mb-8 max-w-sm">
                      상담 신청이 정상적으로 접수되었습니다.<br />
                      빠른 시일 내에 전문 컨설턴트가 전화를 드립니다.
                    </p>
                    <Button 
                      variant="outline" 
                      onClick={() => setConsultationSubmitted(false)}
                    >
                      새로운 신청 하기
                    </Button>
                  </motion.div>
                ) : (
                  <motion.form 
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onSubmit={handleFormSubmit} 
                    className="space-y-6"
                  >
                    <div className="grid md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <label className="text-sm font-bold text-slate-700">학생 성함</label>
                        <input 
                          required
                          type="text" 
                          placeholder="이름을 입력하세요"
                          className="w-full px-5 py-4 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-accent/50 focus:border-accent transition-all"
                          value={formData.name}
                          onChange={(e) => setFormData({...formData, name: e.target.value})}
                        />
                      </div>
                      <div className="space-y-2">
                        <label className="text-sm font-bold text-slate-700">연락처</label>
                        <input 
                          required
                          type="tel" 
                          placeholder="010-0000-0000"
                          className="w-full px-5 py-4 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-accent/50 focus:border-accent transition-all"
                          value={formData.phone}
                          onChange={(e) => setFormData({...formData, phone: e.target.value})}
                        />
                      </div>
                    </div>
                    
                    <div className="space-y-2">
                      <label className="text-sm font-bold text-slate-700">현재 학년</label>
                      <select 
                        required
                        className="w-full px-5 py-4 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-accent/50 focus:border-accent transition-all appearance-none"
                        value={formData.grade}
                        onChange={(e) => setFormData({...formData, grade: e.target.value})}
                      >
                        <option value="">학년을 선택하세요</option>
                        <option value="middle1">중등 1학년</option>
                        <option value="middle2">중등 2학년</option>
                        <option value="middle3">중등 3학년</option>
                        <option value="high1">고등 1학년</option>
                        <option value="high2">고등 2학년</option>
                        <option value="high3">고등 3학년 (N수 포함)</option>
                      </select>
                    </div>
                    
                    <div className="space-y-2">
                      <label className="text-sm font-bold text-slate-700">문의 사항 (선택)</label>
                      <textarea 
                        rows={4}
                        placeholder="궁금하신 점을 자유롭게 적어주세요"
                        className="w-full px-5 py-4 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-accent/50 focus:border-accent transition-all resize-none"
                        value={formData.message}
                        onChange={(e) => setFormData({...formData, message: e.target.value})}
                      />
                    </div>
                    
                    <div className="pt-4">
                      <Button 
                        type="submit" 
                        variant="accent" 
                        className="w-full py-5 text-lg flex items-center justify-center gap-2"
                        disabled={loading}
                      >
                        {loading ? <Loader2 className="animate-spin" /> : <Send size={20} />}
                        상담 신청하기
                      </Button>
                      <p className="text-xs text-center text-slate-400 mt-4">
                        제공하신 정보는 상담 목적으로만 사용되며 안전하게 보호됩니다.
                      </p>
                    </div>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </section>

      {/* --- FOOTER --- */}
      <footer className="bg-slate-900 text-slate-300 py-16">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-4 gap-12 pb-12 border-b border-slate-800">
            <div className="col-span-2">
              <div className="flex items-center gap-2 mb-6">
                <GraduationCap className="text-accent" />
                <span className="text-xl font-bold text-white tracking-tighter uppercase">엘리트 스칼라스</span>
              </div>
              <p className="max-w-md mb-8">
                엘리트 스칼라스 아카데미는 학생들의 꿈을 현실로 만드는 프리미엄 교육 파트너입니다. 
                차별화된 전략과 압도적인 관리로 대한민국 입시의 새로운 기준을 제시합니다.
              </p>
              <div className="flex gap-4">
                <SocialLink icon={<MessageSquare size={18} />} />
                <SocialLink icon={<InstagramIcon size={18} />} />
                <SocialLink icon={<YoutubeIcon size={18} />} />
              </div>
            </div>
            
            <div>
              <h5 className="text-white font-bold mb-6">주요 메뉴</h5>
              <ul className="space-y-4 text-sm">
                {NAVIGATION.map(item => (
                  <li key={item.id}>
                    <button onClick={() => handleNavClick(item.id)} className="hover:text-accent transition-colors">
                      {item.label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
            
            <div>
              <h5 className="text-white font-bold mb-6">찾아오시는 길</h5>
              <p className="text-sm leading-relaxed mb-4">
                {ACADEMY_INFO.address}
              </p>
              <p className="text-sm font-bold text-white">{ACADEMY_INFO.phone}</p>
              <p className="text-xs text-slate-500 mt-2">사업자등록번호: 123-45-67890</p>
            </div>
          </div>
          
          <div className="pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs">
            <p>© 2026 {ACADEMY_INFO.name}. 모든 권리 보유.</p>
            <div className="flex gap-8">
              <a href="#" className="hover:text-white">개인정보처리방침</a>
              <a href="#" className="hover:text-white">이용약관</a>
              <a href="#" className="hover:text-white">학원운영규정</a>
            </div>
          </div>
        </div>
      </footer>

      {/* Persistent CTA Box (Mobile only or Desktop floating) */}
      <div className="fixed bottom-6 right-6 z-40 hidden md:flex flex-col gap-3">
        <motion.button 
          whileHover={{ scale: 1.1 }}
          className="w-14 h-14 bg-accent text-white rounded-full shadow-xl flex items-center justify-center"
          onClick={() => handleNavClick('contact')}
          title="상담 신청"
        >
          <Phone />
        </motion.button>
        <motion.button 
          whileHover={{ scale: 1.1 }}
          className="w-14 h-14 bg-[#31B057] text-white rounded-full shadow-xl flex items-center justify-center font-bold"
          title="카카오톡 상담"
        >
          톡
        </motion.button>
      </div>
    </div>
  );
}

// --- Helper Components ---

const AccordionItem = ({ question, answer }: { question: string; answer: string; key?: React.Key }) => {
  const [isOpen, setIsOpen] = useState(false);
  
  return (
    <div className="bg-white border border-slate-100 rounded-xl overflow-hidden transition-all shadow-sm">
      <button 
        className="w-full px-6 py-5 text-left flex justify-between items-center font-bold text-primary"
        onClick={() => setIsOpen(!isOpen)}
      >
        <span>{question}</span>
        <motion.div animate={{ rotate: isOpen ? 180 : 0 }}>
          <ChevronRight size={18} />
        </motion.div>
      </button>
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
          >
            <div className="px-6 pb-5 text-slate-600 border-t border-slate-50 pt-4 leading-relaxed">
              {answer}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

function SocialLink({ icon }: { icon: React.ReactNode }) {
  return (
    <a href="#" className="w-10 h-10 bg-white/5 rounded-full flex items-center justify-center hover:bg-accent hover:text-white transition-all text-slate-400">
      {icon}
    </a>
  );
}

// Custom Icons for footer or details (Mock)
const InstagramIcon = ({ size }: { size?: number }) => <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg>;
const YoutubeIcon = ({ size }: { size?: number }) => <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33 2.78 2.78 0 0 0 1.94 2C5.12 20 12 20 12 20s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.33 29 29 0 0 0-.46-5.33z"></path><polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02"></polygon></svg>;
const ChartIcon = ({ className }: { className?: string }) => <TrendingUp className={className} />;
