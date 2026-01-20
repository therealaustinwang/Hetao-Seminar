import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Search } from 'lucide-react';
import { speakers } from '../data';
import { Badge } from '../components/ui/Badge';

const SpeakersPage: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredSpeakers = speakers.filter(s => 
    s.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    s.affiliation.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="bg-slate-50 min-h-screen py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-10 text-center">
            <h1 className="text-3xl font-bold text-slate-900 mb-4">会议嘉宾 (Speakers)</h1>
            <p className="text-slate-600 max-w-2xl mx-auto">
                了解 Agentic AI 领域的研究学者、行业领袖与先驱。
            </p>
        </div>

        {/* Search */}
        <div className="max-w-xl mx-auto mb-12 relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <Search className="h-5 w-5 text-slate-400" />
            </div>
            <input
                type="text"
                className="block w-full pl-10 pr-3 py-3 border border-slate-300 rounded-lg leading-5 bg-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition sm:text-sm"
                placeholder="搜索嘉宾姓名或单位..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
            />
        </div>

        {/* Grid */}
        {filteredSpeakers.length > 0 ? (
             <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
             {filteredSpeakers.map((speaker) => (
                 <Link key={speaker.id} to={`/speakers/${speaker.id}`} className="bg-white rounded-lg border border-slate-200 overflow-hidden hover:shadow-lg transition group flex flex-col">
                     <div className="aspect-square bg-slate-200 overflow-hidden">
                         <img 
                             src={speaker.photoUrl} 
                             alt={speaker.name} 
                             className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                         />
                     </div>
                     <div className="p-4 flex flex-col flex-grow">
                         <div className="mb-2">
                             <Badge type={speaker.role} />
                         </div>
                         <h3 className="text-lg font-bold text-slate-900 group-hover:text-indigo-600 transition">{speaker.name}</h3>
                         <p className="text-sm text-slate-500 mb-3">{speaker.affiliation}</p>
                         
                         <div className="mt-auto pt-3 border-t border-slate-50">
                             <span className="text-xs font-medium text-indigo-600 opacity-0 group-hover:opacity-100 transition-opacity">
                                 查看详情 &rarr;
                             </span>
                         </div>
                     </div>
                 </Link>
             ))}
         </div>
        ) : (
            <div className="text-center py-20">
                <p className="text-slate-500 text-lg">未找到匹配 "{searchTerm}" 的嘉宾</p>
            </div>
        )}
      </div>
    </div>
  );
};

export default SpeakersPage;