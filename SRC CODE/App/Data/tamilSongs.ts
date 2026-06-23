import { Track } from '../types';

const albumArts: Record<string, string> = {
  anirudh: 'https://images.unsplash.com/photo-1559732277-7453b141e3a1?w=200&h=200&fit=crop',
  arrahman: 'https://images.unsplash.com/photo-1589154904762-c258f3497b6b?w=200&h=200&fit=crop',
  yuvan: 'https://images.unsplash.com/photo-1563330232-57114bb0823c?w=200&h=200&fit=crop',
  thaman: 'https://images.unsplash.com/photo-1627773755683-dfcf2774596a?w=200&h=200&fit=crop',
  imman: 'https://images.unsplash.com/photo-1525183480399-e8706926adac?w=200&h=200&fit=crop',
  sushin: 'https://images.unsplash.com/photo-1683023937580-ac905e3c2869?w=200&h=200&fit=crop',
  default1: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=200&h=200&fit=crop',
  default2: 'https://images.unsplash.com/photo-1511379938547-c1f69419868d?w=200&h=200&fit=crop',
  default3: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=200&h=200&fit=crop',
  default4: 'https://images.unsplash.com/photo-1501612780327-45045538702b?w=200&h=200&fit=crop',
  master: 'https://images.unsplash.com/photo-1614680376573-df3480f0c6ff?w=200&h=200&fit=crop',
};

function art(key: keyof typeof albumArts) { return albumArts[key]; }

export const tamilSongs: Track[] = [
  { id: 101, title: 'Vaathi Coming', artist: 'Anirudh Ravichander', albumArt: art('anirudh'), duration: 243, year: '2021', isLiked: true },
  { id: 102, title: 'Arabic Kuthu', artist: 'Anirudh Ravichander, Jonita Gandhi', albumArt: art('anirudh'), duration: 231, year: '2022', isLiked: true },
  { id: 103, title: 'Aalaporan Thamizhan', artist: 'Kailash Kher, A.R. Rahman', albumArt: art('arrahman'), duration: 245, year: '2017', isLiked: true },
  { id: 104, title: 'Chellamma', artist: 'A.R. Rahman', albumArt: art('arrahman'), duration: 198, year: '2021', isLiked: true },
  { id: 105, title: 'Rowdy Baby', artist: 'Yuvan Shankar Raja', albumArt: art('yuvan'), duration: 267, year: '2018', isLiked: true },
  { id: 106, title: 'Oh Manapenne', artist: 'Yuvan Shankar Raja, Sid Sriram', albumArt: art('yuvan'), duration: 289, year: '2021', isLiked: false },
  { id: 107, title: 'Saami Saami', artist: 'Thaman S', albumArt: art('thaman'), duration: 256, year: '2021', isLiked: false },
  { id: 108, title: 'Kaadhal Rojave', artist: 'Ilaiyaraaja', albumArt: art('default1'), duration: 298, year: '1992', isLiked: true },
  { id: 109, title: 'Kannazhaga', artist: 'D. Imman, Haricharan', albumArt: art('imman'), duration: 312, year: '2016', isLiked: false },
  { id: 110, title: 'Nee Partha Vizhigal', artist: 'D. Imman', albumArt: art('imman'), duration: 278, year: '2018', isLiked: false },
  { id: 111, title: 'Mazhai Kuruvi', artist: 'A.R. Rahman, Sid Sriram', albumArt: art('arrahman'), duration: 263, year: '2022', isLiked: true },
  { id: 112, title: 'Kaavaalaa', artist: 'Anirudh Ravichander, Shilpa Rao', albumArt: art('anirudh'), duration: 221, year: '2023', isLiked: true },
  { id: 113, title: 'Athmave Poo', artist: 'Sushin Shyam', albumArt: art('sushin'), duration: 278, year: '2022', isLiked: true },
  { id: 114, title: 'Nenjukkul Peidhidum', artist: 'Harris Jayaraj', albumArt: art('default2'), duration: 256, year: '2007', isLiked: false },
  { id: 115, title: 'Innum Konjam Neram', artist: 'Harris Jayaraj, Karthik', albumArt: art('default3'), duration: 289, year: '2012', isLiked: false },
];

export const composerPlaylists = [
  {
    id: 'anirudh',
    name: 'Anirudh Hits',
    description: 'Best of Anirudh Ravichander',
    image: albumArts.anirudh,
    songs: tamilSongs.filter(s => s.artist.toLowerCase().includes('anirudh')),
  },
  {
    id: 'arrahman',
    name: 'A.R. Rahman',
    description: 'Timeless classics by the maestro',
    image: albumArts.arrahman,
    songs: tamilSongs.filter(s => s.artist.toLowerCase().includes('rahman')),
  },
  {
    id: 'yuvan',
    name: 'Yuvan Vibes',
    description: 'Melody & mass by Yuvan Shankar Raja',
    image: albumArts.yuvan,
    songs: tamilSongs.filter(s => s.artist.toLowerCase().includes('yuvan')),
  },
];

export function formatDuration(seconds: number): string {
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  return `${m}:${s.toString().padStart(2, '0')}`;
}
