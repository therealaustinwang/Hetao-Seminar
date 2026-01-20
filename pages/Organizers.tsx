import React from 'react';

const OrganizersPage: React.FC = () => {
  const committees = [
      {
          role: "大会主席 (General Chair)",
          members: ["李海洲"]
      },
      {
          role: "大会执行主席 (Executive Chairs)",
          members: ["王昊奋", "Tom Ko", "王本友", "陈科海"]
      },
      {
          role: "指导委员会 (Steering Committee)",
          members: ["罗智泉", "张民", "黄萱菁", "Will Cong Lin"]
      },
      {
          role: "赞助主席 (Sponsorship Chair)",
          members: ["董正华 (Tentative)"]
      },
      {
          role: "宣传主席 (Publicity Chairs)",
          members: ["徐睿峰", "黄超 (Tentative)"]
      },
      {
          role: "Tourist Chair",
          members: ["蒋峰 (Tentative)"]
      },
      {
          role: "媒体赞助 (Media Sponsor)",
          members: ["红星新闻", "CCF 相关媒体", "寇享直播"]
      },
      {
          role: "线上主席 (Online Chair)",
          members: ["陈冠华"]
      }
  ];

  const localChairs = [
      "Tom Ko (深圳河套学院 AI4S2)",
      "张裕浩 (香港中文大学深圳)",
      "周莉 (香港中文大学深圳)",
      "刘学博 (哈尔滨工业大学深圳)",
      "陈冠华 (南方科技大学)",
      "杨敏 (深圳先进院)",
      "张瑞茂 (中山大学)",
      "袁春 (清华深圳研究院)",
      "袁粒 (北大深圳研究院)",
      "蒋峰 (深圳理工大学)", 
      "何秀强 (深圳技术大学)",
      "曾诗培 (深圳市大数据研究院)"
  ];

  const hostUnits = [
      "CCF 自然语言处理专业委员会",
      "深圳河套学院"
  ];

  const coOrganizers = [
      "深圳市科创局",
      "深圳市福田区政府人才局",
      "香港中文大学（深圳）",
      "哈尔滨工业大学（深圳）",
      "南方科技大学",
      "深圳先进院",
      "清华深圳研究院",
      "北大深圳研究院",
      "深圳理工大学",
      "深圳北理莫斯科大学",
      "深圳大学",
      "中山大学",
      "华南理工大学",
      "暨南大学",
      "深圳职业技术大学",
      "深圳信息职业技术大学",
      "深圳市大数据研究院",
      "国家健康医疗大数据研究院（深圳）",
      "深圳量子院",
      "IDEA",
      "华为高校合作部",
      "腾讯高校合作部",
      "狮子山人工智能研究院"
  ];

  return (
    <div className="bg-slate-50 min-h-screen py-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
             <h1 className="text-3xl font-bold text-slate-900 mb-4">组织机构 (Organizing Committee)</h1>
             <p className="text-slate-600">CCF 走进深圳河套学院暨 Agentic Intelligence for Human–AI Society 研讨会组织委员会</p>
        </div>

        <div className="grid gap-8">
            {committees.map((committee, idx) => (
                <div key={idx} className="bg-white rounded-xl shadow-sm border border-slate-200 p-8 text-center">
                    <h2 className="text-xl font-bold text-indigo-900 mb-6 uppercase tracking-wide border-b border-slate-100 pb-4 inline-block">
                        {committee.role}
                    </h2>
                    <div className="flex flex-wrap justify-center gap-6">
                        {committee.members.map((member, mIdx) => (
                            <div key={mIdx} className="text-slate-700 font-medium text-lg">
                                {member}
                            </div>
                        ))}
                    </div>
                </div>
            ))}
            
            {/* Local Chairs Special Section */}
            <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-8 text-center">
                 <h2 className="text-xl font-bold text-indigo-900 mb-6 uppercase tracking-wide border-b border-slate-100 pb-4 inline-block">
                    Local Chairs
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-left md:pl-20">
                    {localChairs.map((chair, idx) => (
                        <div key={idx} className="text-slate-700 font-medium">{chair}</div>
                    ))}
                </div>
            </div>

            {/* Host Units */}
            <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-8 text-center">
                 <h2 className="text-xl font-bold text-indigo-900 mb-6 uppercase tracking-wide border-b border-slate-100 pb-4 inline-block">
                    主办单位
                </h2>
                <div className="flex flex-col gap-2">
                    {hostUnits.map((unit, idx) => (
                        <div key={idx} className="text-slate-800 font-bold text-lg">{unit}</div>
                    ))}
                </div>
            </div>

            {/* Co-organizers */}
             <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-8 text-center">
                 <h2 className="text-xl font-bold text-indigo-900 mb-6 uppercase tracking-wide border-b border-slate-100 pb-4 inline-block">
                    协办单位
                </h2>
                <div className="flex flex-wrap justify-center gap-x-8 gap-y-3">
                    {coOrganizers.map((unit, idx) => (
                        <div key={idx} className="text-slate-600 text-sm">{unit}</div>
                    ))}
                </div>
            </div>

        </div>

        <div className="mt-16 text-center">
            <p className="text-slate-500 mb-4">有意参与志愿服务？</p>
            <a href="mailto:volunteer@workshop.org" className="text-indigo-600 font-medium hover:underline">
                联系本地主席
            </a>
        </div>
      </div>
    </div>
  );
};

export default OrganizersPage;