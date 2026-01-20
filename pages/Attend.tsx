import React from 'react';
import { MapPin, Info, Car, Train } from 'lucide-react';

const AttendPage: React.FC = () => {
  return (
    <div className="bg-slate-50 min-h-screen py-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-3xl font-bold text-slate-900 mb-8">参会信息 (Attend Information)</h1>

        {/* Venue Section */}
        <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden mb-12">
            <div className="bg-slate-900 h-48 relative flex items-center justify-center">
                 <MapPin className="text-white/20 w-24 h-24" />
                 <div className="absolute bottom-4 left-6 text-white">
                     <h2 className="text-2xl font-bold">深圳河套学院</h2>
                     <p className="text-slate-300">深圳河套深港科技创新合作区</p>
                 </div>
            </div>
            <div className="p-8">
                <div className="grid md:grid-cols-2 gap-8">
                    <div>
                        <h3 className="text-lg font-bold text-slate-900 mb-4 flex items-center">
                            <MapPin className="w-5 h-5 text-indigo-600 mr-2" /> 地点 (Address)
                        </h3>
                        <p className="text-slate-600 mb-4">
                            深圳河套学院<br />
                            中国广东省深圳市福田区
                        </p>
                        <a href="https://maps.google.com/?q=Shenzhen+Hetao+College" target="_blank" rel="noreferrer" className="text-indigo-600 font-medium hover:underline text-sm">
                            在地图中打开 &rarr;
                        </a>
                    </div>
                    <div>
                        <h3 className="text-lg font-bold text-slate-900 mb-4 flex items-center">
                            <Car className="w-5 h-5 text-indigo-600 mr-2" /> 交通建议 (Transportation)
                        </h3>
                        <ul className="space-y-2 text-slate-600 text-sm">
                            <li className="flex gap-2">
                                <span className="font-semibold text-slate-800">地铁:</span> 建议乘坐地铁4号线或10号线至福田口岸站。
                            </li>
                            <li className="flex gap-2">
                                <span className="font-semibold text-slate-800">出租车:</span> 距离深圳宝安国际机场约40分钟车程。
                            </li>
                             <li className="flex gap-2">
                                <span className="font-semibold text-slate-800">跨境:</span> 临近香港落马洲，交通便利。
                            </li>
                        </ul>
                    </div>
                </div>
            </div>
        </div>

        {/* FAQ Section */}
        <div>
            <h2 className="text-2xl font-bold text-slate-900 mb-6 flex items-center">
                <Info className="w-6 h-6 mr-2 text-indigo-600" /> 常见问题 (FAQ)
            </h2>
            <div className="space-y-4">
                {[
                    { q: "如何注册报名？", a: "请通过 CCF 官方系统进行注册。本次活动是“CCF 走进深圳河套学院”系列活动。" },
                    { q: "是否提供线上直播？", a: "是的，寇享直播将提供线上直播服务，腾讯会议也将提供支持。" },
                    { q: "签证事宜？", a: "国际参会者如需办理来华签证，注册后可申请邀请函。" },
                    { q: "赞助联系？", a: "请联系赞助主席董正华（tentative）。" }
                ].map((item, idx) => (
                    <div key={idx} className="bg-white rounded-lg border border-slate-200 p-6">
                        <h3 className="font-bold text-slate-900 text-lg mb-2">{item.q}</h3>
                        <p className="text-slate-600">{item.a}</p>
                    </div>
                ))}
            </div>
        </div>
      </div>
    </div>
  );
};

export default AttendPage;