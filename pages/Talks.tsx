import React from 'react';
import { Link } from 'react-router-dom';
import { talks, speakers } from '../data';
import { Badge } from '../components/ui/Badge';
import { Calendar, MapPin } from 'lucide-react';

const TalksPage: React.FC = () => {
  return (
    <div className="bg-slate-50 min-h-screen py-12">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="mb-12">
                <h1 className="text-3xl font-bold text-slate-900 mb-4">特邀报告与主旨演讲</h1>
                <p className="text-slate-600">大会主旨演讲（Keynote）详细摘要与日程。</p>
            </div>

            <div className="space-y-6">
                {talks.map((talk) => {
                    const talkSpeakers = speakers.filter(s => talk.speakerIds.includes(s.id));
                    
                    return (
                        <Link key={talk.id} to={`/talks/${talk.id}`} className="block bg-white rounded-xl shadow-sm border border-slate-200 p-6 hover:shadow-md hover:border-indigo-200 transition group">
                            <div className="flex flex-col md:flex-row md:items-start gap-6">
                                <div className="md:w-3/4">
                                    <div className="flex items-center gap-3 mb-3">
                                        <Badge type={talk.type} />
                                        <div className="flex items-center text-xs text-slate-500 font-medium">
                                            <Calendar className="w-3 h-3 mr-1" /> {talk.time}
                                        </div>
                                         <div className="flex items-center text-xs text-slate-500 font-medium">
                                            <MapPin className="w-3 h-3 mr-1" /> {talk.location}
                                        </div>
                                    </div>
                                    <h2 className="text-xl font-bold text-slate-900 mb-3 group-hover:text-indigo-600 transition">{talk.title}</h2>
                                    <p className="text-slate-600 line-clamp-2 text-sm">{talk.abstract}</p>
                                </div>
                                <div className="md:w-1/4 flex flex-col items-start md:items-end">
                                     <div className="flex -space-x-2 overflow-hidden mb-2">
                                        {talkSpeakers.map(s => (
                                            <img 
                                                key={s.id}
                                                className="inline-block h-10 w-10 rounded-full ring-2 ring-white object-cover"
                                                src={s.photoUrl}
                                                alt={s.name}
                                            />
                                        ))}
                                    </div>
                                    <div className="text-sm font-medium text-slate-900 text-right">
                                        {talkSpeakers.map(s => s.name).join(' & ')}
                                    </div>
                                    <div className="text-xs text-slate-500 text-right">
                                        {talkSpeakers[0]?.affiliation}
                                    </div>
                                </div>
                            </div>
                        </Link>
                    );
                })}
            </div>
        </div>
    </div>
  );
};

export default TalksPage;