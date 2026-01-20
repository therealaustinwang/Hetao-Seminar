export enum SessionType {
  OPENING = 'Opening',
  KEYNOTE = 'Keynote',
  BREAK = 'Break',
  YOUTH_FORUM = 'Youth Forum',
  PANEL = 'Panel',
  POSTER = 'Poster',
  TRACK = 'Track',
}

export interface Speaker {
  id: string;
  name: string;
  affiliation: string;
  role: 'Keynote' | 'Invited' | 'Organizer' | 'Panelist';
  bio: string;
  photoUrl: string;
  website?: string;
  scholar?: string;
}

export interface Talk {
  id: string;
  title: string;
  type: SessionType;
  speakerIds: string[]; // references Speaker.id
  time: string;
  location?: string;
  abstract?: string;
  materialsUrl?: string;
}

export interface TrackSession {
  id: string;
  title: string;
  organizers: string[]; // Names string array for simplicity in tracks
  status: 'Confirmed' | 'Call for Participation';
}

export interface AgendaItem {
  time: string;
  title: string;
  type: SessionType;
  talkId?: string; // If it links to a specific talk detail
  details?: string;
}

export interface Sponsor {
  name: string;
  logo: string;
  tier: 'Platinum' | 'Gold' | 'Silver';
}
