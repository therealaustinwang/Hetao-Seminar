import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Clock, MapPin, ChevronRight, Download } from 'lucide-react';
import { morningAgenda, afternoonTracks } from '../data';
import { Badge } from '../components/ui/Badge';
import { SessionType } from '../types';

const ProgramPage: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'morning' | 'afternoon'>('morning');

  return (
    <div className="bg-slate-50 min-h-screen pb-20">
      {/* Header */}
      <div className="bg-white border-b border-slate-200">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <h1 className="text-3xl font-bold text-slate-900 mb-4">会议日程 (Agenda)</h1>
          <div className="flex flex-col sm:flex-row sm:items-center text-slate-500 gap-4 text-sm">
            <div className="flex items-center gap-2">
               <Clock className="w-4 h-4" />
               <span>2026年1月31日</span>
            </div>
            <div className="hidden sm:block text-slate-300">|</div>
            <div className="flex items-center gap-2">
               <MapPin className="w-4 h-4" />
               <span>深圳河套学院</span>
            </div>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="sticky top-16 z-40 bg-white/95 backdrop-blur shadow-sm border-b border-slate-200">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex space-x-8">
            <button
              onClick={() => setActiveTab('morning')}
              className={`py-4 text-sm font-medium border-b-2 transition-colors ${
                activeTab === 'morning'
                  ? 'border-indigo-600 text-indigo-600'
                  : 'border-transparent text-slate-500 hover:text-slate-700 hover:border-slate-300'
              }`}
            >
              上午主论坛 (Morning Session)
            </button>
            <button
              onClick={() => setActiveTab('afternoon')}
              className={`py-4 text-sm font-medium border-b-2 transition-colors ${
                activeTab === 'afternoon'
                  ? 'border-indigo-600 text-indigo-600'
                  : 'border-transparent text-slate-500 hover:text-slate-700 hover:border-slate-300'
              }`}
            >
              下午分论坛 (Afternoon Tracks)
            </button>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {activeTab === 'morning' ? (
          <div className="space-y-8">
             <div className="relative border-l-2 border-slate-200 pl-8 space-y-12 ml-4">
                {morningAgenda.map((item, index) => (
                  <div key={index} className="relative group">
                    {/* Timeline Dot */}
                    <div className={`absolute -left-[41px] top-1 w-5 h-5 rounded-full border-4 border-white ${
                        item.type === SessionType.BREAK || item.type === SessionType.POSTER 
                        ? 'bg-slate-300' 
                        : 'bg-indigo-600 shadow-md group-hover:scale-110 transition-transform'
                    }`}></div>
                    
                    <div className="flex flex-col sm:flex-row gap-4 sm:gap-8 items-start">
                      <div className="w-32 flex-shrink-0 pt-1">
                        <span className="text-sm font-mono font-medium text-slate-500 block">{item.time}</span>
                      </div>
                      <div className="flex-grow bg-white p-6 rounded-xl border border-slate-200 shadow-sm hover:shadow-md transition-all">
                         <div className="flex justify-between items-start mb-2">
                             <Badge type={item.type} />
                         </div>
                         <h3 className="text-lg font-bold text-slate-900 mb-1">
                            {item.talkId ? (
                                <Link to={`/talks/${item.talkId}`} className="hover:text-indigo-600 hover:underline decoration-indigo-300 decoration-2 underline-offset-2">
                                    {item.title}
                                </Link>
                            ) : (
                                <span>{item.title}</span>
                            )}
                         </h3>
                         {item.details && <p className="text-sm text-slate-500 mt-1">{item.details}</p>}
                         {item.type === SessionType.YOUTH_FORUM && (
                             <div className="mt-3 inline-block px-3 py-1 bg-amber-50 text-amber-700 text-xs font-medium rounded border border-amber-100">
                                 马上开启讲者征集
                             </div>
                         )}
                      </div>
                    </div>
                  </div>
                ))}
             </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="col-span-1 md:col-span-2 text-center mb-4">
                <h2 className="text-xl font-bold text-slate-800">下午分论坛 (2:00-5:30 pm)</h2>
            </div>
            {afternoonTracks.map((track) => (
              <div key={track.id} className="bg-white rounded-xl border border-slate-200 shadow-sm hover:shadow-md transition p-6 flex flex-col h-full">
                <div className="flex justify-between items-start mb-4">
                  <div className="px-2 py-1 bg-slate-100 text-slate-600 text-xs font-bold uppercase tracking-wide rounded">
                    Track / 分论坛
                  </div>
                  {track.status === 'Call for Participation' && (
                    <span className="flex items-center text-xs font-bold text-amber-600 bg-amber-50 px-2 py-1 rounded-full animate-pulse">
                        征集中
                    </span>
                  )}
                </div>
                
                <h3 className="text-xl font-bold text-slate-900 mb-4">{track.title}</h3>
                
                <div className="mt-auto">
                   <h4 className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">组织/协助 (Organizers)</h4>
                   <div className="flex flex-wrap gap-2">
                       {track.organizers.map((org, idx) => (
                           <span key={idx} className="text-sm text-slate-700 bg-slate-50 px-2 py-1 rounded border border-slate-100">
                               {org}
                           </span>
                       ))}
                   </div>
                </div>
                
                <div className="mt-6 pt-4 border-t border-slate-100 flex justify-end">
                    <button className="text-sm font-medium text-indigo-600 hover:text-indigo-800 flex items-center group">
                        查看详情 <ChevronRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" />
                    </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
      
      {/* Download PDF CTA */}
      <div className="fixed bottom-8 right-8 z-30">
        <button className="flex items-center gap-2 bg-slate-900 text-white px-5 py-3 rounded-full shadow-xl hover:bg-slate-800 transition transform hover:-translate-y-1">
            <Download className="w-5 h-5" />
            <span className="font-medium">下载 PDF 手册</span>
        </button>
      </div>
    </div>
  );
};

export default ProgramPage;