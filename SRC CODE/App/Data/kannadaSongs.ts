import { Track } from '../types';

const albumArts = {
  arjun:    'https://images.unsplash.com/photo-1563330232-57114bb0823c?w=200&h=200&fit=crop',
  ravi:     'https://images.unsplash.com/photo-1614680376573-df3480f0c6ff?w=200&h=200&fit=crop',
  ajay:     'https://images.unsplash.com/photo-1683023937580-ac905e3c2869?w=200&h=200&fit=crop',
  default1: 'https://images.unsplash.com/photo-1527261834078-9b37d35a4a32?w=200&h=200&fit=crop',
  default2: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=200&h=200&fit=crop',
  default3: 'https://images.unsplash.com/photo-1511379938547-c1f69419868d?w=200&h=200&fit=crop',
};

function art(k: keyof typeof albumArts) { return albumArts[k]; }

export const kannadaSongs: Track[] = [
  { id: 3001, title: 'Tagadhe Tagadu', artist: 'Arjun Janya', albumArt: art('arjun'), duration: 218, year: '2022', isLiked: true },
  { id: 3002, title: 'KGF Anthem', artist: 'Ravi Basrur', albumArt: art('ravi'), duration: 245, year: '2018', isLiked: true },
  { id: 3003, title: 'Salaga Salaga', artist: 'Ajay-Atul', albumArt: art('ajay'), duration: 232, year: '2021', isLiked: true },
  { id: 3004, title: 'Toliprema', artist: 'Arjun Janya', albumArt: art('arjun'), duration: 267, year: '2019', isLiked: true },
  { id: 3005, title: 'Yuddha Kaanda', artist: 'Ravi Basrur', albumArt: art('ravi'), duration: 198, year: '2022', isLiked: false },
  { id: 3006, title: 'Ee Sala Cup Namde', artist: 'V. Manohar', albumArt: art('default1'), duration: 212, year: '2011', isLiked: false },
  { id: 3007, title: 'Snehitane', artist: 'Mano Murthy', albumArt: art('default2'), duration: 278, year: '2003', isLiked: false },
  { id: 3008, title: 'Naanu Aadiddu', artist: 'Arjun Janya', albumArt: art('arjun'), duration: 234, year: '2021', isLiked: false },
  { id: 3009, title: 'Yaar Ee Ninna', artist: 'B. Ajaneesh Loknath', albumArt: art('default3'), duration: 256, year: '2020', isLiked: false },
  { id: 3010, title: 'Bombe Helutaithe', artist: 'V. Harikrishna', albumArt: art('default1'), duration: 289, year: '2007', isLiked: true },
  { id: 3011, title: 'Neene Neene', artist: 'Arjun Janya, Sonu Nigam', albumArt: art('arjun'), duration: 243, year: '2015', isLiked: false },
  { id: 3012, title: 'Yenide Yenide', artist: 'Judah Sandhy', albumArt: art('default2'), duration: 218, year: '2017', isLiked: false },
  { id: 3013, title: 'Rockstar', artist: 'Ravi Basrur', albumArt: art('ravi'), duration: 192, year: '2023', isLiked: false },
  { id: 3014, title: 'Rajakumara', artist: 'V. Harikrishna', albumArt: art('default3'), duration: 234, year: '2017', isLiked: false },
  { id: 3015, title: 'Aa Ante', artist: 'B. Ajaneesh Loknath', albumArt: art('default1'), duration: 261, year: '2019', isLiked: true },
];
