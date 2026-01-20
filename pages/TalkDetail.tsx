import React from 'react';
import { useParams, Link, Navigate } from 'react-router-dom';
import { ArrowLeft, Clock, MapPin, CalendarPlus, FileText } from 'lucide-react';
import { talks, speakers } from '../data';
import { Badge } from '../components/ui/Badge';

const TalkDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const talk = talks.find(t => t.id === id);

  if (!talk) return <Navigate to="/talks" replace />;

  const talkSpeakers = speakers.filter(s => talk.speakerIds.includes(s.id));

  return (
    <div className="bg-slate-50 min-h-screen py-12">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <Link to="/talks" className="inline-flex items-center text-slate-500 hover:text-slate-900 mb-8 transition">
            <ArrowLeft className="w-4 h-4 mr-2" /> 返回列表
        </Link>

        <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-8 md:p-12">
            <div className="mb-6">
                <Badge type={talk.type} className="text-sm px-3 py-1" />
            </div>

            <h1 className="text-3xl md:text-4xl font-extrabold text-slate-900 mb-6 leading-tight">
                {talk.title}
            </h1>

            <div className="flex flex-wrap gap-6 mb-10 pb-8 border-b border-slate-100">
                <div className="flex items-center text-slate-600">
                    <Clock className="w-5 h-5 mr-2 text-indigo-500" />
                    <span className="font-medium">{talk.time}</span>
                </div>
                <div className="flex items-center text-slate-600">
                    <MapPin className="w-5 h-5 mr-2 text-indigo-500" />
                    <span className="font-medium">{talk.location}</span>
                </div>
            </div>

            {/* Speaker Section */}
            <div className="mb-10">
                <h3 className="text-sm font-bold text-slate-400 uppercase tracking-wider mb-4">演讲嘉宾</h3>
                <div className="grid gap-4">
                    {talkSpeakers.map(speaker => (
                        <Link key={speaker.id} to={`/speakers/${speaker.id}`} className="flex items-center gap-4 group p-3 -mx-3 rounded-lg hover:bg-slate-50 transition">
                            <img src={speaker.photoUrl} alt={speaker.name} className="w-16 h-16 rounded-full object-cover" />
                            <div>
                                <h4 className="text-lg font-bold text-slate-900 group-hover:text-indigo-600">{speaker.name}</h4>
                                <p className="text-slate-500">{speaker.affiliation}</p>
                            </div>
                        </Link>
                    ))}
                </div>
            </div>

            {/* Abstract */}
            <div className="mb-10">
                <h3 className="text-sm font-bold text-slate-400 uppercase tracking-wider mb-4">摘要 (Abstract)</h3>
                <div className="prose prose-slate max-w-none text-slate-700 leading-relaxed">
                    <p>{talk.abstract}</p>
                </div>
            </div>

            {/* Actions */}
            <div className="flex flex-col sm:flex-row gap-4 pt-6 border-t border-slate-100">
                 <button className="inline-flex items-center justify-center px-4 py-2 border border-slate-300 rounded-lg text-slate-700 font-medium hover:bg-slate-50 transition">
                    <CalendarPlus className="w-4 h-4 mr-2" /> 添加到日历
                 </button>
                 <button className="inline-flex items-center justify-center px-4 py-2 border border-slate-300 rounded-lg text-slate-700 font-medium hover:bg-slate-50 transition cursor-not-allowed opacity-50">
                    <FileText className="w-4 h-4 mr-2" /> 下载资料 (会后提供)
                 </button>
            </div>
        </div>
      </div>
    </div>
  );
};

export default TalkDetailPage;