// Common types for the application
export interface User {
  id: string;
  name: string;
  email: string;
}

// Hobby management types
export interface Hobby {
  id: string;
  name: string;
  category: HobbyCategory;
  description?: string;
  goal?: string;
  totalHours: number;
  progress: number; // percentage 0-100
  lastActive: Date;
  icon: string; // FontAwesome icon class
}

export type HobbyCategory = 
  | 'reading' 
  | 'sports' 
  | 'art' 
  | 'music' 
  | 'cooking' 
  | 'travel' 
  | 'photography' 
  | 'tech' 
  | 'gaming' 
  | 'crafts' 
  | 'other';

export interface ActivityRecord {
  id: string;
  hobbyId: string;
  duration: number; // minutes
  note?: string;
  timestamp: Date;
}