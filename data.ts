import { SessionType, Speaker, Talk, TrackSession, AgendaItem, Sponsor } from './types';

// Speakers & Committee Data
export const speakers: Speaker[] = [
  {
    id: 'li-haizhou',
    name: '李海洲',
    affiliation: '深圳河套学院 / 香港中文大学（深圳）',
    role: 'Organizer', // General Chair
    bio: '大会主席。',
    photoUrl: 'https://picsum.photos/id/1005/400/400',
  },
  {
    id: 'wang-haofen',
    name: '王昊奋',
    affiliation: '同济大学',
    role: 'Organizer', // Executive Chair
    bio: '大会执行主席。',
    photoUrl: 'https://picsum.photos/id/1012/400/400',
  },
  {
    id: 'tom-ko',
    name: 'Tom Ko',
    affiliation: '深圳河套学院',
    role: 'Organizer', // Executive Chair
    bio: '大会执行主席。',
    photoUrl: 'https://picsum.photos/id/1025/400/400',
  },
  {
    id: 'wang-benyou',
    name: '王本友',
    affiliation: '香港中文大学（深圳）',
    role: 'Organizer', // Executive Chair
    bio: '大会执行主席。',
    photoUrl: 'https://picsum.photos/id/1001/400/400',
  },
  {
    id: 'chen-kehai',
    name: '陈科海',
    affiliation: '鹏城实验室',
    role: 'Organizer', // Executive Chair
    bio: '大会执行主席。',
    photoUrl: 'https://picsum.photos/id/1006/400/400',
  },
  {
    id: 'luo-zhiquan',
    name: '罗智泉',
    affiliation: '深圳河套学院 / 香港中文大学（深圳）',
    role: 'Organizer', // Steering & Opening
    bio: '指导委员会成员，将发表开幕致辞。',
    photoUrl: 'https://picsum.photos/id/1015/400/400',
  },
  {
    id: 'huang-xuanjing',
    name: '黄萱菁',
    affiliation: '复旦大学',
    role: 'Keynote',
    bio: '指导委员会成员，主旨演讲嘉宾。主要研究领域为人工智能、自然语言处理等。',
    photoUrl: 'https://picsum.photos/id/338/400/400',
  },
  {
    id: 'liu-qun',
    name: '刘群',
    affiliation: '华为诺亚方舟实验室',
    role: 'Keynote',
    bio: '主旨演讲嘉宾。华为诺亚方舟实验室语音与语义计算首席科学家。',
    photoUrl: 'https://picsum.photos/id/1027/400/400',
  },
  {
    id: 'zhang-min',
    name: '张民',
    affiliation: '哈尔滨工业大学（深圳）',
    role: 'Organizer',
    bio: '指导委员会成员。',
    photoUrl: 'https://picsum.photos/id/1009/400/400',
  },
  {
    id: 'will-cong-lin',
    name: 'Will Cong Lin',
    affiliation: 'University',
    role: 'Organizer',
    bio: '指导委员会成员。',
    photoUrl: 'https://picsum.photos/id/1011/400/400',
  },
];

// Talks Data
export const talks: Talk[] = [
  {
    id: 'keynote-1',
    title: '主旨演讲 1',
    type: SessionType.KEYNOTE,
    speakerIds: ['huang-xuanjing'],
    time: '09:10–09:40',
    location: '深圳河套学院 主会场',
    abstract: '围绕 Agentic Intelligence for Human–AI Society 主题，探讨人机交互、智能体系统与社会智能等前沿方向。',
  },
  {
    id: 'keynote-2',
    title: '主旨演讲 2',
    type: SessionType.KEYNOTE,
    speakerIds: ['liu-qun'],
    time: '09:40–10:10',
    location: '深圳河套学院 主会场',
    abstract: '探讨人工智能技术在社会系统中的新形态、新机制与新挑战。',
  },
  {
    id: 'panel-1',
    title: 'Panel 圆桌讨论',
    type: SessionType.PANEL,
    speakerIds: ['huang-xuanjing', 'liu-qun', 'luo-zhiquan'], // Mocking panelists for now
    time: '11:30–12:00',
    location: '深圳河套学院 主会场',
    abstract: '嘉宾们将就大模型与智能体的未来发展展开深入对话。',
  }
];

// Morning Agenda (2026-01-31)
export const morningAgenda: AgendaItem[] = [
  { time: '09:00–09:10', title: '致辞：罗智泉 (Tentative)', type: SessionType.OPENING, details: 'Opening Remarks' },
  { time: '09:10–09:40', title: '主旨演讲 1：黄萱菁教授 (Tentative)', type: SessionType.KEYNOTE, talkId: 'keynote-1' },
  { time: '09:40–10:10', title: '主旨演讲 2：刘群教授 (Tentative)', type: SessionType.KEYNOTE, talkId: 'keynote-2' },
  { time: '10:10–10:20', title: '茶歇 (Tea Break)', type: SessionType.BREAK },
  { time: '10:20–11:40', title: '青年论坛 (马上开启讲者征集)', type: SessionType.YOUTH_FORUM },
  { time: '11:30–12:00', title: 'Panel 讨论', type: SessionType.PANEL, talkId: 'panel-1' },
  { time: '12:00–12:30', title: 'Poster Session 和午餐（便餐）', type: SessionType.POSTER },
];

// Afternoon Tracks (2:00-5:30 pm)
export const afternoonTracks: TrackSession[] = [
  { id: 'track-1', title: '多元价值观对齐', organizers: ['周莉', '胡言', '毛通', '祝建庆'], status: 'Confirmed' },
  { id: 'track-2', title: '语音大模型', organizers: ['张裕浩', '李翔'], status: 'Confirmed' },
  { id: 'track-3', title: '智能体', organizers: ['顾文渊', '陈舒年'], status: 'Confirmed' },
  { id: 'track-4', title: '社会模拟', organizers: ['韩佳乐', '曾诗培'], status: 'Confirmed' },
  { id: 'track-5', title: '大模型推理', organizers: ['于争'], status: 'Confirmed' },
  { id: 'track-6', title: 'More to be added', organizers: ['马上开启征集'], status: 'Call for Participation' },
];

export const sponsors: Sponsor[] = [
  { name: '腾讯 (Tencent)', logo: 'https://picsum.photos/200/80?random=1', tier: 'Platinum' },
  { name: '华为 (Huawei)', logo: 'https://picsum.photos/200/80?random=2', tier: 'Platinum' },
  { name: '红星新闻 (Red Star News)', logo: 'https://picsum.photos/200/80?random=3', tier: 'Gold' },
];
