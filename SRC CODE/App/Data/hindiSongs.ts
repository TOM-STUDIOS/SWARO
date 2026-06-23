import { Track } from '../types';

const albumArts = {
  arijit:   'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=200&h=200&fit=crop',
  pritam:   'https://images.unsplash.com/photo-1511379938547-c1f69419868d?w=200&h=200&fit=crop',
  vishal:   'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=200&h=200&fit=crop',
  amit:     'https://images.unsplash.com/photo-1501612780327-45045538702b?w=200&h=200&fit=crop',
  ar:       'https://images.unsplash.com/photo-1589154904762-c258f3497b6b?w=200&h=200&fit=crop',
  default1: 'https://images.unsplash.com/photo-1614680376573-df3480f0c6ff?w=200&h=200&fit=crop',
  default2: 'https://images.unsplash.com/photo-1559732277-7453b141e3a1?w=200&h=200&fit=crop',
};

function art(k: keyof typeof albumArts) { return albumArts[k]; }

export const hindiSongs: Track[] = [
  { id: 2001, title: 'Tum Hi Ho', artist: 'Arijit Singh', albumArt: art('arijit'), duration: 261, year: '2013', isLiked: true },
  { id: 2002, title: 'Channa Mereya', artist: 'Arijit Singh', albumArt: art('arijit'), duration: 271, year: '2016', isLiked: true },
  { id: 2003, title: 'Raabta', artist: 'Pritam, Arijit Singh', albumArt: art('pritam'), duration: 244, year: '2017', isLiked: true },
  { id: 2004, title: 'Kesariya', artist: 'Pritam, Arijit Singh', albumArt: art('pritam'), duration: 268, year: '2022', isLiked: true },
  { id: 2005, title: 'Dil Diyan Gallan', artist: 'Vishal–Shekhar, Atif Aslam', albumArt: art('vishal'), duration: 252, year: '2017', isLiked: true },
  { id: 2006, title: 'Mere Naam Tu', artist: 'A.R. Rahman', albumArt: art('ar'), duration: 289, year: '2018', isLiked: false },
  { id: 2007, title: 'Ik Vaari Aa', artist: 'Pritam, Arijit Singh', albumArt: art('pritam'), duration: 238, year: '2016', isLiked: false },
  { id: 2008, title: 'Janam Janam', artist: 'Pritam, Arijit Singh', albumArt: art('pritam'), duration: 254, year: '2015', isLiked: false },
  { id: 2009, title: 'Bulleya', artist: 'Vishal–Shekhar, Amit Mishra', albumArt: art('vishal'), duration: 263, year: '2016', isLiked: false },
  { id: 2010, title: 'Tumse Milke', artist: 'Pritam', albumArt: art('pritam'), duration: 231, year: '2004', isLiked: false },
  { id: 2011, title: 'Agar Tum Saath Ho', artist: 'A.R. Rahman, Alka Yagnik', albumArt: art('ar'), duration: 312, year: '2015', isLiked: true },
  { id: 2012, title: 'Pehla Nasha', artist: 'Jatin-Lalit, Udit Narayan', albumArt: art('default1'), duration: 298, year: '1994', isLiked: false },
  { id: 2013, title: 'Tere Bina', artist: 'A.R. Rahman', albumArt: art('ar'), duration: 267, year: '2007', isLiked: false },
  { id: 2014, title: 'Saans', artist: 'Pritam, Mohit Chauhan', albumArt: art('pritam'), duration: 245, year: '2012', isLiked: false },
  { id: 2015, title: 'Deva Deva', artist: 'Pritam, Arijit Singh', albumArt: art('pritam'), duration: 219, year: '2022', isLiked: true },
];
