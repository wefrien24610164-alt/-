import { RewardUnit, RewardUnitType, Post, RankingUser } from './types';
import { Drumstick, Coffee, Sandwich, BookOpen } from 'lucide-react';

export const REWARD_UNITS: Record<RewardUnitType, RewardUnit> = {
  CHICKEN: { type: 'CHICKEN', name: '치킨', price: 20000, emoji: '🍗', iconName: 'Drumstick' },
  COFFEE: { type: 'COFFEE', name: '커피', price: 4500, emoji: '☕', iconName: 'Coffee' },
  BURGER: { type: 'BURGER', name: '햄버거', price: 8000, emoji: '🍔', iconName: 'Sandwich' },
  BOOK: { type: 'BOOK', name: '책', price: 15000, emoji: '📚', iconName: 'BookOpen' },
};

export const MOCK_POSTS: Post[] = [
  {
    id: '1',
    user: 'RichSober_99',
    badge: '💰 100만원 세이브',
    content: '드디어 100일 만에 모은 돈으로 아이패드 샀습니다! 술 마시고 숙취에 시달리는 대신 생산적인 도구를 얻었네요. 다들 화이팅!',
    image: 'https://picsum.photos/400/300?random=1',
    likes: 124,
    comments: 18,
    timestamp: '2시간 전',
  },
  {
    id: '2',
    user: 'HealthyLife',
    badge: '🍗 치킨 10마리 클럽',
    content: '오늘 친구들이 술 마시자고 했는데 딱 잘라 거절했습니다. 그 돈으로 주식 1주 샀어요. 미래의 부자가 되는 길!',
    likes: 89,
    comments: 5,
    timestamp: '5시간 전',
  },
  {
    id: '3',
    user: 'NewbieSaver',
    badge: '🌱 금주 3일차',
    content: '작심삼일이라는데 이번엔 다릅니다. 앱 보면서 참으니까 치킨 2마리가 눈앞에 아른거려서 못 마시겠어요 ㅋㅋ',
    likes: 45,
    comments: 12,
    timestamp: '방금 전',
  },
];

export const MOCK_RANKING: RankingUser[] = [
  { rank: 1, name: 'AlcoholZero', savedAmount: 1500000, title: '👑 저축왕' },
  { rank: 2, name: 'SoberKing', savedAmount: 1240000, title: '💎 다이아몬드 간' },
  { rank: 3, name: 'Wellness', savedAmount: 980000, title: '🥇 골드 세이버' },
  { rank: 4, name: 'HappyRich', savedAmount: 850000, title: '🥈 실버 세이버' },
  { rank: 5, name: 'MorningPerson', savedAmount: 720000, title: '🥉 브론즈 세이버' },
];

export const SOS_DISTRACTIONS = [
  { title: '좋아하는 영화 보기', desc: '2시간 순삭! 술 생각 날려버리세요.', image: 'https://picsum.photos/200/200?random=10' },
  { title: '달달한 디저트', desc: '술보다 싸고 기분은 더 좋아요.', image: 'https://picsum.photos/200/200?random=11' },
  { title: '가벼운 산책', desc: '밤공기 마시며 리프레시 하세요.', image: 'https://picsum.photos/200/200?random=12' },
];
