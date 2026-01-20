import React from 'react';
import { Link } from 'react-router-dom';
import { Bell, Clock, FileText, ChevronRight, ArrowRight } from 'lucide-react';
import { sponsors, afternoonTracks } from '../data';

const HomePage: React.FC = () => {
  // Mock News Data
  const newsItems = [
    { date: '2026-01-20', content: '会议完整日程已发布 (Full Agenda Available)。' },
    { date: '2026-01-15', content: '开放 Poster 征集，欢迎踊跃投稿。' },
    { date: '2026-01-01', content: 'Agentic Intelligence Workshop 官方网站正式上线。' },
  ];

  return (
    <div className="bg-slate-50 min-h-screen font-sans text-slate-900 selection:bg-indigo-500 selection:text-white">
      
      {/* 1. Hero Section: Mimicking the reference design (Centered, Dark, Text-based) */}
      <div className="relative bg-[#020617] text-white overflow-hidden min-h-[70vh] flex flex-col justify-center items-center text-center px-4">
        {/* Abstract Background Elements - Subtle Cyan/Teal glow like the reference */}
        <div className="absolute inset-0 z-0">
             {/* Large faint brain/network graphic placeholder - using radial gradients to simulate the mood */}
             <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-cyan-900/10 rounded-full blur-[120px] pointer-events-none"></div>
             <div className="absolute bottom-0 left-0 w-[50%] h-[50%] bg-blue-900/10 blur-[100px] pointer-events-none"></div>
        </div>

        <div className="relative z-10 max-w-5xl mx-auto space-y-8 py-12">
            
            {/* Main Title */}
            <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight leading-tight">
              Agentic Intelligence <br />
              <span className="block mt-2 text-white">for Human–AI Society</span>
            </h1>
            
            {/* Subtitle */}
            <p className="text-xl md:text-2xl font-bold text-whites tracking-wide max-w-4xl mx-auto leading-normal">
              探索智能体系统的未来、价值观对齐与社会结构演变
            </p>

            {/* Date & Location - Plain text, centered, no cards */}
            <div className="pt-6 space-y-2 text-lg md:text-xl text-slate-300 font-semibold tracking-wide">
                <p>深圳河套学院 (Shenzhen Hetao College)</p>
                <p>2026年1月31日</p>
            </div>
            
            {/* CTAs */}
            <div className="pt-8 flex flex-wrap justify-center gap-6">
                <Link to="/program" className="px-8 py-3 rounded-full bg-indigo-600 text-white font-semibold hover:bg-indigo-700 transition shadow-lg shadow-indigo-900/30">
                  查看日程 Agenda
                </Link>
                <Link to="/attend" className="px-8 py-3 rounded-full border border-slate-600 text-slate-300 font-semibold hover:bg-slate-800 hover:text-white transition">
                  参会指南 Attend
                </Link>
            </div>
        </div>
      </div>

      {/* 2. Content Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 relative z-20">
        
        {/* Intro Card */}
        <div className="bg-white rounded-2xl shadow-xl border border-slate-200 p-6 md:p-12 mb-12">
            <h2 className="text-2xl font-bold text-slate-900 mb-6 flex items-center gap-2">
                <span className="w-1.5 h-8 bg-indigo-600 rounded-full"></span>
                会议背景 (Background)
            </h2>
            <div className="prose prose-slate max-w-none text-slate-700 leading-relaxed text-justify grid md:grid-cols-2 gap-8 md:gap-12">
                <div>
                    <p className="mb-4">
                    深圳河套学院是国家级人工智能人才培养试验区，依托粤港澳大湾区的区位与制度优势，面向全球整合优质学术与产业资源。
                    为进一步加强深圳河套学院与高校、产业界的交流合作，深圳河套学院联合中国计算机学会（CCF）自然语言处理专委会共同举办“CCF 走进深圳河套学院”系列活动。
                    </p>
                </div>
                <div>
                    <p className="mb-4">
                    本次活动以 <strong>“Agentic Intelligence for Human–AI Society”</strong> 为主题，围绕人机交互、智能体系统与社会智能等前沿方向，
                    设置主题报告、青年报告及圆桌讨论等多个环节，系统探讨人工智能技术在社会系统中的新形态、新机制与新挑战。
                    </p>
                     <Link to="/program" className="inline-flex items-center text-indigo-600 font-semibold hover:text-indigo-800 transition mt-2">
                        了解详细日程 <ArrowRight className="w-4 h-4 ml-1" />
                    </Link>
                </div>
            </div>
        </div>

        {/* 3. Info Grid (Bento Style) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
            
            {/* News Column (2/3 width) */}
            <div className="md:col-span-2 bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden flex flex-col">
                <div className="px-6 py-4 border-b border-slate-100 bg-slate-50/50 flex justify-between items-center">
                    <h3 className="font-bold text-slate-800 flex items-center gap-2">
                        <Bell className="w-5 h-5 text-indigo-600" />
                        最新动态 (News)
                    </h3>
                    <span className="flex h-2 w-2 relative">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-indigo-400 opacity-75"></span>
                        <span className="relative inline-flex rounded-full h-2 w-2 bg-indigo-500"></span>
                    </span>
                </div>
                <div className="p-6 flex-grow">
                    <div className="space-y-6">
                        {newsItems.map((item, idx) => (
                            <div key={idx} className="flex gap-4 items-start group">
                                <div className="flex-shrink-0 w-24 pt-1">
                                    <span className="inline-block px-2 py-1 bg-slate-100 text-slate-600 text-xs font-mono font-medium rounded">
                                        {item.date}
                                    </span>
                                </div>
                                <div className="flex-grow pt-0.5 border-b border-slate-100 pb-6 group-last:border-0 group-last:pb-0">
                                    <p className="text-slate-800 font-medium group-hover:text-indigo-600 transition duration-300">
                                        {item.content}
                                    </p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Dates Column (1/3 width) */}
            <div className="md:col-span-1 bg-indigo-900 text-white rounded-2xl shadow-lg overflow-hidden flex flex-col relative">
                <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 rounded-full blur-2xl transform translate-x-10 -translate-y-10"></div>
                
                <div className="px-6 py-4 border-b border-white/10 flex items-center gap-2 relative z-10">
                    <Clock className="w-5 h-5 text-indigo-300" />
                    <h3 className="font-bold">重要日期 (Dates)</h3>
                </div>
                <div className="p-6 relative z-10 flex-grow flex flex-col justify-between space-y-6">
                    <div className="space-y-4">
                        <div className="flex justify-between items-baseline border-b border-white/10 pb-2">
                            <span className="text-indigo-200 text-sm">Poster 投稿截止</span>
                            <span className="font-mono font-bold">Jan 28</span>
                        </div>
                        <div className="flex justify-between items-baseline border-b border-white/10 pb-2">
                            <span className="text-indigo-200 text-sm">注册截止</span>
                            <span className="font-mono font-bold">Jan 30</span>
                        </div>
                        <div className="flex justify-between items-baseline">
                            <span className="text-white font-bold">会议召开</span>
                            <span className="font-mono font-bold text-indigo-300">Jan 31</span>
                        </div>
                    </div>
                    
                    <div className="bg-white/10 rounded-lg p-4 backdrop-blur-sm">
                        <p className="text-xs text-indigo-200 leading-relaxed">
                            <span className="font-bold text-white block mb-1">注意 (Note):</span>
                            所有截止时间均为北京时间 (GMT+8) 23:59。
                        </p>
                    </div>
                </div>
            </div>
        </div>

        {/* 4. Tracks Section */}
        <div className="mb-16">
            <h2 className="text-2xl font-bold text-slate-900 mb-8 flex items-center gap-2">
                <span className="w-1.5 h-8 bg-indigo-600 rounded-full"></span>
                分论坛主题 (Tracks)
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                {afternoonTracks.map((track) => (
                    <div key={track.id} className="group bg-white border border-slate-200 rounded-xl p-6 hover:shadow-lg hover:border-indigo-300 transition-all duration-300 flex flex-col">
                         <div className="flex justify-between items-start mb-3">
                             <div className="p-2 bg-indigo-50 text-indigo-600 rounded-lg group-hover:bg-indigo-600 group-hover:text-white transition-colors duration-300">
                                 <FileText className="w-5 h-5" />
                             </div>
                             {track.status === 'Call for Participation' && (
                                <span className="text-[10px] font-bold bg-amber-100 text-amber-700 px-2 py-0.5 rounded-full border border-amber-200">
                                    征集中
                                </span>
                             )}
                         </div>
                         <h3 className="text-lg font-bold text-slate-900 mb-2 group-hover:text-indigo-700 transition">{track.title}</h3>
                         <div className="mt-auto pt-4 border-t border-slate-50">
                             <p className="text-xs text-slate-400 uppercase font-semibold mb-1">组织者 Organizers</p>
                             <p className="text-sm text-slate-600 line-clamp-1">{track.organizers.join('、')}</p>
                         </div>
                    </div>
                ))}
            </div>
             <div className="mt-6 text-center">
                <Link to="/program" className="inline-flex items-center text-sm font-medium text-slate-500 hover:text-indigo-600 transition">
                    查看完整分论坛安排 <ChevronRight className="w-4 h-4 ml-1" />
                </Link>
             </div>
        </div>

        {/* 5. Sponsors Minimal */}
        <div className="border-t border-slate-200 pt-12 pb-6">
            <p className="text-center text-sm font-semibold text-slate-400 uppercase tracking-wider mb-8">
                合作伙伴与赞助 (Sponsors & Partners)
            </p>
            <div className="flex flex-wrap justify-center items-center gap-12 opacity-60 hover:opacity-100 transition-opacity duration-500">
                {sponsors.map((sponsor) => (
                    <img key={sponsor.name} src={sponsor.logo} alt={sponsor.name} className="h-10 grayscale hover:grayscale-0 transition" />
                ))}
            </div>
        </div>
      </div>
    </div>
  );
};

export default HomePage;