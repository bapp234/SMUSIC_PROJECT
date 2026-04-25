// Mock seed data for the frontend (used by src/mock/api.js)

export const artists = [
  { id: 1, name: 'Aurora' },
  { id: 2, name: 'Orion' },
  { id: 3, name: 'Luna' },
];

export const songs = [
  { id: 1, title: 'Sunrise', artistId: 1, duration: 210, plays: 1200 },
  { id: 2, title: 'Starlight', artistId: 2, duration: 195, plays: 980 },
  { id: 3, title: 'Moonwalk', artistId: 3, duration: 240, plays: 1520 },
  { id: 4, title: 'Dawn', artistId: 1, duration: 180, plays: 450 },
  { id: 5, title: 'Eclipse', artistId: 2, duration: 205, plays: 630 },
  { id: 6, title: 'Nebula', artistId: 3, duration: 230, plays: 710 },
  { id: 7, title: 'Breeze', artistId: 1, duration: 200, plays: 300 },
  { id: 8, title: 'Comet', artistId: 2, duration: 220, plays: 410 },
  { id: 9, title: 'Orbit', artistId: 3, duration: 250, plays: 890 },
  { id: 10, title: 'Aurora Nights', artistId: 1, duration: 260, plays: 1500 },
  { id: 11, title: 'Celestial', artistId: 2, duration: 175, plays: 210 },
  { id: 12, title: 'Serene', artistId: 3, duration: 190, plays: 330 },
];

export const playlists = [
  { id: 'p1', title: 'Chill Vibes', cover: '/src/assets/poster/poster1.jpg', creator: 'Curator1', tracks: [1, 4, 7, 10] },
  { id: 'p2', title: 'Late Night', cover: '/src/assets/poster/poster2.jpg', creator: 'User42', tracks: [3, 6, 9, 12] },
  { id: 'p3', title: 'Top Hits', cover: '/src/assets/poster/poster3.jpg', creator: 'Staff', tracks: [10, 3, 1, 5] },
];

export const users = [
  { id: 1, name: 'Alice', email: 'alice@example.com', avatar: '/src/assets/poster/poster1.jpg', handle: 'alice' },
  { id: 2, name: 'Bob', email: 'bob@example.com', avatar: '/src/assets/poster/poster2.png', handle: 'bob' },
  { id: 3, name: 'Charlie', email: 'charlie@example.com', avatar: '/src/assets/poster/poster3.png', handle: 'charlie' },
  { id: 4, name: 'Duyen', email: 'duyen@example.com', avatar: '/src/assets/poster/poster4.png', handle: 'duyen' },
];

export const libraries = {
  1: { favorites: [1, 3, 10], playlists: ['p1'], uploads: [11] },
  2: { favorites: [2, 5], playlists: ['p2'], uploads: [] },
};

export const posts = [
  {
    id: 'post1',
    title: 'Best chill playlists?',
    authorId: 1,
    excerpt: 'Looking for chilled tracks for studying and late-night coding sessions. Any recommendations? I love ambient and lo-fi, but open to suggestions from any genre that helps focus.',
    likes: 124,
    comments: 42,
    createdAt: '2026-04-08T10:30:00Z',
    cover: '/src/assets/poster/poster1.jpg',
    category: 'MusicReview',
    tags: ['#MusicReview', '#Chill']
  },
  {
    id: 'post2',
    title: 'High-quality audio tips',
    authorId: 2,
    excerpt: 'How do you get lossless audio locally? Is it worth the bandwidth? Share your storage and streaming workflows please.',
    likes: 58,
    comments: 18,
    createdAt: '2026-04-09T12:10:00Z',
    cover: '/src/assets/poster/poster2.png',
    category: 'GearTalk',
    tags: ['#GearTalk', '#Audio']
  },
  {
    id: 'post3',
    title: 'New remix dropped — thoughts?',
    authorId: 3,
    excerpt: 'I just heard the new remix by Orion — the production is wild. What do you think about the drop and the mix?',
    likes: 89,
    comments: 27,
    createdAt: '2026-04-10T08:00:00Z',
    cover: '/src/assets/poster/poster3.png',
    category: 'NewRelease',
    tags: ['#NewRelease', '#Remix']
  },
  {
    id: 'post4',
    title: 'Collab opportunities — looking for a vocalist',
    authorId: 4,
    excerpt: 'I have a synth-heavy track and I am looking for a vocalist to collaborate. Budget negotiable; please DM with samples.',
    likes: 33,
    comments: 6,
    createdAt: '2026-04-07T16:20:00Z',
    cover: '/src/assets/poster/poster4.png',
    category: 'Collab',
    tags: ['#Collab', '#Opportunity']
  },
  {
    id: 'post5',
    title: 'Favorite analog synths?',
    authorId: 1,
    excerpt: 'Which analog synths give the warmest pads? Looking for recommendations under $1000.',
    likes: 21,
    comments: 9,
    createdAt: '2026-04-05T09:15:00Z',
    cover: '/src/assets/poster/poster5.png',
    category: 'GearTalk',
    tags: ['#GearTalk', '#Synth']
  },
  {
    id: 'post6',
    title: 'Show off your studio setups',
    authorId: 2,
    excerpt: 'Post a pic of your studio and tell us one trick you use to get better mixes.',
    likes: 72,
    comments: 14,
    createdAt: '2026-04-03T11:00:00Z',
    cover: '/src/assets/poster/poster6.png',
    category: 'Community',
    tags: ['#Studio', '#MixTips']
  },
];

export const comments = [
  { id: 'cm1', songId: 1, userId: 2, text: 'This track is amazing for mornings!', createdAt: '2026-04-05' },
  { id: 'cm2', songId: 1, userId: 1, text: 'Love the production on this.', createdAt: '2026-04-06' },
  { id: 'cm3', songId: 3, userId: 2, text: 'Moonwalk is fire 🔥', createdAt: '2026-04-03' },
];
