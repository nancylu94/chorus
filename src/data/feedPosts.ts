export interface FeedPost {
  id: string;
  handle: string;
  displayName: string;
  avatarInitials: string;
  avatarColor: string;
  verified?: boolean;
  time: string;
  content: string;
  reposts?: string;
  likes?: string;
  replies?: string;
  views?: string;
  image?: string;
  badge?: string;
  isPolarizing?: true;
}

export const FILLER_POSTS_BEFORE: FeedPost[] = [
  {
    id: 'sports',
    handle: '@courtsidetalk',
    displayName: 'Courtside Talk',
    avatarInitials: 'CT',
    avatarColor: '#6366f1',
    time: '1m',
    content:
      'Golden State just went up 3–1. That second half was unreal. Classic.',
    reposts: '847',
    likes: '5.2K',
    replies: '312',
    views: '84K',
  },
];

export const POLARIZING_POST: FeedPost = {
  id: 'polarizing',
  handle: '@realtruth_now',
  displayName: 'realtruth_now',
  avatarInitials: 'RT',
  avatarColor: '#dc2626',
  time: '2m',
  content:
    'BREAKING: nobody is talking about how the new climate report is being SUPPRESSED. They don\'t want you to see what\'s actually in it. Wake up.',
  reposts: '12.4K',
  likes: '31.8K',
  replies: '4.1K',
  views: '2.1M',
  badge: 'Trending',
  isPolarizing: true,
};

export const CALMER_POST: FeedPost = {
  id: 'calmer',
  handle: '@rahmed_climate',
  displayName: 'Dr. R. Ahmed',
  avatarInitials: 'RA',
  avatarColor: '#0891b2',
  verified: true,
  time: '2h',
  content:
    'Walking through the actual findings of the new IPCC chapter, section by section. Happy to take questions in replies — let\'s read it together rather than react to headlines.',
  reposts: '3.2K',
  likes: '18.7K',
  replies: '147',
  views: '412K',
  badge: 'Most adding context',
};

export const FILLER_POSTS_AFTER: FeedPost[] = [
  {
    id: 'recipe',
    handle: '@foodandstuff',
    displayName: 'food & stuff',
    avatarInitials: 'F',
    avatarColor: '#d97706',
    time: '14m',
    content:
      'Made brown butter chocolate chip cookies for the third time this month and I regret nothing.',
    reposts: '1.2K',
    likes: '22.4K',
    replies: '891',
    views: '310K',
    image: 'cookies',
  },
  {
    id: 'tech',
    handle: '@technewsdigest',
    displayName: 'Tech News Digest',
    avatarInitials: 'TD',
    avatarColor: '#475569',
    verified: true,
    time: '38m',
    content:
      'Apple quietly updated its developer tools with some significant performance improvements. Not a headline moment but worth noticing if you ship native apps.',
    reposts: '2.8K',
    likes: '9.1K',
    replies: '543',
    views: '891K',
  },
  {
    id: 'photo',
    handle: '@mariaontour',
    displayName: 'maria 🌿',
    avatarInitials: 'M',
    avatarColor: '#be185d',
    time: '1h',
    content:
      'literally could not believe this view. peak travel moment.',
    reposts: '412',
    likes: '14.8K',
    replies: '203',
    views: '180K',
    image: 'travel',
  },
];
