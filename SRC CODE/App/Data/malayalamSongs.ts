import { Track } from '../types';

const albumArts = {
  sushin:   'https://images.unsplash.com/photo-1683023937580-ac905e3c2869?w=200&h=200&fit=crop',
  vishal:   'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=200&h=200&fit=crop',
  bilahari: 'https://images.unsplash.com/photo-1501612780327-45045538702b?w=200&h=200&fit=crop',
  default1: 'https://images.unsplash.com/photo-1514320291840-2e0a9bf2a9ae?w=200&h=200&fit=crop',
  default2: 'https://images.unsplash.com/photo-1511379938547-c1f69419868d?w=200&h=200&fit=crop',
  default3: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=200&h=200&fit=crop',
};

function art(k: keyof typeof albumArts) { return albumArts[k]; }

export const malayalamSongs: Track[] = [
  { id: 4001, title: 'Vaarthai', artist: 'Sushin Shyam', albumArt: art('sushin'), duration: 248, year: '2022', isLiked: true },
  { id: 4002, title: 'Manassinakkare', artist: 'M.G. Sreekumar', albumArt: art('default1'), duration: 289, year: '2003', isLiked: true },
  { id: 4003, title: 'Oru Adaar Love', artist: 'Shaan Rahman', albumArt: art('default2'), duration: 218, year: '2019', isLiked: true },
  { id: 4004, title: 'Malare', artist: 'Rajesh Murugesan', albumArt: art('default3'), duration: 267, year: '2015', isLiked: true },
  { id: 4005, title: 'Jimikki Kammal', artist: 'Shaan Rahman', albumArt: art('default2'), duration: 198, year: '2017', isLiked: true },
  { id: 4006, title: 'Kannil Minnum', artist: 'Sushin Shyam, Sithara Krishnakumar', albumArt: art('sushin'), duration: 253, year: '2022', isLiked: false },
  { id: 4007, title: 'Poomaram', artist: 'Bilahari', albumArt: art('bilahari'), duration: 236, year: '2018', isLiked: false },
  { id: 4008, title: 'Nenjame', artist: 'Vishal Bhardwaj', albumArt: art('vishal'), duration: 274, year: '2021', isLiked: false },
  { id: 4009, title: 'Kaadhal Enbadhu', artist: 'M. Jayachandran', albumArt: art('default1'), duration: 243, year: '2012', isLiked: false },
  { id: 4010, title: 'Munbe Vaa', artist: 'A.R. Rahman, Karthik', albumArt: art('default3'), duration: 298, year: '2006', isLiked: true },
  { id: 4011, title: 'Theevandi', artist: 'Rex Vijayan', albumArt: art('default2'), duration: 218, year: '2018', isLiked: false },
  { id: 4012, title: 'Lailakame', artist: 'M.S. Baburaj', albumArt: art('default1'), duration: 312, year: '1969', isLiked: false },
  { id: 4013, title: 'Jeevan Mele', artist: 'Bilahari', albumArt: art('bilahari'), duration: 224, year: '2017', isLiked: false },
  { id: 4014, title: 'Enthan Uyire', artist: 'Sushin Shyam', albumArt: art('sushin'), duration: 261, year: '2023', isLiked: false },
  { id: 4015, title: 'Aadyamayi', artist: 'Gopi Sundar', albumArt: art('default2'), duration: 237, year: '2014', isLiked: true },
];
