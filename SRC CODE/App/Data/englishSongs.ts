import { Track } from '../types';

const albumArts = {
  pop1: 'https://images.unsplash.com/photo-1598387180756-da59264b20de?w=200&h=200&fit=crop',
  pop2: 'https://images.unsplash.com/photo-1487180144351-b8472da7d491?w=200&h=200&fit=crop',
  pop3: 'https://images.unsplash.com/photo-1571974595791-57d3e41a6f55?w=200&h=200&fit=crop',
  indie:'https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?w=200&h=200&fit=crop',
  rb:   'https://images.unsplash.com/photo-1598899134739-24c46f58b8c0?w=200&h=200&fit=crop',
  alt:  'https://images.unsplash.com/photo-1508700115892-45ecd05ae2ad?w=200&h=200&fit=crop',
};

function art(k: keyof typeof albumArts) { return albumArts[k]; }

export const englishSongs: Track[] = [
  { id: 5001, title: 'Blinding Lights', artist: 'The Weeknd', albumArt: art('rb'), duration: 200, year: '2019', isLiked: true },
  { id: 5002, title: 'Shape of You', artist: 'Ed Sheeran', albumArt: art('pop1'), duration: 234, year: '2017', isLiked: true },
  { id: 5003, title: 'Levitating', artist: 'Dua Lipa', albumArt: art('pop2'), duration: 203, year: '2020', isLiked: true },
  { id: 5004, title: 'Anti-Hero', artist: 'Taylor Swift', albumArt: art('pop3'), duration: 200, year: '2022', isLiked: true },
  { id: 5005, title: 'As It Was', artist: 'Harry Styles', albumArt: art('indie'), duration: 167, year: '2022', isLiked: true },
  { id: 5006, title: 'Heat Waves', artist: 'Glass Animals', albumArt: art('indie'), duration: 238, year: '2020', isLiked: false },
  { id: 5007, title: 'Stay', artist: 'The Kid LAROI, Justin Bieber', albumArt: art('pop1'), duration: 141, year: '2021', isLiked: false },
  { id: 5008, title: 'Peaches', artist: 'Justin Bieber', albumArt: art('pop2'), duration: 197, year: '2021', isLiked: false },
  { id: 5009, title: 'Bad Habits', artist: 'Ed Sheeran', albumArt: art('pop3'), duration: 231, year: '2021', isLiked: false },
  { id: 5010, title: 'Industry Baby', artist: 'Lil Nas X, Jack Harlow', albumArt: art('rb'), duration: 212, year: '2021', isLiked: false },
  { id: 5011, title: 'Easy On Me', artist: 'Adele', albumArt: art('pop1'), duration: 224, year: '2021', isLiked: true },
  { id: 5012, title: 'Good 4 U', artist: 'Olivia Rodrigo', albumArt: art('alt'), duration: 178, year: '2021', isLiked: false },
  { id: 5013, title: 'Cold Heart', artist: 'Elton John, Dua Lipa', albumArt: art('pop2'), duration: 204, year: '2021', isLiked: false },
  { id: 5014, title: 'Essence', artist: 'Wizkid, Tems', albumArt: art('rb'), duration: 244, year: '2020', isLiked: false },
  { id: 5015, title: 'Golden Hour', artist: 'JVKE', albumArt: art('indie'), duration: 209, year: '2022', isLiked: true },
];
