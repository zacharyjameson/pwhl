export interface Team {
  id: string;
  name: string;
  shortName: string;
  city: string;
  primaryColor: string;
  secondaryColor: string;
}

export interface Player {
  id: string;
  teamId: string;
  firstName: string;
  lastName: string;
  position: 'F' | 'D' | 'G';
  jerseyNumber: number;
}

export interface Game {
  id: string;
  homeTeamId: string;
  awayTeamId: string;
  scheduledAt: string;
  status: 'scheduled' | 'live' | 'final';
  homeScore?: number;
  awayScore?: number;
}

export interface Standing {
  teamId: string;
  season: string;
  gamesPlayed: number;
  wins: number;
  losses: number;
  otLosses: number;
  points: number;
}
