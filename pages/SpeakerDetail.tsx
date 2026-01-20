import React from 'react';
import { useParams, Link, Navigate } from 'react-router-dom';
import { ArrowLeft, Globe, BookOpen } from 'lucide-react';
import { speakers, talks } from '../data';
import { Badge } from '../components/ui/Badge';

const SpeakerDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const speaker = speakers.find(s => s.id === id);
  
  if (!speaker) {
      return <Navigate to="/speakers" replace />;
  }

  const speakerTalks = talks.filter(t => t.speakerIds.includes(speaker.id));

  return (
    <div className="bg-slate-50 min-h-screen py-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <Link to="/speakers" className="inline-flex items-center text-slate-500 hover:text-slate-900 mb-8 transition">
            <ArrowLeft className="w-4 h-4 mr-2" /> 返回嘉宾列表
        </Link>

        <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
            <div className="md:flex">
                <div className="md:w-1/3 h-80 md:h-auto relative">
                    <img 
                        src={speaker.photoUrl} 
                        alt={speaker.name} 
                        className="w-full h-full object-cover absolute inset-0"
                    />
                </div>
                <div className="p-8 md:w-2/3">
                    <div className="mb-4">
                        <Badge type={speaker.role} />
                    </div>
                    <h1 className="text-3xl font-bold text-slate-900 mb-2">{speaker.name}</h1>
                    <p className="text-xl text-slate-600 mb-6">{speaker.affiliation}</p>
                    
                    <div className="prose prose-slate mb-8 text-slate-600">
                        <p>{speaker.bio}</p>
                    </div>

                    <div className="flex gap-4 mb-8">
                        {speaker.website && (
                             <a href="#" className="flex items-center text-sm font-medium text-slate-600 hover:text-indigo-600 transition">
                                <Globe className="w-4 h-4 mr-1.5" /> 个人主页
                             </a>
                        )}
                        {speaker.scholar && (
                             <a href="#" className="flex items-center text-sm font-medium text-slate-600 hover:text-indigo-600 transition">
                                <BookOpen className="w-4 h-4 mr-1.5" /> Google Scholar
                             </a>
                        )}
                    </div>

                    {speakerTalks.length > 0 && (
                        <div className="border-t border-slate-100 pt-6">
                            <h3 className="text-sm font-bold text-slate-400 uppercase tracking-wider mb-4">相关报告</h3>
                            <div className="space-y-3">
                                {speakerTalks.map(talk => (
                                    <Link key={talk.id} to={`/talks/${talk.id}`} className="block p-4 rounded-lg bg-slate-50 hover:bg-indigo-50 border border-slate-100 hover:border-indigo-200 transition">
                                        <div className="flex items-center gap-2 mb-1">
                                            <Badge type={talk.type} className="text-[10px] px-1.5" />
                                            <span className="text-xs text-slate-500">{talk.time}</span>
                                        </div>
                                        <h4 className="font-semibold text-slate-900">{talk.title}</h4>
                                    </Link>
                                ))}
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
      </div>
    </div>
  );
};

export default SpeakerDetailPage;