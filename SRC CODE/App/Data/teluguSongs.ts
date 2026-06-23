import { Track } from '../types';

const albumArts: Record<string, string> = {
  arrahman: 'https://images.unsplash.com/photo-1589154904762-c258f3497b6b?w=200&h=200&fit=crop',
  anirudh:  'https://images.unsplash.com/photo-1559732277-7453b141e3a1?w=200&h=200&fit=crop',
  thaman:   'https://images.unsplash.com/photo-1627773755683-dfcf2774596a?w=200&h=200&fit=crop',
  dsp:      'https://images.unsplash.com/photo-1510279410431-2d0808d69bf8?w=200&h=200&fit=crop',
  bheems:   'https://images.unsplash.com/photo-1525183480399-e8706926adac?w=200&h=200&fit=crop',
  default1: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=200&h=200&fit=crop',
  default2: 'https://images.unsplash.com/photo-1511379938547-c1f69419868d?w=200&h=200&fit=crop',
  default3: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=200&h=200&fit=crop',
  default4: 'https://images.unsplash.com/photo-1501612780327-45045538702b?w=200&h=200&fit=crop',
};

function art(key: keyof typeof albumArts) { return albumArts[key]; }

export const teluguSongs: Track[] = [
  { id: 1001, title: 'Saami Saami', artist: 'Thaman S', albumArt: art('thaman'), duration: 256, year: '2021', isLiked: true },
  { id: 1002, title: 'Oo Antava', artist: 'Thaman S, Indravathi Chauhan', albumArt: art('thaman'), duration: 243, year: '2021', isLiked: true },
  { id: 1003, title: 'Buttabomma', artist: 'Armaan Malik', albumArt: art('default1'), duration: 221, year: '2019', isLiked: true },
  { id: 1004, title: 'Butta Bomma', artist: 'Devi Sri Prasad', albumArt: art('dsp'), duration: 218, year: '2020', isLiked: true },
  { id: 1005, title: 'Naatu Naatu', artist: 'M.M. Keeravani', albumArt: art('default2'), duration: 264, year: '2021', isLiked: true },
  { id: 1006, title: 'Srivalli', artist: 'Devi Sri Prasad, Sid Sriram', albumArt: art('dsp'), duration: 248, year: '2021', isLiked: true },
  { id: 1007, title: 'Pushpa Pushpa', artist: 'Devi Sri Prasad', albumArt: art('dsp'), duration: 212, year: '2023', isLiked: false },
  { id: 1008, title: 'Oo Solriya', artist: 'Anirudh Ravichander', albumArt: art('anirudh'), duration: 209, year: '2023', isLiked: false },
  { id: 1009, title: 'Bejeweled', artist: 'Thaman S', albumArt: art('thaman'), duration: 195, year: '2022', isLiked: false },
  { id: 1010, title: 'Rubaroo', artist: 'Bheems Ceciroleo, Chinmayi Sripada', albumArt: art('bheems'), duration: 245, year: '2024', isLiked: false },
  { id: 1011, title: 'Collar Ey Etthara', artist: 'Devi Sri Prasad, Ram Miriyala', albumArt: art('dsp'), duration: 198, year: '2024', isLiked: false },
  { id: 1012, title: 'Aaya Sher', artist: 'Anirudh Ravichander', albumArt: art('anirudh'), duration: 220, year: '2024', isLiked: false },
  { id: 1013, title: 'Jai Balayya', artist: 'Thaman S', albumArt: art('thaman'), duration: 232, year: '2023', isLiked: false },
  { id: 1014, title: 'Vareva', artist: 'Bheems Ceciroleo', albumArt: art('bheems'), duration: 208, year: '2023', isLiked: false },
  { id: 1015, title: 'Kushi Kushi', artist: 'Hesham Abdul Wahab', albumArt: art('default3'), duration: 235, year: '2023', isLiked: true },
];
