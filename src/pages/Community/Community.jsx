import React, { useState, useEffect, useRef, useCallback } from 'react';
import { translateText, chatCompletion } from '../../utils/aiProxy';
import { 
  Home, 
  BarChart3, 
  MapPin, 
  Heart, 
  Share2, 
  Repeat, 
  CheckCircle2, 
  Send, 
  Globe, 
  User, 
  Lock, 
  Sparkles,
  Award,
  TrendingUp,
  CalendarCheck,
  MessageSquare,
  MessageCircle,
  Camera,
  Tag,
  ArrowRight,
  Trash2,
  Pencil,
  XCircle,
  Loader2,
  Search,
  Briefcase,
  Calendar,
  UserPlus,
  PlusCircle,
  Languages,
  Bookmark,
  ToggleLeft,
  ToggleRight
} from 'lucide-react';
import { db, auth } from '../../firebase';
import { 
  collection, 
  addDoc, 
  query, 
  orderBy, 
  onSnapshot, 
  serverTimestamp, 
  updateDoc, 
  doc, 
  increment,
  getDocs,
  where,
  limit,
  Timestamp,
  deleteDoc,
  setDoc
} from 'firebase/firestore';
import { onAuthStateChanged, GoogleAuthProvider, signInWithPopup } from 'firebase/auth';
import { addPointWithLimit, adjustUserPointsByAdmin, checkAndProcessAttendance, updateUserReceivedLikes } from '../../utils/points';
import UserListModal from '../../components/UserListModal';
import UserProfileModal from '../../components/UserProfileModal';
import GupanjangModal from '../../components/GupanjangModal';
import AuthModal from '../../components/AuthModal';
import { useTranslation } from 'react-i18next';

const ADMIN_EMAIL = 'anstlr6665@gmail.com';

// KST 기준 오늘 날짜 문자열 (YYYY-MM-DD)
function getKstTodayString() {
  const d = new Date();
  const utc = d.getTime() + (d.getTimezoneOffset() * 60000);
  const kst = new Date(utc + (3600000 * 9));
  const yyyy = kst.getFullYear();
  const mm = String(kst.getMonth() + 1).padStart(2, '0');
  const dd = String(kst.getDate()).padStart(2, '0');
  return `${yyyy}-${mm}-${dd}`;
}

// AI 호출은 Cloudflare Worker 프록시를 경유한다 (API 키는 서버 secret에 보관)

// UN 6 official languages map (+ Korean)
const SUPPORTED_LANGUAGES = [
  { code: 'device' },
  { code: 'ko' },
  { code: 'en' },
  { code: 'zh' },
  { code: 'es' },
  { code: 'fr' },
  { code: 'ar' },
  { code: 'ru' }
];

const getAvatarMarkup = (displayName, photoURL, t) => {
  if (displayName === '해외지역 청년지도자') {
    return <div className="w-10 h-10 rounded-full bg-[#2196f3] text-white flex items-center justify-center font-extrabold text-xs shadow-sm shrink-0">{t('community.names.avatarOverseas')}</div>;
  }
  if (displayName === '구미지역 청년지도자') {
    return <div className="w-10 h-10 rounded-full bg-[#ff9800] text-white flex items-center justify-center font-extrabold text-xs shadow-sm shrink-0">{t('community.names.avatarGumi')}</div>;
  }
  if (displayName === '희망지역 부녀회원') {
    return <div className="w-10 h-10 rounded-full bg-[#4caf50] text-white flex items-center justify-center font-extrabold text-xs shadow-sm shrink-0">{t('community.names.avatarHope')}</div>;
  }
  if (photoURL) {
    return <img src={photoURL} alt="Avatar" className="w-10 h-10 rounded-full object-cover border border-slate-100 p-0.5 shadow-sm shrink-0" />;
  }
  const initial = displayName ? displayName.substring(0, 2) : t('community.names.avatarResident');
  return <div className="w-10 h-10 rounded-full bg-[#00843D]/10 text-[#00843D] flex items-center justify-center font-extrabold text-xs border-2 border-[#00843D]/20 shadow-sm shrink-0">{initial}</div>;
};


const sdgGoals = [
  { num: 1, emoji: '🚫', nameKo: '빈곤퇴치', nameEn: 'No Poverty', color: '#E5243B' },
  { num: 2, emoji: '🌾', nameKo: '기아종식', nameEn: 'Zero Hunger', color: '#DDA63A' },
  { num: 3, emoji: '💊', nameKo: '건강과 웰빙', nameEn: 'Good Health & Well-being', color: '#4C9F38' },
  { num: 4, emoji: '📚', nameKo: '양질의 교육', nameEn: 'Quality Education', color: '#C5192D' },
  { num: 5, emoji: '⚧️', nameKo: '양성평등', nameEn: 'Gender Equality', color: '#FF3A21' },
  { num: 6, emoji: '💧', nameKo: '깨끗한 물과 위생', nameEn: 'Clean Water & Sanitation', color: '#26BDE2' },
  { num: 7, emoji: '⚡', nameKo: '저렴하고 깨끗한 에너지', nameEn: 'Affordable & Clean Energy', color: '#FCC30B' },
  { num: 8, emoji: '📈', nameKo: '양질의 일자리와 경제성장', nameEn: 'Decent Work & Growth', color: '#A21942' },
  { num: 9, emoji: '🏗️', nameKo: '산업, 혁신 및 인프라', nameEn: 'Industry, Innovation & Infra', color: '#FD6925' },
  { num: 10, emoji: '⚖️', nameKo: '불평등 완화', nameEn: 'Reduced Inequalities', color: '#DD1367' },
  { num: 11, emoji: '🏙️', nameKo: '지속 가능한 도시와 공동체', nameEn: 'Sustainable Cities', color: '#FD9D24' },
  { num: 12, emoji: '♻️', nameKo: '지속 가능한 소비와 생산', nameEn: 'Responsible Consumption', color: '#C9992D' },
  { num: 13, emoji: '🌍', nameKo: '기후행동', nameEn: 'Climate Action', color: '#3F7E44' },
  { num: 14, emoji: '🐟', nameKo: '해양생태계 보전', nameEn: 'Life Below Water', color: '#0A97D9' },
  { num: 15, emoji: '🌳', nameKo: '육상생태계 보전', nameEn: 'Life on Land', color: '#56C02B' },
  { num: 16, emoji: '🕊️', nameKo: '평화, 정의 및 제도 구축', nameEn: 'Peace, Justice & Institutions', color: '#00689D' },
  { num: 17, emoji: '🤝', nameKo: '목표 달성을 위한 파트너십', nameEn: 'Partnerships for the Goals', color: '#19486A' }
];

// 관리자 방문 시 Firestore destinations에 없는 기본 여행지만 자동 시딩된다
const defaultDestinations = [
  {
    id: 1,
    title: '청도 새마을운동 발상지 기념공원',
    region: '경북 청도',
    tag: '발상지 기념관',
    desc: '1969년 박정희 대통령이 수해 복구 현장을 보며 새마을운동의 영감을 얻은 태동지 신도마을. 조국 근대화의 발상지로서의 유산과 테마공원이 마련되어 있습니다.',
    likes: 0,
    image: 'https://cheongdo.grandculture.net/Image?localCode=cheongdo&imageNum=GC055P02422&size=w600',
    officialUrl: 'https://xn--hz2bq6b65fza514fdzd.kr/main.html'
  },
  {
    id: 2,
    title: '구미 새마을운동 테마공원',
    region: '경북 구미',
    tag: '새마을전시관',
    desc: '과거, 현재, 미래를 한눈에 볼 수 있는 대규모 복합 문화공간. 글로벌관을 통한 해외 전파 성공 사례가 상세히 전시되어 있어 학술 연구 가치도 지닙니다.',
    likes: 0,
    image: 'https://gumi.grandculture.net/Image?localCode=gumi&imageNum=GC082P01799&size=w600',
    officialUrl: 'https://www.gb.go.kr/Main/saemaul/index.html'
  },
  {
    id: 3,
    title: '포항 새마을운동 발상지 기념관',
    region: '경북 포항',
    tag: '기념전시관',
    desc: '문충리 새마을운동 기록물과 전시 사용되던 농기구들이 전시되어 있으며, 사방 기념공원과 인접해 풍성한 볼거리를 제공합니다.',
    likes: 0,
    image: 'https://pohang.grandculture.net/Image?localCode=pohang&imageNum=GC057P02553&size=w600',
    officialUrl: 'https://www.pohang.go.kr/saemaul/main.do'
  },
  {
    id: 4,
    title: '박정희대통령 생가·민족중흥관',
    region: '경북 구미',
    tag: '생가·기념관',
    desc: '경북 구미시 박정희로 107. 박정희 대통령이 태어나 자란 집으로, 옆 민족중흥관에 전시실과 돔영상관이 마련되어 있습니다.',
    likes: 0,
    image: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/d/db/%EB%B0%95%EC%A0%95%ED%9D%AC%EB%8C%80%ED%86%B5%EB%A0%B9%EC%83%9D%EA%B0%80.jpg/330px-%EB%B0%95%EC%A0%95%ED%9D%AC%EB%8C%80%ED%86%B5%EB%A0%B9%EC%83%9D%EA%B0%80.jpg',
    officialUrl: 'https://www.gumi.go.kr/tour/tourist/view.do?idx=376&mid=0101000000'
  },
  {
    id: 5,
    title: '박정희대통령역사자료관',
    region: '경북 구미',
    tag: '역사자료관',
    desc: '경북 구미시 박정희로 123. 유품과 근현대 자료를 모은 박물관으로, 생가·새마을운동 테마공원과 박정희로를 따라 나란히 이어집니다.',
    likes: 0,
    image: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/b/ba/Park-Chunghee_Statue.jpg/250px-Park-Chunghee_Statue.jpg',
    officialUrl: 'https://www.gumi.go.kr/presidentpark/index.do'
  },
  {
    id: 6,
    title: '새마을역사관',
    region: '경기 성남',
    tag: '역사관·사전 예약 필요',
    desc: '경기 성남시 분당구 새마을로 257. 새마을운동의 탄생·성장 과정과 유네스코 세계기록유산 기록물을 보존·전시하는 역사관입니다. 관람은 사전 예약이 필요합니다.',
    likes: 0,
    image: '',
    officialUrl: 'https://ggtour.or.kr/travel-info/tourism-info/7265fccd-746a-11ee-b910-0242ac120002'
  }
];

const Community = ({ onSelectUser }) => {
  const { t, i18n } = useTranslation();
  const isEn = (i18n.language || 'ko').startsWith('en');
  const locale = isEn ? 'en-US' : 'ko-KR';
  // Firestore 저장값(카테고리·상태·칭호·기본 이름)은 그대로 두고 표시만 번역한다
  const categoryLabel = (cat) => ({ '일반': t('community.category.general'), '관광': t('community.category.tourism') }[cat] || cat);
  const talkCategoryLabel = (cat) => ({ '기술혁신': t('community.talkCategory.tech'), '환경보호': t('community.talkCategory.env'), '세대통합': t('community.talkCategory.gen'), '교육복지': t('community.talkCategory.edu'), '기타': t('community.talkCategory.other') }[cat] || cat);
  const statusLabel = (status) => (status === '진행중' ? t('community.talk.statusOngoing') : status);
  const nameLabel = (name) => ({ '익명 주민': t('community.names.anonymousResident'), '익명의 주민': t('community.names.anonymousResidents'), '익명': t('community.names.anonymous'), '마을 주민': t('community.names.villageResident'), '새마을 주민': t('community.names.saemaulResident'), '해외지역 청년지도자': t('community.names.overseasLeader'), '구미지역 청년지도자': t('community.names.gumiLeader'), '희망지역 부녀회원': t('community.names.hopeWomens') }[name] || name);
  const titleLabel = (title) => ({ '새마을 새싹': t('community.titles.sprout'), '아침을 깨우는 자': t('community.titles.dawnOpener'), '백만 송이 새벽별': t('community.titles.dawnStar'), '마을 대변인': t('community.titles.spokesperson'), '따뜻한 이웃': t('community.titles.warmNeighbor'), '마을의 자랑': t('community.titles.villagePride'), '기록 복원가': t('community.titles.recordRestorer'), '역사 편찬위원': t('community.titles.historyEditor'), '새마을의 눈': t('community.titles.saemaulEye'), '[기초] 새마을지도자': t('community.titles.badgeBasic'), '[자조] 새마을지도자': t('community.titles.badgeSelfHelp'), '[자립] 새마을지도자': t('community.titles.badgeSelfReliance'), '[자영] 새마을지도자': t('community.titles.badgeSelfManagement'), '[복지] 새마을지도자': t('community.titles.badgeWelfare') }[title] || title);
  const titlesLabel = (titles) => titles.map(titleLabel).join(', ');
  const sdgName = (goal) => (isEn ? goal.nameEn : goal.nameKo);
  const sdgDesc = (goal) => t(`community.sdg.${goal.num}.desc`);
  const sdgTargets = (goal) => t(`community.sdg.${goal.num}.targets`, { returnObjects: true });
  // 기본 여행지(시딩 데이터)는 제목으로 매칭해 표시만 번역, 관리자가 등록한 여행지는 원문 유지
  const destField = (dest, field) => {
    const idx = defaultDestinations.findIndex(d => d.title === dest.title);
    return idx >= 0 ? t(`community.destinations.d${idx + 1}.${field}`) : dest[field];
  };
  const [user, setUser] = useState(null);
  const [activeTab, setActiveTab] = useState('feed');
  const [posts, setPosts] = useState([]);
  const [attendances, setAttendances] = useState([]);
  const [hasCheckedIn, setHasCheckedIn] = useState(false);
  const [attendanceResult, setAttendanceResult] = useState(null);
  const [showAttendanceModal, setShowAttendanceModal] = useState(false);

  // Modals for Registry, Profile and Gupanjang
  const [selectedUserUid, setSelectedUserUid] = useState(null);
  const [isUserListOpen, setIsUserListOpen] = useState(false);
  const [isGupanjangOpen, setIsGupanjangOpen] = useState(false);
  const [isAuthOpen, setIsAuthOpen] = useState(false);
  const [currentUserData, setCurrentUserData] = useState(null);

  // My Page States
  const [myPosts, setMyPosts] = useState([]);
  const [myAttendances, setMyAttendances] = useState([]);

  // SDGs & Bookmark & Search States
  const [selectedSDGGoal, setSelectedSDGGoal] = useState(null);
  const [feedFilter, setFeedFilter] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeDestination, setActiveDestination] = useState(null);
  const [bookmarkedDestinations, setBookmarkedDestinations] = useState(() => {
    const saved = localStorage.getItem('saemaul_bookmarks');
    return saved ? new Set(JSON.parse(saved)) : new Set();
  });

  // 로그인 사용자는 계정(users 문서)에 저장된 북마크를 불러온다 (기기 간 동기화)
  useEffect(() => {
    if (user && currentUserData && Array.isArray(currentUserData.bookmarkedDestinations)) {
      setBookmarkedDestinations(new Set(currentUserData.bookmarkedDestinations));
    }
  }, [user, currentUserData]);

  const toggleBookmark = async (destId) => {
    const next = new Set(bookmarkedDestinations);
    if (next.has(destId)) {
      next.delete(destId);
    } else {
      next.add(destId);
    }
    setBookmarkedDestinations(next);
    localStorage.setItem('saemaul_bookmarks', JSON.stringify([...next]));
    if (user) {
      try {
        await setDoc(doc(db, 'users', user.uid), { bookmarkedDestinations: [...next] }, { merge: true });
      } catch (e) {
        console.error('북마크 계정 저장 실패:', e);
      }
    }
  };

  // 여행지 (Firestore destinations 실시간 구독)
  const [destinations, setDestinations] = useState([]);
  const [destinationsLoaded, setDestinationsLoaded] = useState(false);
  const [userLikedDestinations, setUserLikedDestinations] = useState(new Set());
  const [showDestinationForm, setShowDestinationForm] = useState(false);
  const [editingDestinationId, setEditingDestinationId] = useState(null);
  const [destinationForm, setDestinationForm] = useState({ title: '', region: '', tag: '', desc: '', image: '', officialUrl: '' });
  const [isSavingDestination, setIsSavingDestination] = useState(false);
  const seedingDestinationsRef = useRef(false);

  useEffect(() => {
    const unsubscribe = onSnapshot(collection(db, 'destinations'), async (snapshot) => {
      const list = snapshot.docs.map(d => ({ id: d.id, ...d.data() }));
      list.sort((a, b) => (a.sortOrder ?? 999) - (b.sortOrder ?? 999));
      setDestinations(list);
      setDestinationsLoaded(true);

      // 기본 여행지 중 아직 등록되지 않은 것만 관리자 방문 시 자동 시딩한다
      const currentUser = auth.currentUser;
      const missingDefaults = defaultDestinations.filter(d => !list.some(item => item.title === d.title));
      if (missingDefaults.length > 0 && !snapshot.metadata.fromCache && !seedingDestinationsRef.current &&
          currentUser && currentUser.email === ADMIN_EMAIL) {
        seedingDestinationsRef.current = true;
        try {
          for (const dest of missingDefaults) {
            const { id, ...data } = dest;
            await addDoc(collection(db, 'destinations'), { ...data, sortOrder: id, createdAt: serverTimestamp() });
          }
        } catch (err) {
          console.error('여행지 자동 시딩 오류:', err);
          seedingDestinationsRef.current = false;
        }
      }
    }, (error) => {
      console.error('여행지 구독 오류:', error);
      setDestinationsLoaded(true);
    });
    return unsubscribe;
  }, [user]);

  // 내 여행지 좋아요 상태 추적
  useEffect(() => {
    if (!user) { setUserLikedDestinations(new Set()); return; }
    const q = query(collection(db, 'destination_likes'), where('uid', '==', user.uid));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      setUserLikedDestinations(new Set(snapshot.docs.map(d => d.data().destinationId)));
    }, (error) => console.error('여행지 좋아요 조회 오류:', error));
    return unsubscribe;
  }, [user]);

  const handleLikeDestination = async (dest) => {
    if (dest.isFallback) {
      alert(t('community.alerts.destNotReady'));
      return;
    }
    if (!user) {
      alert(t('community.alerts.likeLogin'));
      setIsAuthOpen(true);
      return;
    }
    try {
      const destRef = doc(db, 'destinations', dest.id);
      const likeQuery = query(collection(db, 'destination_likes'), where('destinationId', '==', dest.id), where('uid', '==', user.uid));
      const likeSnap = await getDocs(likeQuery);
      if (!likeSnap.empty) {
        await deleteDoc(doc(db, 'destination_likes', likeSnap.docs[0].id));
        await updateDoc(destRef, { likes: increment(-1) });
      } else {
        await addDoc(collection(db, 'destination_likes'), { destinationId: dest.id, uid: user.uid, timestamp: serverTimestamp() });
        await updateDoc(destRef, { likes: increment(1) });
      }
    } catch (e) {
      console.error('여행지 좋아요 오류:', e);
      alert(t('community.alerts.likeError'));
    }
  };

  const resetDestinationForm = () => {
    setDestinationForm({ title: '', region: '', tag: '', desc: '', image: '', officialUrl: '' });
    setEditingDestinationId(null);
    setShowDestinationForm(false);
  };

  const handleSaveDestination = async (e) => {
    e.preventDefault();
    if (!destinationForm.title.trim()) { alert(t('community.alerts.destNameRequired')); return; }
    setIsSavingDestination(true);
    try {
      const data = {
        title: destinationForm.title.trim(),
        region: destinationForm.region.trim(),
        tag: destinationForm.tag.trim(),
        desc: destinationForm.desc.trim(),
        image: destinationForm.image.trim(),
        officialUrl: destinationForm.officialUrl.trim(),
      };
      if (editingDestinationId) {
        await updateDoc(doc(db, 'destinations', editingDestinationId), data);
      } else {
        await addDoc(collection(db, 'destinations'), { ...data, likes: 0, sortOrder: destinations.length + 1, createdAt: serverTimestamp() });
      }
      resetDestinationForm();
    } catch (err) {
      console.error('여행지 저장 오류:', err);
      alert(t('community.alerts.destSaveError'));
    } finally {
      setIsSavingDestination(false);
    }
  };

  const handleEditDestination = (dest) => {
    setDestinationForm({
      title: dest.title || '', region: dest.region || '', tag: dest.tag || '',
      desc: dest.desc || '', image: dest.image || '', officialUrl: dest.officialUrl || ''
    });
    setEditingDestinationId(dest.id);
    setShowDestinationForm(true);
  };

  const handleDeleteDestination = async (dest) => {
    if (!window.confirm(t('community.alerts.destDeleteConfirm', { title: destField(dest, 'title') }))) return;
    try {
      await deleteDoc(doc(db, 'destinations', dest.id));
    } catch (err) {
      console.error('여행지 삭제 오류:', err);
      alert(t('community.alerts.destDeleteError'));
    }
  };

  // 컬렉션이 비어 있는 동안(관리자 시딩 전)에는 기본 목록을 보여준다
  const displayDestinations = [
    ...destinations,
    ...defaultDestinations
      .filter(d => !destinations.some(item => item.title === d.title))
      .map(d => ({ ...d, id: `default-${d.id}`, isFallback: true, sortOrder: d.id }))
  ].sort((a, b) => (a.sortOrder ?? 999) - (b.sortOrder ?? 999));

  const filteredDestinations = displayDestinations.filter(dest => {
    if (!searchQuery) return true;
    const query = searchQuery.toLowerCase();
    return (
      dest.title.toLowerCase().includes(query) ||
      (dest.region || '').toLowerCase().includes(query) ||
      (dest.desc || '').toLowerCase().includes(query) ||
      (dest.tag && dest.tag.toLowerCase().includes(query)) ||
      destField(dest, 'title').toLowerCase().includes(query) ||
      destField(dest, 'region').toLowerCase().includes(query) ||
      destField(dest, 'desc').toLowerCase().includes(query) ||
      destField(dest, 'tag').toLowerCase().includes(query)
    );
  });

  // Admin Actions States
  const [adminManualName, setAdminManualName] = useState('');
  const [isAdminAdding, setIsAdminAdding] = useState(false);

  // Post Writing
  const [postText, setPostText] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('일반');
  const [locationInput, setLocationInput] = useState('');
  const [isWriting, setIsWriting] = useState(false);
  const [isSubmittingPost, setIsSubmittingPost] = useState(false);
  const submittingPostRef = useRef(false);

  // Post Editing (inline)
  const [editingPostId, setEditingPostId] = useState(null);
  const [editText, setEditText] = useState('');
  const [isSavingEdit, setIsSavingEdit] = useState(false);
  
  // Image Compression
  const [attachedImage, setAttachedImage] = useState(null);
  const [isCompressing, setIsCompressing] = useState(false);
  const fileInputRef = useRef(null);
  
  // AI 번역 상태
  const [translatedTexts, setTranslatedTexts] = useState({}); // { [postId]: "translated content" }
  const [isTranslatingMap, setIsTranslatingMap] = useState({}); // { [postId]: boolean }
  const [postTargetLang, setPostTargetLang] = useState({}); // { [postId]: "lang_code" }
  const [lastTranslateTime, setLastTranslateTime] = useState(0);
  const [userLikedPosts, setUserLikedPosts] = useState(new Set()); // 유저가 좋아요 누른 포스트 ID 셋

  // Clipboard
  const [copiedId, setCopiedId] = useState(null);

  const [isSubmittingComment, setIsSubmittingComment] = useState(false);

  // Talk States
  const [discussions, setDiscussions] = useState([]);
  const [showTalkModal, setShowTalkModal] = useState(false);
  const [newTalkTitle, setNewTalkTitle] = useState('');
  const [newTalkCategory, setNewTalkCategory] = useState('기술혁신');
  const [isSubmittingTalk, setIsSubmittingTalk] = useState(false);
  const [myDiscussionVotes, setMyDiscussionVotes] = useState({}); // { [discussionId]: 'agree' | 'disagree' }

  // LiveChat States
  const [liveChatMessages, setLiveChatMessages] = useState([]);
  const [liveChatInput, setLiveChatInput] = useState('');
  const [isSendingChat, setIsSendingChat] = useState(false);
  const chatBottomRef = useRef(null);

  // Chat Archive States
  const [chatArchives, setChatArchives] = useState([]);
  const [expandedArchives, setExpandedArchives] = useState({});
  const [isArchiving, setIsArchiving] = useState(false);

  // Missing States for Comments and UI
  const [commentsMap, setCommentsMap] = useState({});
  const [commentTexts, setCommentTexts] = useState({});
  const [expandedComments, setExpandedComments] = useState({});
  const [nickname, setNickname] = useState('');

  useEffect(() => {
    if (currentUserData) {
      setNickname(currentUserData.displayName || currentUserData.email || '익명의 주민');
    } else if (user) {
      setNickname(user.displayName || user.email || '익명의 주민');
    } else {
      setNickname('');
    }
  }, [currentUserData, user]);


  const defaultTrends = [
    t('community.trends.t1'),
    t('community.trends.t2'),
    t('community.trends.t3'),
    t('community.trends.t4'),
    t('community.trends.t5')
  ];

  const boardCategories = sdgGoals.slice(0, 6).map(g => `${g.emoji} ${sdgName(g)} (SDG ${g.num})`);

  // LiveChat Firestore subscription (today only)
  useEffect(() => {
    if (activeTab !== 'talk') return;
    const q = query(
      collection(db, 'livechat'),
      orderBy('createdAt', 'asc'),
      limit(200)
    );
    const unsub = onSnapshot(q, (snap) => {
      const msgs = snap.docs.map(d => ({ id: d.id, ...d.data() }));
      setLiveChatMessages(msgs);
      setTimeout(() => chatBottomRef.current?.scrollIntoView({ behavior: 'smooth' }), 50);
    });
    return () => unsub();
  }, [activeTab]);

  // LiveChat Archives subscription
  useEffect(() => {
    if (activeTab !== 'talk') return;
    const q = query(collection(db, 'livechat_archives'), orderBy('date', 'desc'));
    const unsub = onSnapshot(q, (snap) => {
      setChatArchives(snap.docs.map(d => ({ id: d.id, ...d.data() })));
    });
    return () => unsub();
  }, [activeTab]);

  // Auto-archive old messages when talk tab opens
  useEffect(() => {
    if (activeTab !== 'talk' || isArchiving) return;
    const archiveOld = async () => {
      const todayStr = new Date().toISOString().split('T')[0];
      const q = query(collection(db, 'livechat'), orderBy('createdAt', 'asc'));
      const snap = await getDocs(q);
      const oldDocs = snap.docs.filter(d => {
        const ts = d.data().createdAt;
        if (!ts?.toDate) return false;
        return ts.toDate().toISOString().split('T')[0] < todayStr;
      });
      if (oldDocs.length === 0) return;
      setIsArchiving(true);
      // Group by date
      const byDate = {};
      oldDocs.forEach(d => {
        const dateStr = d.data().createdAt.toDate().toISOString().split('T')[0];
        if (!byDate[dateStr]) byDate[dateStr] = [];
        byDate[dateStr].push({ id: d.id, ...d.data() });
      });
      for (const [dateStr, msgs] of Object.entries(byDate)) {
        // Check if archive already exists
        const archiveRef = doc(db, 'livechat_archives', dateStr);
        const existing = await getDocs(query(collection(db, 'livechat_archives'), where('date', '==', dateStr), limit(1)));
        if (!existing.empty) {
          // Delete originals only
          for (const m of msgs) await deleteDoc(doc(db, 'livechat', m.id));
          continue;
        }
        // Build archive messages array
        const archiveMsgs = msgs.map(m => ({
          text: m.text,
          displayName: m.displayName,
          uid: m.uid,
          photoURL: m.photoURL || null,
          time: m.createdAt.toDate().toLocaleTimeString('ko-KR', { hour: '2-digit', minute: '2-digit', hour12: false })
        }));
        // AI 프록시로 요약 생성
        let summary = '요약을 생성하는 중...';
        const chatText = archiveMsgs.map(m => `${m.displayName}: ${m.text}`).join('\n');
        try {
          summary = await chatCompletion(
            [
              { role: 'system', content: '당신은 새마을운동 커뮤니티 채팅 요약 AI입니다. 아래 하루치 채팅 내용을 읽고, 주요 화제와 논의 흐름을 한국어 3~5문장으로 간결하게 요약해주세요. 이모지를 2~3개 사용하여 생동감 있게 작성하세요.' },
              { role: 'user', content: chatText }
            ],
            { temperature: 0.7, maxTokens: 300 }
          );
        } catch (e) {
          console.error('Archive summary error:', e);
          summary = '요약 생성 중 오류가 발생했습니다.';
        }
        // Save archive
        const [y, m2, d2] = dateStr.split('-');
        await addDoc(collection(db, 'livechat_archives'), {
          date: dateStr,
          label: `${y}년 ${parseInt(m2)}월 ${parseInt(d2)}일 토론`,
          messages: archiveMsgs,
          summary,
          messageCount: archiveMsgs.length,
          archivedAt: serverTimestamp()
        });
        // Delete originals
        for (const msg of msgs) await deleteDoc(doc(db, 'livechat', msg.id));
      }
      setIsArchiving(false);
    };
    archiveOld();
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeTab]);

  const handleSendLiveChat = useCallback(async () => {
    if (!liveChatInput.trim() || !user || isSendingChat) return;
    setIsSendingChat(true);
    try {
      await addDoc(collection(db, 'livechat'), {
        text: liveChatInput.trim(),
        uid: user.uid,
        displayName: user.displayName || nickname || '익명',
        photoURL: user.photoURL || null,
        createdAt: serverTimestamp(),
      });
      setLiveChatInput('');
    } catch (e) {
      console.error('livechat send error:', e);
    }
    setIsSendingChat(false);
  }, [liveChatInput, user, isSendingChat, nickname]);

  const handleDeleteLiveChat = useCallback(async (msgId) => {
    try {
      await deleteDoc(doc(db, 'livechat', msgId));
    } catch (e) {
      console.error('livechat delete error:', e);
    }
  }, []);

  const handleDeleteArchivedMessage = useCallback(async (archiveId, msgIdx) => {
    if (!window.confirm(t('community.alerts.archiveMsgDeleteConfirm'))) return;
    try {
      const archiveRef = doc(db, 'livechat_archives', archiveId);
      const archiveDoc = chatArchives.find(a => a.id === archiveId);
      if (!archiveDoc) return;
      const updatedMessages = (archiveDoc.messages || []).filter((_, idx) => idx !== msgIdx);
      await updateDoc(archiveRef, {
        messages: updatedMessages,
        messageCount: updatedMessages.length
      });
    } catch (e) {
      console.error("Failed to delete archived message:", e);
      alert(t('community.alerts.archiveMsgDeleteError'));
    }
  }, [chatArchives]);

  const handleDeleteArchive = useCallback(async (archiveId) => {
    if (!window.confirm(t('community.alerts.archiveDeleteConfirm'))) return;
    try {
      await deleteDoc(doc(db, 'livechat_archives', archiveId));
    } catch (e) {
      console.error("Failed to delete archive:", e);
      alert(t('community.alerts.archiveDeleteError'));
    }
  }, []);

  // 1. CSS and Font Injection
  useEffect(() => {
    const style = document.createElement('style');
    style.innerHTML = `
      @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&family=Noto+Sans+KR:wght@300;400;500;700&display=swap');
      @font-face {
          font-family: 'Presentation';
          src: url('https://cdn.jsdelivr.net/gh/projectnoonnu/2404@1.0/Freesentation-4Regular.woff2') format('woff2');
          font-weight: 400;
          font-display: swap;
      }
      @font-face {
          font-family: 'Presentation';
          src: url('https://cdn.jsdelivr.net/gh/projectnoonnu/2404@1.0/Freesentation-7Bold.woff2') format('woff2');
          font-weight: 700;
          font-display: swap;
      }
      @font-face {
          font-family: 'Presentation';
          src: url('https://cdn.jsdelivr.net/gh/projectnoonnu/2404@1.0/Freesentation-9Black.woff2') format('woff2');
          font-weight: 900;
          font-display: swap;
      }
      .saemaul-font {
         font-family: 'Presentation', 'Inter', 'Noto Sans KR', sans-serif !important;
      }
      .post-hover-effect {
         transition: all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275) !important;
      }
      .post-hover-effect:hover {
         transform: translateY(-8px) scale(1.01) !important;
         box-shadow: 0 20px 40px rgba(0, 0, 0, 0.12) !important;
      }
    `;
    document.head.appendChild(style);
    return () => { document.head.removeChild(style); };
  }, []);

  // 2. Auth Setup
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      if (currentUser) checkTodayAttendance(currentUser);
      else setHasCheckedIn(false);
    });
    return unsubscribe;
  }, []);

  // 2.5. Subscribe to Current User Data in users collection
  useEffect(() => {
    if (!user) {
      setCurrentUserData(null);
      return;
    }
    const userRef = doc(db, "users", user.uid);
    const unsubscribe = onSnapshot(userRef, (docSnap) => {
      if (docSnap.exists()) {
        setCurrentUserData(docSnap.data());
      }
    }, (err) => {
      console.error("Error loading user profile in Community:", err);
    });
    return () => unsubscribe();
  }, [user]);

  // 3. Dynamic Fetch for Current User (My Page stats)
  useEffect(() => {
    if (!user) {
      setMyPosts([]);
      setMyAttendances([]);
      return;
    }
    // 색인(Index) 없이도 즉시 반영되도록 orderBy 제거 후 클라이언트에서 정렬
    const myPostsQ = query(collection(db, 'posts'), where('uid', '==', user.uid));
    const unsubMyPosts = onSnapshot(myPostsQ, (snap) => {
      const sortedPosts = snap.docs
        .map(d => ({ id: d.id, ...d.data() }))
        .sort((a, b) => {
          const t1 = a.timestamp?.seconds || Date.now() / 1000;
          const t2 = b.timestamp?.seconds || Date.now() / 1000;
          return t2 - t1;
        });
      setMyPosts(sortedPosts);
    });

    const myAttQ = query(collection(db, 'attendance'), where('uid', '==', user.uid));
    const unsubMyAtt = onSnapshot(myAttQ, (snap) => {
      const sortedAtt = snap.docs
        .map(d => ({ id: d.id, ...d.data() }))
        .sort((a, b) => {
          const t1 = a.timestamp?.seconds || Date.now() / 1000;
          const t2 = b.timestamp?.seconds || Date.now() / 1000;
          return t2 - t1;
        });
      setMyAttendances(sortedAtt);
    });
    return () => {
      unsubMyPosts();
      unsubMyAtt();
    };
  }, [user]);

  // 토론 주제 추적
  useEffect(() => {
    const q = query(collection(db, 'discussions'), orderBy('timestamp', 'desc'));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const dbTalks = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
      setDiscussions(dbTalks);
    });
    return unsubscribe;
  }, []);

  // 내 토론 투표 상태 추적
  useEffect(() => {
    if (!user) { setMyDiscussionVotes({}); return; }
    const q = query(collection(db, 'discussion_votes'), where('uid', '==', user.uid));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const votes = {};
      snapshot.docs.forEach(d => { votes[d.data().discussionId] = d.data().choice; });
      setMyDiscussionVotes(votes);
    }, (error) => console.error('Discussion votes fetch error:', error));
    return unsubscribe;
  }, [user]);

  const handleDiscussionVote = async (discussion, choice) => {
    if (!user) {
      alert(t('community.alerts.voteLogin'));
      handleGoogleLogin();
      return;
    }
    const prev = myDiscussionVotes[discussion.id];
    const voteRef = doc(db, 'discussion_votes', `${discussion.id}_${user.uid}`);
    const talkRef = doc(db, 'discussions', discussion.id);
    try {
      if (prev === choice) {
        // 같은 버튼 다시 누르면 투표 취소
        await deleteDoc(voteRef);
        await updateDoc(talkRef, {
          [choice === 'agree' ? 'agreeCount' : 'disagreeCount']: increment(-1),
          participants: increment(-1)
        });
      } else if (prev) {
        await setDoc(voteRef, { discussionId: discussion.id, uid: user.uid, choice, timestamp: serverTimestamp() });
        await updateDoc(talkRef, {
          [choice === 'agree' ? 'agreeCount' : 'disagreeCount']: increment(1),
          [prev === 'agree' ? 'agreeCount' : 'disagreeCount']: increment(-1)
        });
      } else {
        await setDoc(voteRef, { discussionId: discussion.id, uid: user.uid, choice, timestamp: serverTimestamp() });
        await updateDoc(talkRef, {
          [choice === 'agree' ? 'agreeCount' : 'disagreeCount']: increment(1),
          participants: increment(1)
        });
      }
    } catch (e) {
      console.error('토론 투표 실패:', e);
      alert(t('community.alerts.voteError'));
    }
  };

  const handleDeleteDiscussion = async (discussion) => {
    if (!window.confirm(t('community.alerts.talkDeleteConfirm'))) return;
    try {
      await deleteDoc(doc(db, 'discussions', discussion.id));
    } catch (e) {
      alert(t('community.alerts.talkDeleteFail'));
    }
  };

  // 4. Read Global Streams (Posts and Attendance)
  useEffect(() => {
    const q = query(collection(db, 'posts'), orderBy('timestamp', 'desc'));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const postsData = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
      setPosts(postsData);
    }, (error) => console.error(error));
    return unsubscribe;
  }, []);

  useEffect(() => {
    const q = query(collection(db, 'attendance'), orderBy('timestamp', 'desc'), limit(30));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const attendanceData = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
      setAttendances(attendanceData);
    }, (error) => console.error(error));
    return unsubscribe;
  }, []);

  // 5. Read Comments Stream
  useEffect(() => {
    const q = query(collection(db, 'comments'), orderBy('timestamp', 'asc'));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const allComments = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
      const grouped = allComments.reduce((acc, comment) => {
        if (!acc[comment.postId]) acc[comment.postId] = [];
        acc[comment.postId].push(comment);
        return acc;
      }, {});
      setCommentsMap(grouped);
    }, (error) => console.error("Comments fetch error:", error));
    return unsubscribe;
  }, []);

  // 좋아요 상태 추적
  useEffect(() => {
    if (user) {
      const q = query(collection(db, 'post_likes'), where('uid', '==', user.uid));
      const unsubscribe = onSnapshot(q, (snapshot) => {
        const likedIds = new Set(snapshot.docs.map(doc => doc.data().postId));
        setUserLikedPosts(likedIds);
      }, (error) => console.error("Likes fetch error:", error));
      return unsubscribe;
    } else {
      const saved = JSON.parse(localStorage.getItem('saemaul_guest_likes') || '[]');
      setUserLikedPosts(new Set(saved));
    }
  }, [user]);

  const handleSelectUser = (uid) => {
    if (onSelectUser) {
      onSelectUser(uid);
    } else {
      setSelectedUserUid(uid);
    }
  };

  const handleSelectUserFromList = (uid) => {
    setIsUserListOpen(false);
    setSelectedUserUid(uid);
  };

  const checkTodayAttendance = async (currentUser) => {
    try {
      const todayStr = getKstTodayString();
      const q = query(collection(db, 'attendance'), where('uid', '==', currentUser.uid), where('dateString', '==', todayStr));
      const snapshot = await getDocs(q);
      if (!snapshot.empty) {
        setHasCheckedIn(true);
      } else {
        // Automatically check in on first load of Community page
        // 1. Initialize user doc and award attendance points
        const res = await checkAndProcessAttendance(currentUser.uid, currentUser.displayName, currentUser.email);
        
        // 2. Add to attendance stream
        await addDoc(collection(db, 'attendance'), {
          uid: currentUser.uid,
          displayName: currentUser.displayName || '마을 주민',
          photoURL: currentUser.photoURL || '',
          timestamp: serverTimestamp(),
          dateString: todayStr
        });
        setHasCheckedIn(true);
        if (res && res.attendanceAwarded) {
          setAttendanceResult(res);
          setShowAttendanceModal(true);
        }
      }
    } catch (e) {
      console.error("Auto attendance check/init failed:", e);
    }
  };

  const handleGoogleLogin = () => {
    setIsAuthOpen(true);
  };

  const handleMarkAttendance = async () => {
    if (!user) {
      alert(t('community.alerts.attendanceLogin'));
      handleGoogleLogin();
      return;
    }
    if (hasCheckedIn) return;
    try {
      const todayStr = getKstTodayString();
      const res = await checkAndProcessAttendance(user.uid, user.displayName, user.email);
      await addDoc(collection(db, 'attendance'), {
        uid: user.uid,
        displayName: user.displayName || '마을 주민',
        photoURL: user.photoURL || '',
        timestamp: serverTimestamp(),
        dateString: todayStr
      });
      setHasCheckedIn(true);
      if (res && res.attendanceAwarded) {
        setAttendanceResult(res);
        setShowAttendanceModal(true);
      }
    } catch (e) {
      console.error("Manual attendance check-in failed:", e);
    }
  };

  // ADMIN: Manual Attendance add
  const handleAdminAddAttendance = async (e) => {
    e.preventDefault();
    if (!adminManualName.trim()) return;
    try {
      setIsAdminAdding(true);
      const todayStr = getKstTodayString();
      await addDoc(collection(db, 'attendance'), {
        uid: `admin_manual_${Date.now()}`,
        displayName: adminManualName,
        photoURL: '',
        timestamp: serverTimestamp(),
        dateString: todayStr,
        addedByAdmin: true
      });
      setAdminManualName('');
      setIsAdminAdding(false);
    } catch (err) {
      alert(t('community.alerts.addFail'));
      setIsAdminAdding(false);
    }
  };

  // ADMIN: Attendance delete
  const handleDeleteAttendance = async (attendanceId) => {
    if (!window.confirm(t('community.alerts.attendanceDeleteConfirm'))) return;
    try {
      await deleteDoc(doc(db, 'attendance', attendanceId));
    } catch (err) {
      alert(t('community.alerts.deleteError'));
    }
  };

  // AI 프록시 번역 액션
  const handleTranslatePost = async (postId, content, userSelectedCode) => {
    if (isTranslatingMap[postId]) return;

    // 단시간 내 반복 요청 제한 (로그인하지 않은 게스트만 10초 쿨타임 적용)
    const now = Date.now();
    if (!user && (now - lastTranslateTime < 10000)) {
      alert(t('community.alerts.guestTranslateLimit'));
      return;
    }
    setLastTranslateTime(now);

    // Determine exact target language
    let finalLangCode = userSelectedCode || postTargetLang[postId] || 'device';
    
    if (finalLangCode === 'device') {
      // Get browser default primary language (e.g. 'ko', 'en', 'ja')
      finalLangCode = typeof navigator !== 'undefined' ? (navigator.language || 'ko').split('-')[0] : 'ko';
    }

    const langNameMap = {
      ko: 'Korean',
      en: 'English',
      zh: 'Chinese',
      es: 'Spanish',
      fr: 'French',
      ar: 'Arabic',
      ru: 'Russian'
    };

    const targetLanguageName = langNameMap[finalLangCode] || 'English';

    setIsTranslatingMap(prev => ({ ...prev, [postId]: true }));

    try {
      const resultText = await translateText(content, targetLanguageName);
      setTranslatedTexts(prev => ({ ...prev, [postId]: resultText }));
    } catch (err) {
      console.error('Translation error:', err);
      setTranslatedTexts(prev => ({ ...prev, [postId]: t('community.alerts.translateQuota') }));
    }
    setIsTranslatingMap(prev => ({ ...prev, [postId]: false }));
  };

  // Change inline state for selection dropdown
  const handleTargetLanguageChange = (postId, code) => {
    setPostTargetLang(prev => ({ ...prev, [postId]: code }));
  };

  const handleImageSelection = (e) => {
    const file = e.target.files[0];
    // 같은 파일을 다시 선택해도 onChange가 동작하도록 입력값 초기화
    e.target.value = '';
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      alert(t('community.alerts.imageOnly', { name: file.name }));
      return;
    }
    setIsCompressing(true);
    const failImage = (message) => {
      setIsCompressing(false);
      alert(message);
    };
    const reader = new FileReader();
    reader.onerror = () => failImage(t('community.alerts.imageReadError'));
    reader.onload = (evt) => {
      const img = new Image();
      img.onerror = () => failImage(t('community.alerts.imageLoadError'));
      img.onload = () => {
        try {
          const canvas = document.createElement('canvas');
          let width = img.width, height = img.height;
          const MAX = 800;
          if (width > height) {
            if (width > MAX) { height = Math.round(height * (MAX / width)); width = MAX; }
          } else {
            if (height > MAX) { width = Math.round(width * (MAX / height)); height = MAX; }
          }
          canvas.width = width; canvas.height = height;
          const ctx = canvas.getContext('2d');
          if (!ctx) {
            failImage(t('community.alerts.imageProcessError'));
            return;
          }
          ctx.drawImage(img, 0, 0, width, height);
          const dataUrl = canvas.toDataURL('image/jpeg', 0.6);
          // Firestore 문서 1MiB 제한: base64 문자열 길이가 곧 바이트 수
          const MAX_IMAGE_BYTES = 1024 * 1024;
          if (dataUrl.length > MAX_IMAGE_BYTES) {
            failImage(t('community.alerts.imageTooBig', { size: (dataUrl.length / (1024 * 1024)).toFixed(2) }));
            return;
          }
          setAttachedImage(dataUrl);
          setIsCompressing(false);
        } catch (err) {
          console.error('Image compression error:', err);
          failImage(t('community.alerts.imageCompressError'));
        }
      };
      img.src = evt.target.result;
    };
    reader.readAsDataURL(file);
  };

  const handleSubmitPost = async (e) => {
    e.preventDefault();
    if (!user || !postText.trim() || submittingPostRef.current) return;
    submittingPostRef.current = true;
    setIsSubmittingPost(true);
    
    // 자동 SDG 라벨 분류 로직
    let finalCategory = selectedCategory;
    if (finalCategory === '일반') {
      for (const goal of sdgGoals) {
        const regex1 = new RegExp(`SDG\\s*${goal.num}\\b`, 'i');
        const regex2 = new RegExp(`#SDG\\s*${goal.num}\\b`, 'i');
        const regex3 = new RegExp(goal.nameKo, 'g');
        if (regex1.test(postText) || regex2.test(postText) || regex3.test(postText)) {
          finalCategory = `SDG ${goal.num}`;
          break;
        }
      }
    }

    try {
      await addDoc(collection(db, 'posts'), {
        uid: user.uid,
        displayName: user.displayName,
        photoURL: user.photoURL,
        email: user.email || '',
        content: postText,
        timestamp: serverTimestamp(),
        likes: 0,
        category: finalCategory,
        location: locationInput || '새마을 스마트빌리지',
        image: attachedImage || null
      });
      setPostText(''); setLocationInput(''); setAttachedImage(null); setIsWriting(false);
      setSelectedCategory('일반'); // 카테고리 초기화

      // 글 작성 포인트 적립 (+15 P, 1일 3회 제한)
      try {
        const res = await addPointWithLimit(user.uid, 'post');
        if (res.pointsEarned > 0) {
          alert(t('community.alerts.postPoints', { points: res.pointsEarned }));
        }
        if (res.unlockedTitles && res.unlockedTitles.length > 0) {
          alert(t('community.alerts.titleUnlocked', { titles: titlesLabel(res.unlockedTitles) }));
        }
      } catch (pointErr) {
        console.error("Failed to add post point:", pointErr);
      }
    } catch (e) {
      console.error("Post submit error:", e);
      if (e?.message && (e.message.includes('1,048,576') || e.message.includes('1048576') || /larger than|maximum size/i.test(e.message))) {
        alert(t('community.alerts.postTooBig'));
      } else {
        alert(t('community.alerts.postError', { message: e?.message || t('community.alerts.unknownError') }));
      }
    } finally {
      submittingPostRef.current = false;
      setIsSubmittingPost(false);
    }
  };

  const handleDeletePost = async (postId) => {
    if (!window.confirm(t('community.alerts.postDeleteConfirm'))) return;
    try {
      await deleteDoc(doc(db, 'posts', postId));
    } catch (e) {
      console.error("Post delete error:", e);
      alert(t('community.alerts.postDeleteFail', { message: e?.message || t('community.alerts.unknownError') }));
    }
  };

  const handleStartEditPost = (post) => {
    setEditingPostId(post.id);
    setEditText(post.content || '');
  };

  const handleCancelEditPost = () => {
    setEditingPostId(null);
    setEditText('');
  };

  const handleSaveEditPost = async (postId) => {
    const trimmed = editText.trim();
    if (!trimmed || isSavingEdit) return;
    setIsSavingEdit(true);
    try {
      await updateDoc(doc(db, 'posts', postId), {
        content: trimmed,
        editedAt: serverTimestamp()
      });
      handleCancelEditPost();
    } catch (e) {
      console.error("Post edit error:", e);
      alert(t('community.alerts.postEditFail', { message: e?.message || t('community.alerts.unknownError') }));
    } finally {
      setIsSavingEdit(false);
    }
  };

  const handleLikePost = async (postId) => {
    const targetPost = posts.find(p => p.id === postId);
    const authorUid = targetPost ? targetPost.uid : null;

    // 게스트 처리
    if (!user) {
      const currentLikes = new Set(userLikedPosts);
      const postRef = doc(db, 'posts', postId);
      try {
        if (currentLikes.has(postId)) {
          currentLikes.delete(postId);
          await updateDoc(postRef, { likes: increment(-1) });
          if (authorUid) await updateUserReceivedLikes(authorUid, -1);
        } else {
          currentLikes.add(postId);
          await updateDoc(postRef, { likes: increment(1) });
          if (authorUid) await updateUserReceivedLikes(authorUid, 1);
        }
        setUserLikedPosts(currentLikes);
        localStorage.setItem('saemaul_guest_likes', JSON.stringify([...currentLikes]));
      } catch (e) { console.error("Guest like error:", e); }
      return;
    }

    // 로그인 유저 처리 (토글)
    try {
      const postRef = doc(db, 'posts', postId);
      const likeQuery = query(collection(db, 'post_likes'), where('postId', '==', postId), where('uid', '==', user.uid));
      const likeSnap = await getDocs(likeQuery);

      if (!likeSnap.empty) {
        // 이미 좋아요를 누름 -> 취소
        await deleteDoc(doc(db, 'post_likes', likeSnap.docs[0].id));
        await updateDoc(postRef, { likes: increment(-1) });
        if (authorUid) await updateUserReceivedLikes(authorUid, -1);
      } else {
        // 안 눌렀음 -> 추가
        await addDoc(collection(db, 'post_likes'), {
          postId,
          uid: user.uid,
          timestamp: serverTimestamp()
        });
        await updateDoc(postRef, { likes: increment(1) });
        if (authorUid) await updateUserReceivedLikes(authorUid, 1);
      }
    } catch (e) {
      console.error("Auth user like error:", e);
    }
  };

  const handleShare = (id) => {
    navigator.clipboard.writeText(window.location.href);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const handleToggleComments = (postId) => {
    setExpandedComments(prev => ({ ...prev, [postId]: !prev[postId] }));
  };

  const handleSubmitComment = async (e, postId) => {
    e.preventDefault();
    if (!user || !commentTexts[postId]?.trim()) return;
    
    setIsSubmittingComment(true);
    try {
      const commentData = {
        postId: postId,
        uid: user.uid,
        displayName: user.displayName || nickname || '익명 주민',
        photoURL: user.photoURL || '',
        content: commentTexts[postId],
        timestamp: serverTimestamp()
      };
      
      await addDoc(collection(db, 'comments'), commentData);
      setCommentTexts(prev => ({ ...prev, [postId]: '' }));

      // 댓글 작성 포인트 적립 (+5 P, 1일 10회 제한)
      try {
        const res = await addPointWithLimit(user.uid, 'comment');
        if (res.pointsEarned > 0) {
          console.log(t('community.alerts.commentPoints', { points: res.pointsEarned }));
        }
        if (res.unlockedTitles && res.unlockedTitles.length > 0) {
          alert(t('community.alerts.titleUnlocked', { titles: titlesLabel(res.unlockedTitles) }));
        }
      } catch (pointErr) {
        console.error("Failed to add comment point:", pointErr);
      }
    } catch (e) {
      console.error("Comment submit error:", e);
      alert(t('community.alerts.commentError', { message: e.message }));
    } finally {
      setIsSubmittingComment(false);
    }
  };

  const handleDeleteComment = async (commentId) => {
    if (!window.confirm(t('community.alerts.commentDeleteConfirm'))) return;
    try {
      await deleteDoc(doc(db, 'comments', commentId));
    } catch (e) {
      alert(t('community.alerts.commentDeleteFail'));
    }
  };

  const formatTime = (timestamp) => {
    if (!timestamp) return t('community.time.justNow');
    let date = (timestamp instanceof Timestamp) ? timestamp.toDate() : new Date(timestamp.seconds ? timestamp.seconds * 1000 : timestamp);
    if (isNaN(date.getTime())) return t('community.time.checking'); // 날짜 형식이 잘못된 경우 대비
    const diff = (Date.now() - date.getTime()) / 1000;
    if (diff < 60) return t('community.time.justNow');
    if (diff < 3600) return t('community.time.minutesAgo', { count: Math.floor(diff / 60) });
    if (diff < 86400) return t('community.time.hoursAgo', { count: Math.floor(diff / 3600) });
    return date.toLocaleDateString(locale, { month: 'short', day: 'numeric' });
  };

  const handleSubmitTalk = async (e) => {
    e.preventDefault();
    if (!user) {
      alert(t('community.alerts.talkLogin'));
      handleGoogleLogin();
      return;
    }
    if (!newTalkTitle.trim()) return;

    setIsSubmittingTalk(true);
    try {
      await addDoc(collection(db, 'discussions'), {
        title: newTalkTitle,
        category: newTalkCategory,
        author: user.displayName || '익명 주민',
        uid: user.uid,
        date: new Date().toISOString().split('T')[0],
        participants: 0,
        agreeCount: 0,
        disagreeCount: 0,
        status: '진행중',
        timestamp: serverTimestamp()
      });
      setNewTalkTitle('');
      setShowTalkModal(false);
      alert(t('community.alerts.talkProposed'));
    } catch (e) {
      alert(t('community.alerts.talkError'));
    } finally {
      setIsSubmittingTalk(false);
    }
  };

  const getPostCountForSDG = (goalNum) => {
    return posts.filter(p => 
      p.category === `SDG ${goalNum}` || 
      (p.content && (
        p.content.toLowerCase().includes(`sdg ${goalNum}`) || 
        p.content.toLowerCase().includes(`sdg${goalNum}`) ||
        (sdgGoals[goalNum-1] && p.content.includes(sdgGoals[goalNum-1].nameKo))
      ))
    ).length;
  };

  const rawPosts = posts;
  // 'SDG 1'이 'SDG 10' 본문에 부분 일치하지 않도록 단어 경계로 매칭
  const feedFilterRegex = feedFilter ? new RegExp(`\\b${feedFilter.replace(' ', '\\s*')}\\b`, 'i') : null;
  const displayedPosts = feedFilter
    ? rawPosts.filter(p => p.category === feedFilter || (p.content && feedFilterRegex.test(p.content)))
    : rawPosts;
  const isAdmin = user && user.email === ADMIN_EMAIL;

  return (
    <div className="min-h-screen bg-[#f0f2f5] pt-24 pb-20 saemaul-font antialiased">
      <div className="container mx-auto px-4 max-w-[1300px]">
        
        {/* Sticky style Sub-Header */}
        <div className="mb-6 flex items-center justify-between bg-white/80 backdrop-blur-md rounded-2xl p-3 border border-black/5 shadow-sm">
          <div className="flex items-center gap-2 text-[#00843D] font-black text-lg tracking-tight cursor-pointer">
             <div className="w-8 h-8 rounded-full bg-[#00843D] text-[#FFCD00] flex items-center justify-center shadow font-bold">🌱</div>
             <span>{t('community.header')}</span>
          </div>
          <div className="hidden md:flex items-center bg-[#e4e6eb] px-3.5 py-1.5 rounded-full gap-2 w-72">
             <Search size={15} className="text-[#65676b]" />
             <input 
               type="text" 
               placeholder={t('community.searchPlaceholder')} 
               value={searchQuery}
               onChange={(e) => {
                 setSearchQuery(e.target.value);
                 if (e.target.value && activeTab !== 'travel') {
                   setActiveTab('travel');
                 }
               }}
               className="bg-transparent border-none outline-none text-xs font-medium text-[#1c1e21] w-full placeholder:text-[#65676b]" 
             />
          </div>
        </div>

        {/* GRID LAYOUT */}
        <div className="grid grid-cols-1 lg:grid-cols-[280px_1fr_300px] gap-6">
          
          {/* 1. LEFT SIDEBAR */}
          <aside className="flex flex-col gap-5">
            <nav className="grid grid-cols-5 lg:flex lg:flex-col py-2 lg:py-0 gap-1.5 sticky top-24 z-10 bg-[#f0f2f5] lg:bg-transparent">
              {[
                { id: 'feed', label: t('community.tabs.feed'), icon: '🏠' },
                { id: 'board', label: t('community.tabs.board'), icon: '📋' },
                { id: 'travel', label: t('community.tabs.travel'), icon: '🗺️' },
                { id: 'talk', label: t('community.tabs.talk'), icon: '💬' },
                { id: 'mypage', label: t('community.tabs.mypage'), icon: '👤' }
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex flex-col lg:flex-row items-center justify-center lg:justify-start gap-1 lg:gap-3 px-0.5 lg:px-4 py-2.5 lg:py-3 min-h-[52px] min-w-0 lg:min-h-[44px] rounded-xl font-bold text-[10px] sm:text-[11px] lg:text-sm transition-colors ${
                    activeTab === tab.id 
                      ? 'bg-[#00843d]/10 text-[#00843D] shadow-sm border border-[#00843d]/5' 
                      : 'bg-white lg:bg-transparent hover:bg-black/5 text-[#1c1e21]'
                  }`}
                >
                  <span className="text-base leading-none">{tab.icon}</span>
                  <span className="leading-tight text-center lg:text-left break-words hyphens-auto max-w-full">{tab.label}</span>
                </button>
              ))}
            </nav>

            {/* 주민 명부 & 구판장 버튼 */}
            <div className="flex flex-col gap-2 mt-1 bg-white rounded-2xl border border-black/5 p-4 shadow-sm">
              <button 
                onClick={() => setIsUserListOpen(true)}
                className="w-full flex items-center justify-between px-4 py-3 rounded-xl bg-slate-50 hover:bg-[#00843D]/5 border border-slate-100 text-[#1c1e21] hover:text-[#00843D] transition-all font-black text-xs cursor-pointer"
              >
                <div className="flex items-center gap-2">
                  <span>📋</span>
                  <span>{t('community.residentRegistry')}</span>
                </div>
                <ArrowRight size={12} />
              </button>
              <button 
                onClick={() => setIsGupanjangOpen(true)}
                className="w-full flex items-center justify-between px-4 py-3 rounded-xl bg-slate-50 hover:bg-[#00843D]/5 border border-slate-100 text-[#1c1e21] hover:text-[#00843D] transition-all font-black text-xs cursor-pointer"
              >
                <div className="flex items-center gap-2">
                  <span>🏪</span>
                  <span>{t('community.gupanjang')}</span>
                </div>
                <ArrowRight size={12} />
              </button>
            </div>


          </aside>

          {/* 2. MAIN CENTER SECTION */}
          <main className="flex flex-col gap-5">
            
            {activeTab === 'feed' && (
              <>
                {/* SDG Feed Filter Chip */}
                {feedFilter && (
                  <div className="bg-white border border-[#00843d]/10 rounded-2xl p-4 flex items-center justify-between shadow-sm animate-fadeIn">
                    <div className="flex items-center gap-2 text-sm font-bold text-[#1c1e21]">
                      <span className="text-[#00843D]">{t('community.sdgFilter')}</span>
                      <span className="bg-[#00843d]/10 text-[#00843D] px-3 py-1 rounded-full text-xs font-black">
                        {feedFilter} {(() => { const g = sdgGoals.find(g => `SDG ${g.num}` === feedFilter); return g ? sdgName(g) : ''; })()}
                      </span>
                    </div>
                    <button 
                      onClick={() => setFeedFilter(null)} 
                      className="text-xs font-black text-slate-400 hover:text-red-500 border border-slate-200 hover:border-red-200 rounded-lg px-2.5 py-1 transition-colors"
                    >
                      {t('community.clearFilter')}
                    </button>
                  </div>
                )}

                {/* TOP Attendance Card with Admin Options */}
                <div className="bg-white border border-[#00843d]/10 rounded-2xl shadow-[0_8px_32px_rgba(0,0,0,0.05)] p-5 flex flex-col gap-4">
                  <h3 className="font-bold text-[15px] text-[#00843D] flex items-center justify-between pb-2 border-b border-[#00843d]/5">
                    <span className="flex items-center gap-2">{t('community.attendance.title')}</span>
                    {isAdmin && (
                      <span className="text-[10px] bg-red-50 text-red-600 px-2 py-0.5 rounded-full font-black border border-red-100">{t('community.attendance.adminMode')}</span>
                    )}
                  </h3>

                  {/* 출석 상태 표시 (버튼 대신) */}
                  <div className={`w-full py-3 rounded-xl text-sm font-bold flex items-center justify-center gap-2 ${
                    hasCheckedIn 
                      ? 'bg-emerald-50 text-[#00843D] border border-emerald-100' 
                      : 'bg-[#f8f9fa] text-[#65676b] border border-[#e4e6eb]'
                  }`}>
                    <CheckCircle2 size={16} className={hasCheckedIn ? 'text-[#00843D]' : 'text-slate-300'} />
                    {hasCheckedIn ? t('community.attendance.done') : (user ? t('community.attendance.autoRecord') : t('community.attendance.loginRecord'))}
                  </div>

                  {/* 관리자 전용: 주민 출석 대리 추가 폼 */}
                  {isAdmin && (
                    <form onSubmit={handleAdminAddAttendance} className="bg-red-50/50 border border-red-100 rounded-xl p-3 flex items-center gap-2">
                      <div className="flex items-center gap-1 text-red-700 shrink-0">
                         <UserPlus size={14} />
                         <span className="text-[11px] font-black">{t('community.attendance.proxyAdd')}</span>
                      </div>
                      <input 
                        type="text"
                        placeholder={t('community.attendance.namePlaceholder')}
                        value={adminManualName}
                        onChange={(e) => setAdminManualName(e.target.value)}
                        className="flex-1 border border-red-200 bg-white rounded-lg px-2.5 py-1.5 text-[11px] font-bold text-slate-700 focus:outline-none focus:border-red-400"
                      />
                      <button 
                        type="submit"
                        disabled={!adminManualName.trim() || isAdminAdding}
                        className="bg-red-600 hover:bg-red-700 disabled:bg-red-300 text-white rounded-lg px-3 py-1.5 text-[10px] font-black flex items-center gap-1 transition-all shadow-sm"
                      >
                        {isAdminAdding ? <Loader2 size={10} className="animate-spin" /> : <PlusCircle size={10} />}
                        {t('community.attendance.add')}
                      </button>
                    </form>
                  )}

                  <div className="flex flex-col gap-2 max-h-[180px] overflow-y-auto pr-1">
                    {attendances.length > 0 ? (
                      attendances.map((att) => (
                        <div key={att.id} className="flex items-center gap-2.5 bg-[#f8f9fa] border border-black/5 rounded-lg p-2 text-[12px] group">
                          <img 
                            src={att.photoURL || `https://ui-avatars.com/api/?name=${encodeURIComponent(att.displayName || 'User')}&background=e2e8f0&color=475569`} 
                            className="w-6 h-6 rounded-full object-cover shadow-inner" alt="" 
                          />
                          <div className="flex-1 min-w-0 flex items-center justify-between pr-1">
                             <span className="font-bold text-[#1c1e21] truncate flex items-center gap-1">
                                {t('community.attendance.checkedIn', { name: nameLabel(att.displayName) })}
                                {att.addedByAdmin && <span className="text-[8px] text-red-500 font-black border border-red-200 bg-white rounded px-1">Admin</span>}
                             </span>
                             <span className="text-[10px] font-bold text-[#65676b] whitespace-nowrap">{formatTime(att.timestamp)}</span>
                          </div>
                          {isAdmin && (
                            <button 
                              onClick={() => handleDeleteAttendance(att.id)} 
                              className="text-slate-300 hover:text-red-500 p-1 rounded-full transition-colors ml-1"
                              title={t('community.attendance.deleteTitle')}
                            >
                              <Trash2 size={13} />
                            </button>
                          )}
                        </div>
                      ))
                    ) : (
                      <div className="flex items-center gap-2.5 bg-[#f8f9fa] rounded-lg p-3 text-center">
                        <span className="text-[12px] font-bold text-[#65676b] w-full">{t('community.attendance.none')}</span>
                      </div>
                    )}
                  </div>
                </div>

                {/* Write Widget */}
                <div className="bg-white rounded-2xl border border-black/5 shadow-[0_8px_32px_rgba(0,0,0,0.05)] p-5">
                  {!user ? (
                    <div className="flex flex-col gap-3">
                      {/* 비로그인: 클릭 가능한 가짜 입력창 */}
                      <div
                        onClick={handleGoogleLogin}
                        className="flex items-center gap-3 p-3 bg-[#f0f2f5] hover:bg-[#e4e6eb] rounded-2xl border border-[#e4e6eb] hover:border-[#00843d]/30 cursor-pointer transition-all group"
                      >
                        <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center shadow-sm border border-black/5 shrink-0">
                          <Lock size={15} className="text-[#65676b] group-hover:text-[#00843D] transition-colors" />
                        </div>
                        <div className="flex-1">
                          <p className="text-[13px] font-bold text-[#65676b] group-hover:text-[#1c1e21] transition-colors">
                            {t('community.write.sharePrompt')}
                          </p>
                          <p className="text-[11px] text-[#00843D] font-bold mt-0.5 opacity-0 group-hover:opacity-100 transition-opacity">
                            {t('community.write.loginToWrite')}
                          </p>
                        </div>
                        <span className="text-[11px] font-black text-white bg-[#00843D] px-3 py-1.5 rounded-full shadow-sm shrink-0 opacity-0 group-hover:opacity-100 transition-all translate-x-2 group-hover:translate-x-0">
                          {t('community.write.login')}
                        </span>
                      </div>
                    </div>
                  ) : (
                    <div className="flex gap-3">
                      <img src={user.photoURL || 'https://ui-avatars.com/api/?name=User'} alt="" className="w-10 h-10 rounded-full border-2 border-[#00843D] object-cover shadow-sm" />
                      {!isWriting ? (
                        <button 
                          onClick={() => setIsWriting(true)}
                          className="flex-1 bg-[#f0f2f5] hover:bg-[#e4e6eb] rounded-full px-5 text-left text-[13.5px] text-[#65676b] font-bold transition-colors h-10 border border-black/5 shadow-inner"
                        >
                          {t('community.write.sharePrompt')}
                        </button>
                      ) : (
                        <form onSubmit={handleSubmitPost} className="flex-1 flex flex-col gap-3 animate-fadeIn">
                          <textarea
                            autoFocus
                            value={postText}
                            onChange={(e) => setPostText(e.target.value)}
                            placeholder={t('community.write.placeholder')}
                            className="w-full bg-[#f0f2f5] border border-[#e4e6eb] focus:border-[#00843D] outline-none rounded-xl p-4 text-[13.5px] font-bold resize-none h-28 transition-all text-[#1c1e21]"
                          />
                          {isCompressing && (
                            <div className="flex items-center justify-center py-3 bg-[#f8f9fa] border border-[#e4e6eb] rounded-xl text-[#00843D] gap-2 font-extrabold text-[11px] animate-pulse">
                              <Loader2 className="animate-spin" size={14} /><span>{t('community.write.compressing')}</span>
                            </div>
                          )}
                          {attachedImage && !isCompressing && (
                            <div className="relative max-h-48 rounded-xl overflow-hidden border border-[#e4e6eb] bg-black/5">
                              <img src={attachedImage} alt="Preview" className="w-full h-full object-contain" />
                              <button type="button" onClick={() => setAttachedImage(null)} className="absolute top-2 right-2 text-white bg-black/50 hover:bg-red-500 rounded-full p-1 shadow-md transition-colors"><XCircle size={16} /></button>
                            </div>
                          )}
                          <div className="flex flex-wrap items-center justify-between gap-3 bg-[#f8f9fa] p-2.5 rounded-xl border border-[#e4e6eb]">
                            <div className="flex flex-wrap items-center gap-2">
                              <input type="file" accept="image/*" ref={fileInputRef} className="hidden" onChange={handleImageSelection} />
                              <button type="button" onClick={() => fileInputRef.current?.click()} title={t('community.write.attachPhoto')} className="bg-white border border-[#e4e6eb] rounded-lg p-2 text-[#65676b] hover:text-[#00843D] hover:border-[#00843D]/30 transition-all shadow-sm"><Camera size={15} /></button>
                              <select
                                value={selectedCategory}
                                onChange={(e) => setSelectedCategory(e.target.value)}
                                className="bg-white border border-[#e4e6eb] text-[11px] font-black rounded-lg py-1.5 px-2 outline-none text-[#65676b] cursor-pointer h-[33px] max-w-[120px]"
                              >
                                <option value="일반">{t('community.category.general')}</option>
                                {sdgGoals.map(g => (
                                  <option key={g.num} value={`SDG ${g.num}`}>{`SDG ${g.num} (${sdgName(g)})`}</option>
                                ))}
                                <option value="관광">{t('community.category.tourism')}</option>
                              </select>
                              <div className="flex items-center bg-white border border-[#e4e6eb] rounded-lg px-2 text-[#65676b] h-[33px]">
                                <MapPin size={12} /><input type="text" value={locationInput} onChange={(e) => setLocationInput(e.target.value)} placeholder={t('community.write.location')} className="outline-none border-none text-[10px] font-bold w-16 pl-1 bg-transparent" />
                              </div>
                            </div>
                            <div className="flex items-center gap-2 ml-auto">
                              <button type="button" disabled={isSubmittingPost} onClick={() => { setIsWriting(false); setPostText(''); setAttachedImage(null); }} className="text-[#65676b] hover:text-[#1c1e21] disabled:opacity-50 font-extrabold text-[11px] px-3 py-1.5">{t('community.write.cancel')}</button>
                              <button type="submit" disabled={!postText.trim() || isCompressing || isSubmittingPost} className="bg-[#00843D] disabled:bg-[#e4e6eb] disabled:text-[#65676b] text-white text-[11px] font-black px-4 py-1.5 rounded-lg shadow-sm flex items-center gap-1 active:scale-95 transition-all h-[31px]">{isSubmittingPost ? <><Loader2 size={10} className="animate-spin" />{t('community.write.publishing')}</> : <><Send size={10} />{t('community.write.publish')}</>}</button>
                            </div>
                          </div>
                        </form>
                      )}
                    </div>
                  )}
                </div>

                {/* FEEDS CONTAINER */}
                <div className="flex flex-col gap-5">
                  {displayedPosts.length === 0 && (
                    <div className="py-16 bg-white border border-dashed border-[#e4e6eb] rounded-2xl text-center flex flex-col items-center gap-2">
                      <span className="text-3xl">🌱</span>
                      <p className="font-black text-[#1c1e21] text-sm">{t('community.emptyPosts')}</p>
                      <p className="text-[12px] text-[#65676b] font-bold">{t('community.emptyPostsSub')}</p>
                    </div>
                  )}
                  {displayedPosts.map((post) => {
                    const canDelete = user && !post.id.startsWith('mock') && (user.uid === post.uid || isAdmin);
                    const isEditing = editingPostId === post.id;
                    const isCurrentlyTranslating = !!isTranslatingMap[post.id];
                    const selectedLang = postTargetLang[post.id] || 'device';
                    
                    return (
                      <article key={post.id} className="bg-white rounded-2xl shadow-[0_8px_32px_rgba(0,0,0,0.05)] border border-black/5 overflow-hidden post-hover-effect transform transition-all ease-out group/post">
                        <div className="p-4 pb-3 flex items-center justify-between">
                          <div 
                            className={`flex items-center gap-3.5 flex-1 min-w-0 ${
                              post.uid && !post.id.startsWith('mock') ? 'cursor-pointer hover:opacity-85' : ''
                            }`}
                            onClick={() => {
                              if (post.uid && !post.id.startsWith('mock')) {
                                handleSelectUser(post.uid);
                              }
                            }}
                          >
                            {getAvatarMarkup(post.displayName, post.photoURL, t)}
                            <div className="flex-1 min-w-0">
                              <div className="flex items-center gap-1.5 flex-wrap">
                                <h4 className="font-bold text-[13.5px] text-[#1c1e21] leading-tight flex items-center gap-1 truncate">
                                  {nameLabel(post.displayName)}
                                  {post.email === ADMIN_EMAIL && <span className="text-[8px] bg-red-50 text-red-600 px-1 rounded border border-red-100 font-black">{t('community.admin')}</span>}
                                </h4>
                              </div>
                              <div className="text-[11px] text-[#65676b] font-bold mt-0.5 flex items-center gap-1.5 truncate">
                                <span>{formatTime(post.timestamp)}</span><span>·</span><span>{post.location === '새마을 스마트빌리지' ? t('community.smartVillage') : (post.location || t('community.defaultLocation'))}</span>{post.category && post.category !== '일반' && (<><span>·</span><span className="text-[#00843D]">{categoryLabel(post.category)}</span></>)}
                              </div>
                            </div>
                          </div>
                          {canDelete && (
                            <div className="flex items-center gap-0.5 shrink-0">
                              <button onClick={() => handleStartEditPost(post)} title={t('community.editPost')} className="text-[#65676b]/50 hover:text-[#00843D] hover:bg-emerald-50 rounded-full p-1.5 transition-colors"><Pencil size={14} /></button>
                              <button onClick={() => handleDeletePost(post.id)} title={t('community.deletePost')} className="text-[#65676b]/50 hover:text-red-500 hover:bg-red-50 rounded-full p-1.5 transition-colors"><Trash2 size={14} /></button>
                            </div>
                          )}
                        </div>

                        {/* Text Block */}
                        <div className="px-4 pb-3 text-[13.5px] font-medium leading-relaxed text-[#1c1e21] whitespace-pre-wrap break-words select-text">
                          {isEditing ? (
                            <div className="flex flex-col gap-2">
                              <textarea
                                autoFocus
                                value={editText}
                                onChange={(e) => setEditText(e.target.value)}
                                placeholder={t('community.editPlaceholder')}
                                className="w-full bg-[#f0f2f5] border border-[#e4e6eb] focus:border-[#00843D] outline-none rounded-xl p-3 text-[13.5px] font-bold resize-none h-28 transition-all text-[#1c1e21]"
                              />
                              <div className="flex items-center justify-end gap-2">
                                <button type="button" disabled={isSavingEdit} onClick={handleCancelEditPost} className="text-[#65676b] hover:text-[#1c1e21] disabled:opacity-50 font-extrabold text-[11px] px-3 py-1.5">{t('community.write.cancel')}</button>
                                <button type="button" disabled={!editText.trim() || isSavingEdit} onClick={() => handleSaveEditPost(post.id)} className="bg-[#00843D] disabled:bg-[#e4e6eb] disabled:text-[#65676b] text-white text-[11px] font-black px-4 py-1.5 rounded-lg shadow-sm flex items-center gap-1 active:scale-95 transition-all h-[31px]">{isSavingEdit ? <><Loader2 size={10} className="animate-spin" />{t('community.saving')}</> : t('community.saveEdit')}</button>
                              </div>
                            </div>
                          ) : post.content}

                          {/* AI SMART TRANSLATION BOX: Dynamic Insertion below content */}
                          {!isEditing && translatedTexts[post.id] && (
                            <div className="mt-3 p-3.5 bg-emerald-50/40 border-l-4 border-[#00843D] rounded-r-xl text-[12.5px] font-semibold text-slate-800 shadow-sm border border-black/5 animate-fadeIn">
                               <div className="text-[10px] text-[#00843D] font-black tracking-tight mb-1.5 flex items-center gap-1">
                                  <Sparkles size={11} className="animate-pulse" />
                                  {t('community.aiTranslation')}
                               </div>
                               <div className="whitespace-pre-wrap leading-relaxed">{translatedTexts[post.id]}</div>
                            </div>
                          )}
                        </div>

                        {/* Image Attachment */}
                        {post.image && (<div className="w-full border-y border-[#f0f2f5] bg-[#f8f9fa] overflow-hidden flex justify-center max-h-[480px]"><img src={post.image} alt="Post media" className="w-full h-auto object-cover block" /></div>)}
                        
                        <div className="px-4 py-3 flex flex-wrap items-center gap-x-5 gap-y-3 border-t border-[#f0f2f5] text-[12.5px] font-bold text-[#65676b]">
                          <div className="flex items-center gap-5 shrink-0">
                            <button 
                              onClick={() => !post.id.startsWith('mock') && handleLikePost(post.id)} 
                              className={`flex items-center gap-1.5 min-h-[44px] min-w-[44px] justify-center px-2 -my-2 hover:text-red-500 transition-colors ${post.id.startsWith('mock') ? 'cursor-default opacity-80' : ''} ${userLikedPosts.has(post.id) ? 'text-red-500' : ''}`}
                            >
                              <Heart size={14} className={userLikedPosts.has(post.id) ? "fill-red-500 text-red-500" : ""} />
                              <span>{post.likes || 0}</span>
                            </button>
                            <button 
                              onClick={() => handleToggleComments(post.id)}
                              className={`flex items-center gap-1.5 min-h-[44px] min-w-[44px] justify-center px-2 -my-2 hover:text-[#00843D] transition-colors ${expandedComments[post.id] ? 'text-[#00843D]' : ''}`}
                            >
                              <MessageCircle size={14} className={expandedComments[post.id] ? "fill-[#00843D]/10" : ""} />
                              <span>{commentsMap[post.id]?.length || 0}</span>
                            </button>
                            <button onClick={() => handleShare(post.id)} className="flex items-center gap-1 min-h-[44px] min-w-[44px] justify-center px-2 -my-2 hover:text-[#00843D] transition-colors"><Share2 size={13} /><span className="text-[11px]">{copiedId === post.id ? t('community.copied') : t('community.share')}</span></button>
                          </div>

                          {/* 🔥 SMART TRANSLATION UI (Bottom Right Alignment) */}
                          <div className="ml-auto flex items-center gap-1.5 bg-[#f8f9fa] border border-[#e4e6eb] rounded-xl px-2 py-1 shrink-0 group-hover/post:border-[#00843D]/30 transition-colors">
                             <Languages size={13} className={`${isCurrentlyTranslating ? 'animate-spin text-[#00843D]' : 'text-[#65676b]'}`} />
                             
                             <select
                               value={selectedLang}
                               onChange={(e) => handleTargetLanguageChange(post.id, e.target.value)}
                               className="bg-transparent border-none outline-none text-[11px] font-extrabold text-[#65676b] cursor-pointer max-w-[110px] min-h-[44px] text-ellipsis overflow-hidden focus:text-[#00843D]"
                             >
                               {SUPPORTED_LANGUAGES.map((l) => (
                                 <option key={l.code} value={l.code}>{t(`community.lang.${l.code}`)}</option>
                               ))}
                             </select>

                             <button
                               disabled={isCurrentlyTranslating}
                               onClick={() => handleTranslatePost(post.id, post.content)}
                               className="bg-white hover:bg-[#00843D] hover:text-white disabled:bg-slate-100 text-[#00843D] text-[11px] font-black px-3 min-h-[44px] rounded-lg shadow-sm border border-slate-200 hover:border-[#00843D] active:scale-95 transition-all flex items-center gap-1 shrink-0"
                             >
                               {isCurrentlyTranslating ? (
                                  <>
                                    <Loader2 size={10} className="animate-spin" /> {t('community.translating')}
                                  </>
                               ) : (
                                  <>{t('community.translate')}</>
                               )}
                             </button>
                          </div>
                        </div>

                        {/* Comments Section */}
                        {expandedComments[post.id] && (
                          <div className="px-4 pb-4 border-t border-[#f0f2f5] bg-[#f8f9fa]/50 animate-fadeIn">
                            <div className="flex flex-col gap-3 pt-3">
                              {/* Comment List */}
                              <div className="flex flex-col gap-2.5 max-h-[300px] overflow-y-auto pr-1">
                                {commentsMap[post.id]?.map((comment) => (
                                  <div key={comment.id} className="flex gap-2.5 group/comment">
                                    <img 
                                      src={comment.photoURL || `https://ui-avatars.com/api/?name=${encodeURIComponent(comment.displayName || 'User')}`} 
                                      className={`w-7 h-7 rounded-full object-cover shrink-0 shadow-sm border border-black/5 ${
                                        comment.uid ? 'cursor-pointer hover:opacity-80' : ''
                                      }`} 
                                      alt="" 
                                      onClick={() => {
                                        if (comment.uid) {
                                          handleSelectUser(comment.uid);
                                        }
                                      }}
                                    />
                                    <div className="flex-1">
                                      <div className="bg-white border border-black/5 rounded-2xl px-3 py-2 shadow-sm relative">
                                        <div className="flex items-center justify-between gap-2 mb-0.5">
                                          <span 
                                            className={`font-bold text-[11.5px] text-[#1c1e21] ${
                                              comment.uid ? 'cursor-pointer hover:underline hover:text-saemaul-green' : ''
                                            }`}
                                            onClick={() => {
                                              if (comment.uid) {
                                                handleSelectUser(comment.uid);
                                              }
                                            }}
                                          >
                                            {nameLabel(comment.displayName)}
                                          </span>
                                          <span className="text-[9px] font-bold text-[#65676b]">{formatTime(comment.timestamp)}</span>
                                        </div>
                                        <p className="text-[12px] font-medium text-[#1c1e21] leading-relaxed break-words">{comment.content}</p>
                                        
                                        {(user && (user.uid === comment.uid || isAdmin)) && (
                                          <button 
                                            onClick={() => handleDeleteComment(comment.id)}
                                            className="absolute -right-2 -top-2 opacity-0 group-hover/comment:opacity-100 bg-white border border-black/5 rounded-full p-1 text-[#65676b] hover:text-red-500 transition-all shadow-sm"
                                          >
                                            <Trash2 size={10} />
                                          </button>
                                        )}
                                      </div>
                                    </div>
                                  </div>
                                ))}
                                {(!commentsMap[post.id] || commentsMap[post.id].length === 0) && (
                                  <p className="text-center py-4 text-[11.5px] font-bold text-[#65676b]">{t('community.comments.first')}</p>
                                )}
                              </div>

                              {/* Comment Input */}
                              {user ? (
                                <form onSubmit={(e) => handleSubmitComment(e, post.id)} className="flex items-center gap-2 mt-1">
                                  <img src={user.photoURL || 'https://ui-avatars.com/api/?name=User'} alt="" className="w-7 h-7 rounded-full border border-[#00843D]/20" />
                                  <div className="flex-1 relative">
                                    <input 
                                      type="text"
                                      value={commentTexts[post.id] || ''}
                                      onChange={(e) => setCommentTexts(prev => ({ ...prev, [post.id]: e.target.value }))}
                                      placeholder={t('community.comments.placeholder')}
                                      className="w-full bg-white border border-[#e4e6eb] focus:border-[#00843D] outline-none rounded-full px-4 py-1.5 text-[12px] font-bold pr-10 transition-all"
                                    />
                                    <button 
                                      type="submit"
                                      disabled={!commentTexts[post.id]?.trim() || isSubmittingComment}
                                      className="absolute right-2 top-1/2 -translate-y-1/2 text-[#00843D] disabled:text-[#65676b] transition-colors"
                                    >
                                      {isSubmittingComment ? <Loader2 size={14} className="animate-spin" /> : <Send size={14} />}
                                    </button>
                                  </div>
                                </form>
                              ) : (
                                <div className="text-center py-2 bg-white border border-dashed border-[#e4e6eb] rounded-xl">
                                  <button onClick={handleGoogleLogin} className="text-[11px] font-black text-[#00843D] hover:underline">{t('community.comments.loginPrompt')}</button>
                                </div>
                              )}
                            </div>
                          </div>
                        )}
                      </article>
                    );
                  })}
                </div>
              </>
            )}

            {/* MY PAGE TAB VIEW */}
            {activeTab === 'mypage' && (
              <div className="flex flex-col gap-5 animate-fadeIn">
                <div className="flex flex-col gap-1 pb-1 border-b border-[#e4e6eb]">
                  <h2 className="text-2xl font-black text-[#1c1e21] tracking-tight flex items-center gap-2">{t('community.mypage.title')}</h2>
                  <p className="text-[#65676b] text-[12px] font-bold">{t('community.mypage.sub')}</p>
                </div>
                {!user ? (
                  <div className="bg-white border border-black/5 rounded-2xl shadow-[0_8px_32px_rgba(0,0,0,0.05)] p-10 text-center flex flex-col items-center justify-center gap-4">
                     <div className="w-14 h-14 rounded-full bg-slate-50 border border-dashed flex items-center justify-center text-slate-400 shadow-inner"><Lock size={24} /></div>
                     <h3 className="font-bold text-slate-800 text-base">{t('community.mypage.loginRequired')}</h3>
                     <button onClick={handleGoogleLogin} className="bg-[#00843D] text-white font-black text-xs py-2.5 px-6 rounded-full hover:bg-[#006b31] transition-all">{t('community.mypage.loginSignup')}</button>
                  </div>
                ) : (
                  <div className="flex flex-col gap-6">
                    <div className="bg-gradient-to-r from-slate-900 to-slate-800 rounded-2xl p-6 shadow-xl text-white flex flex-col md:flex-row items-center gap-6 relative overflow-hidden">
                       <div className="absolute -top-10 -right-10 w-32 h-32 bg-[#00843D]/30 rounded-full blur-2xl" />
                       <img src={user.photoURL || 'https://ui-avatars.com/api/?name=User'} alt="Avatar" className="w-20 h-20 rounded-full border-4 border-white/10 object-cover shrink-0 z-10 shadow-md" />
                       <div className="flex-1 text-center md:text-left z-10">
                          <div className="flex flex-col md:flex-row items-center gap-2">
                             <h3 className="text-xl font-black tracking-tight">{t('community.mypage.honorific', { name: user.displayName })}</h3>
                             {isAdmin && <span className="text-[9px] font-black uppercase bg-red-500 px-2 py-0.5 rounded border border-red-400">{t('community.adminChief')}</span>}
                          </div>
                          <p className="text-[12px] text-slate-400 font-bold mt-1 truncate">{user.email}</p>
                           <button 
                             onClick={() => setIsGupanjangOpen(true)} 
                             className="mt-3 px-4 py-2 bg-emerald-650 hover:bg-emerald-700 text-white rounded-xl text-xs font-black transition-all flex items-center gap-1 cursor-pointer shadow-md inline-flex border border-emerald-500/20"
                           >
                             {t('community.gupanjangGo')}
                           </button>
                       </div>
                       <div className="flex items-center gap-4 z-10 border-t md:border-t-0 md:border-l border-white/10 pt-4 md:pt-0 md:pl-6 shrink-0">
                          <div className="text-center"><div className="text-2xl font-black text-[#FFCD00]">{t('community.mypage.attendanceUnit', { count: myAttendances.length })}</div><div className="text-[10px] font-black text-slate-400 uppercase">{t('community.mypage.totalAttendance')}</div></div>
                          <div className="w-px h-8 bg-white/10 mx-2" />
                          <div className="text-center"><div className="text-2xl font-black text-[#FFCD00]">{t('community.mypage.postUnit', { count: myPosts.length })}</div><div className="text-[10px] font-black text-slate-400 uppercase">{t('community.mypage.postsWritten')}</div></div>
                       </div>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                       <div className="bg-white rounded-2xl border border-black/5 shadow-md p-5 flex flex-col gap-4">
                          <h4 className="font-bold text-[14px] text-[#1c1e21] pb-2 border-b border-[#f0f2f5] flex items-center gap-2"><Calendar size={16} className="text-[#00843D]" />{t('community.mypage.attendanceTimeline')}</h4>
                          <div className="flex flex-col gap-2 overflow-y-auto max-h-[360px] pr-1">
                             {myAttendances.length > 0 ? (myAttendances.map((att) => (
                                   <div key={att.id} className="flex items-center justify-between bg-[#f8f9fa] border border-black/5 rounded-xl p-3.5 text-[12.5px] hover:bg-[#f0f2f5]/50 transition-colors">
                                      <div className="flex items-center gap-2.5">
                                         <div className="w-7 h-7 rounded-full bg-[#00843D]/10 flex items-center justify-center text-[#00843D] shadow-inner"><CheckCircle2 size={14} /></div>
                                         <div><span className="font-bold text-[#1c1e21] block leading-none mb-1">{t('community.mypage.checkin')}</span><span className="text-[10px] text-[#65676b] font-bold">{att.dateString}</span></div>
                                      </div>
                                      <span className="text-[11px] font-extrabold text-[#00843D] bg-[#00843D]/5 px-2 py-1 rounded-lg">{formatTime(att.timestamp)}</span>
                                   </div>
                                ))) : (<div className="py-8 text-center text-slate-400 font-bold text-[12px] border border-dashed rounded-xl">{t('community.mypage.noRecords')}</div>)}
                          </div>
                       </div>
                       <div className="bg-white rounded-2xl border border-black/5 shadow-md p-5 flex flex-col gap-4">
                          <h4 className="font-bold text-[14px] text-[#1c1e21] pb-2 border-b border-[#f0f2f5] flex items-center gap-2"><Briefcase size={16} className="text-[#00843D]" />{t('community.mypage.myPosts')}</h4>
                          <div className="flex flex-col gap-2.5 overflow-y-auto max-h-[360px] pr-1">
                             {myPosts.length > 0 ? (myPosts.map((post) => (
                                   <div key={post.id} className="bg-[#f8f9fa] border border-black/5 rounded-xl p-3.5 hover:bg-[#f0f2f5]/50 transition-all flex flex-col gap-2 relative group">
                                      <div className="flex items-center justify-between"><span className="text-[10px] bg-[#00843D]/10 text-[#00843D] px-2 py-0.5 rounded-full font-extrabold">{categoryLabel(post.category || '일반')}</span><span className="text-[10px] font-bold text-[#65676b]">{formatTime(post.timestamp)}</span></div>
                                      <p className="text-[12.5px] font-medium text-[#1c1e21] leading-relaxed line-clamp-2 whitespace-pre-wrap">{post.content}</p>
                                      <div className="flex items-center justify-between border-t border-[#e4e6eb]/50 pt-2 mt-1"><span className="text-[10px] font-bold text-[#65676b] flex items-center gap-1"><Heart size={10} /> {t('community.mypage.likesUnit', { count: post.likes || 0 })}</span><span className="flex items-center gap-2"><button onClick={() => { setFeedFilter(null); setActiveTab('feed'); handleStartEditPost(post); }} title={t('community.editPost')} className="text-slate-400 hover:text-[#00843D] transition-colors"><Pencil size={12} /></button><button onClick={() => handleDeletePost(post.id)} title={t('community.deletePost')} className="text-slate-400 hover:text-red-500 transition-colors"><Trash2 size={12} /></button></span></div>
                                   </div>
                                ))) : (<div className="py-8 text-center text-slate-400 font-bold text-[12px] border border-dashed rounded-xl">{t('community.mypage.noPosts')}</div>)}
                          </div>
                       </div>
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* BOARD TAB — SDG 1~17 프로젝트 게시판 */}
            {activeTab === 'board' && (
              <div className="flex flex-col gap-5 animate-fadeIn">
                <div className="flex flex-col gap-1 pb-1 border-b border-[#e4e6eb]">
                  <h2 className="text-2xl font-black text-[#1c1e21] tracking-tight flex items-center gap-2">{t('community.board.title')}</h2>
                  <p className="text-[#65676b] text-[12px] font-bold">{t('community.board.sub')}</p>
                </div>
                <div className="flex flex-col gap-2">
                  {sdgGoals.map((goal) => (
                    <div key={goal.num} className="bg-white rounded-2xl border border-black/5 shadow-sm overflow-hidden">
                      <button
                        onClick={() => setSelectedSDGGoal(selectedSDGGoal?.num === goal.num ? null : goal)}
                        className="w-full flex items-center gap-3 px-5 py-4 text-left hover:bg-[#f7f8fa] transition-colors"
                      >
                        <span
                          className="w-8 h-8 rounded-lg flex items-center justify-center text-white text-[11px] font-black shrink-0"
                          style={{ backgroundColor: goal.color }}
                        >
                          {goal.num}
                        </span>
                        <span className="text-base">{goal.emoji}</span>
                        <div className="flex-1 min-w-0">
                          <span className="font-black text-[14px] text-[#1c1e21] block leading-tight">{sdgName(goal)}</span>
                          <span className="text-[10px] text-[#65676b] font-bold truncate block">{isEn ? goal.nameKo : goal.nameEn}</span>
                        </div>
                        <span className={`text-[10px] font-black transition-transform duration-200 ${selectedSDGGoal?.num === goal.num ? 'rotate-90' : ''}`} style={{ color: goal.color }}>▶</span>
                      </button>
                      {selectedSDGGoal?.num === goal.num && (
                        <div className="px-5 pb-5 flex flex-col gap-3 border-t border-[#f0f2f5]" style={{ borderLeftColor: goal.color, borderLeftWidth: '4px' }}>
                          <p className="text-[12.5px] text-[#65676b] font-semibold leading-relaxed pt-3">{sdgDesc(goal)}</p>
                          <div className="flex flex-col gap-1.5">
                            {sdgTargets(goal).map((target, ti) => (
                              <div key={ti} className="flex items-start gap-2 text-[12px] font-bold text-[#1c1e21]">
                                <span className="mt-0.5 w-5 h-5 rounded-full flex items-center justify-center text-white text-[9px] font-black shrink-0" style={{ backgroundColor: goal.color }}>{ti + 1}</span>
                                <span className="leading-snug">{target}</span>
                              </div>
                            ))}
                          </div>
                          <button
                            onClick={() => { setFeedFilter(`SDG ${goal.num}`); setActiveTab('feed'); }}
                            className="mt-1 self-start flex items-center gap-1.5 text-[11px] font-black px-3 py-1.5 rounded-lg text-white transition-all hover:opacity-90"
                            style={{ backgroundColor: goal.color }}
                          >
                            <MessageSquare size={11} /> {t('community.board.relatedPosts')}
                          </button>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* TRAVEL TAB */}
            {activeTab === 'travel' && (
              <div className="flex flex-col gap-5 animate-fadeIn">
                <div className="flex flex-col gap-1 pb-1 border-b border-[#e4e6eb] relative">
                  <div>
                    <h2 className="text-2xl font-black text-[#1c1e21] tracking-tight flex items-center gap-2">{t('community.travel.title')}</h2>
                    <p className="text-[#65676b] text-[12px] font-bold">{t('community.travel.sub')}</p>
                  </div>
                  {searchQuery && (
                    <button 
                      onClick={() => setSearchQuery('')}
                      className="absolute right-0 bottom-1 text-xs font-black text-slate-400 hover:text-red-500 border border-slate-200 hover:border-red-200 rounded-lg px-2.5 py-1.5 transition-colors"
                    >
                      {t('community.travel.resetSearch')}
                    </button>
                  )}
                </div>

                {isAdmin && (
                  <div className="bg-white border border-[#e4e6eb] rounded-2xl p-4 shadow-sm flex flex-col gap-3">
                    <button
                      onClick={() => { if (showDestinationForm) resetDestinationForm(); else setShowDestinationForm(true); }}
                      className="self-start flex items-center gap-1.5 text-xs font-black px-3 py-2 rounded-lg bg-[#00843D] text-white hover:opacity-90 transition-opacity"
                    >
                      <PlusCircle size={13} /> {showDestinationForm ? t('community.travel.addCancel') : t('community.travel.add')}
                    </button>
                    {showDestinationForm && (
                      <form onSubmit={handleSaveDestination} className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
                        <input value={destinationForm.title} onChange={e => setDestinationForm({ ...destinationForm, title: e.target.value })} placeholder={t('community.travel.namePlaceholder')} className="border border-[#e4e6eb] rounded-lg px-3 py-2 text-sm font-semibold outline-none focus:border-[#00843D]" />
                        <input value={destinationForm.region} onChange={e => setDestinationForm({ ...destinationForm, region: e.target.value })} placeholder={t('community.travel.regionPlaceholder')} className="border border-[#e4e6eb] rounded-lg px-3 py-2 text-sm font-semibold outline-none focus:border-[#00843D]" />
                        <input value={destinationForm.tag} onChange={e => setDestinationForm({ ...destinationForm, tag: e.target.value })} placeholder={t('community.travel.tagPlaceholder')} className="border border-[#e4e6eb] rounded-lg px-3 py-2 text-sm font-semibold outline-none focus:border-[#00843D]" />
                        <input value={destinationForm.image} onChange={e => setDestinationForm({ ...destinationForm, image: e.target.value })} placeholder={t('community.travel.imagePlaceholder')} className="border border-[#e4e6eb] rounded-lg px-3 py-2 text-sm font-semibold outline-none focus:border-[#00843D]" />
                        <input value={destinationForm.officialUrl} onChange={e => setDestinationForm({ ...destinationForm, officialUrl: e.target.value })} placeholder={t('community.travel.sitePlaceholder')} className="border border-[#e4e6eb] rounded-lg px-3 py-2 text-sm font-semibold outline-none focus:border-[#00843D] md:col-span-2" />
                        <textarea value={destinationForm.desc} onChange={e => setDestinationForm({ ...destinationForm, desc: e.target.value })} placeholder={t('community.travel.descPlaceholder')} rows={3} className="border border-[#e4e6eb] rounded-lg px-3 py-2 text-sm font-semibold outline-none focus:border-[#00843D] md:col-span-2" />
                        <button type="submit" disabled={isSavingDestination} className="md:col-span-2 flex items-center justify-center gap-1.5 text-xs font-black px-3 py-2.5 rounded-lg bg-[#00843D] text-white hover:opacity-90 transition-opacity disabled:opacity-50">
                          {isSavingDestination ? <Loader2 size={13} className="animate-spin" /> : null}
                          {editingDestinationId ? t('community.travel.saveEdit') : t('community.travel.submit')}
                        </button>
                      </form>
                    )}
                  </div>
                )}

                {searchQuery && (
                  <div className="text-[12.5px] font-bold text-[#1c1e21] bg-white border border-[#e4e6eb] p-3 rounded-xl shadow-sm">
                    🔍 &quot;<span className="text-[#00843D]">{searchQuery}</span>&quot; {t('community.travel.searchResults', { count: filteredDestinations.length })}
                  </div>
                )}

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                  {filteredDestinations.map(dest => {
                    const isBookmarked = bookmarkedDestinations.has(dest.id);
                    return (
                      <div key={dest.id} className="bg-white rounded-2xl overflow-hidden shadow-[0_8px_32px_rgba(0,0,0,0.05)] border border-black/5 hover:translate-y-[-4px] transition-all flex flex-col group h-full">
                        <div className="h-44 overflow-hidden relative bg-[#eee] shrink-0">
                          {dest.image ? (
                            <img src={dest.image} alt="" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-[2s]" />
                          ) : (
                            <div className="w-full h-full bg-gradient-to-br from-[#00843D] to-[#005c2b] flex items-center justify-center text-white/90">
                              <MapPin size={40} />
                            </div>
                          )}
                          <span className="absolute top-3 left-3 bg-black/70 text-white text-[10px] font-black px-3 py-1 rounded-full">{destField(dest, 'region')} · {destField(dest, 'tag')}</span>
                          <button 
                            onClick={() => toggleBookmark(dest.id)}
                            className="absolute top-3 right-3 bg-white/90 backdrop-blur-sm border border-black/5 p-2 rounded-full shadow hover:bg-white text-[#65676b] hover:text-[#00843D] transition-colors"
                            title={isBookmarked ? t('community.travel.unsave') : t('community.travel.save')}
                          >
                            <Bookmark size={14} className={isBookmarked ? "fill-[#00843D] text-[#00843D]" : ""} />
                          </button>
                        </div>
                        <div className="p-5 flex flex-col gap-2 flex-1 justify-between">
                          <div>
                            <h3 className="text-base font-bold text-[#1c1e21] group-hover:text-[#00843D] transition-colors">{destField(dest, 'title')}</h3>
                            <p className="text-[12px] text-[#65676b] leading-relaxed font-semibold mt-1 line-clamp-3">{destField(dest, 'desc')}</p>
                          </div>
                          <div className="flex items-center justify-between pt-3 mt-4 border-t border-[#f0f2f5]">
                            <button
                              onClick={() => handleLikeDestination(dest)}
                              className="flex items-center gap-1 text-[11px] font-bold text-[#65676b] hover:text-red-500 transition-colors"
                              title={userLikedDestinations.has(dest.id) ? t('community.travel.unlike') : t('community.travel.like')}
                            >
                              <Heart size={12} className={userLikedDestinations.has(dest.id) ? 'text-red-500 fill-red-500' : 'text-red-400'} />
                              <span>{t('community.travel.likesUnit', { count: dest.likes || 0 })}</span>
                            </button>
                            <div className="flex items-center gap-2.5">
                              {isAdmin && !dest.isFallback && (
                                <>
                                  <button onClick={() => handleEditDestination(dest)} className="flex items-center gap-0.5 text-[11px] font-black text-slate-400 hover:text-[#00843D] transition-colors" title={t('community.travel.editTitle')}>
                                    <Pencil size={11} /> {t('community.travel.edit')}
                                  </button>
                                  <button onClick={() => handleDeleteDestination(dest)} className="flex items-center gap-0.5 text-[11px] font-black text-slate-400 hover:text-red-500 transition-colors" title={t('community.travel.deleteTitle')}>
                                    <Trash2 size={11} /> {t('community.travel.delete')}
                                  </button>
                                </>
                              )}
                              <button
                                onClick={() => {
                                  if (dest.officialUrl) {
                                    window.open(dest.officialUrl, '_blank');
                                  } else {
                                    alert(t('community.travel.noOfficialSite'));
                                  }
                                }}
                                className="flex items-center gap-1 text-xs font-black text-[#00843D] hover:underline"
                              >
                                <span>{t('community.travel.officialSite')}</span> <ArrowRight size={13} />
                              </button>
                            </div>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                  {filteredDestinations.length === 0 && (
                    <div className="col-span-full py-16 bg-white border border-dashed rounded-2xl text-center flex flex-col items-center gap-2">
                      <span className="text-2xl">🔍</span>
                      <p className="font-bold text-[#1c1e21] text-sm">{t('community.travel.noResults', { query: searchQuery })}</p>
                      <button onClick={() => setSearchQuery('')} className="text-xs font-black text-[#00843D] hover:underline mt-2">{t('community.travel.viewAll')}</button>
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* TALK TAB */}
            {activeTab === 'talk' && (
              <div className="flex flex-col gap-5 animate-fadeIn">
                <div className="flex flex-col gap-1 pb-1 border-b border-[#e4e6eb]">
                  <h2 className="text-2xl font-black text-[#1c1e21] tracking-tight flex items-center gap-2">{t('community.talk.title')}</h2>
                  <p className="text-[#65676b] text-[12px] font-bold">{t('community.talk.sub')}</p>
                </div>

                {/* ── 토론 주제 목록 (Firestore) ── */}
                <div className="flex flex-col gap-3">
                  <div className="flex items-center justify-between">
                    <h3 className="text-base font-black text-[#1c1e21]">{t('community.talk.topics')}</h3>
                    <button
                      onClick={() => user ? setShowTalkModal(true) : handleGoogleLogin()}
                      className="bg-[#00843D] hover:bg-[#006b31] text-white text-[12px] font-black px-4 py-2 rounded-xl transition-all active:scale-95 flex items-center gap-1.5"
                    >
                      <PlusCircle size={14} /> {t('community.talk.newTopic')}
                    </button>
                  </div>
                  {discussions.length === 0 && (
                    <div className="py-12 bg-white border border-dashed border-[#e4e6eb] rounded-2xl text-center flex flex-col items-center gap-2">
                      <span className="text-3xl">💬</span>
                      <p className="font-black text-[#1c1e21] text-sm">{t('community.talk.empty')}</p>
                      <p className="text-[12px] text-[#65676b] font-bold">{t('community.talk.emptySub')}</p>
                    </div>
                  )}
                  {discussions.map((talk) => {
                    const myVote = myDiscussionVotes[talk.id];
                    const agree = talk.agreeCount || 0;
                    const disagree = talk.disagreeCount || 0;
                    const total = agree + disagree;
                    return (
                      <div key={talk.id} className="bg-white rounded-2xl border border-[#e4e6eb] shadow-sm p-4 flex flex-col gap-3">
                        <div className="flex items-start justify-between gap-3">
                          <div className="min-w-0">
                            <div className="flex items-center gap-2 flex-wrap">
                              <span className="text-[10px] font-black bg-[#00843D]/10 text-[#00843D] px-2 py-0.5 rounded-full">{talkCategoryLabel(talk.category || '기타')}</span>
                              <span className="text-[10px] font-black bg-amber-50 text-amber-600 px-2 py-0.5 rounded-full">{statusLabel(talk.status || '진행중')}</span>
                            </div>
                            <p className="font-black text-[14px] text-[#1c1e21] mt-1.5 leading-snug">{talk.title}</p>
                            <p className="text-[11px] text-[#65676b] font-bold mt-1">{nameLabel(talk.author || '익명 주민')} · {talk.date || ''} · {t('community.talk.participants', { count: talk.participants || 0 })}</p>
                          </div>
                          {(isAdmin || (user && user.uid === talk.uid)) && (
                            <button onClick={() => handleDeleteDiscussion(talk)} className="p-1.5 text-red-500 hover:bg-red-50 rounded-lg shrink-0" title={t('community.talk.deleteTitle')}>
                              <Trash2 size={14} />
                            </button>
                          )}
                        </div>
                        {total > 0 && (
                          <div className="flex h-2 rounded-full overflow-hidden bg-[#f0f2f5]">
                            <div className="bg-[#00843D]" style={{ width: `${(agree / total) * 100}%` }} />
                            <div className="bg-red-400" style={{ width: `${(disagree / total) * 100}%` }} />
                          </div>
                        )}
                        <div className="flex gap-2">
                          <button
                            onClick={() => handleDiscussionVote(talk, 'agree')}
                            className={`flex-1 py-2 rounded-xl text-[12px] font-black transition-all active:scale-95 ${myVote === 'agree' ? 'bg-[#00843D] text-white' : 'bg-[#00843D]/10 text-[#00843D] hover:bg-[#00843D]/20'}`}
                          >
                            {t('community.talk.agree', { count: agree })}
                          </button>
                          <button
                            onClick={() => handleDiscussionVote(talk, 'disagree')}
                            className={`flex-1 py-2 rounded-xl text-[12px] font-black transition-all active:scale-95 ${myVote === 'disagree' ? 'bg-red-500 text-white' : 'bg-red-50 text-red-500 hover:bg-red-100'}`}
                          >
                            {t('community.talk.disagree', { count: disagree })}
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* ── 과거 날짜 아카이브 ── */}
                {isArchiving && (
                  <div className="flex items-center gap-2 text-[12px] font-bold text-[#65676b] bg-amber-50 border border-amber-200 rounded-xl px-4 py-3">
                    <Loader2 size={14} className="animate-spin text-amber-500" />
                    {t('community.talk.archiving')}
                  </div>
                )}

                {chatArchives.length > 0 && (
                  <div className="flex flex-col gap-2">
                    <div className="text-[11px] font-black text-[#65676b] uppercase tracking-wider px-1">{t('community.talk.pastRecords')}</div>
                    {chatArchives.map((archive) => {
                      const isOpen = expandedArchives[archive.id];
                      return (
                        <div key={archive.id} className="bg-white rounded-2xl border border-[#e4e6eb] shadow-sm overflow-hidden">
                          <div className="w-full flex items-center gap-3 px-4 py-3.5 hover:bg-[#f7f8fa] transition-colors">
                            <button
                              onClick={() => setExpandedArchives(prev => ({ ...prev, [archive.id]: !prev[archive.id] }))}
                              className="flex-1 min-w-0 flex items-center gap-3 text-left"
                            >
                              <span className="text-base">📅</span>
                              <span className="flex-1 min-w-0">
                                <span className="font-black text-[13px] text-[#1c1e21]">{archive.date ? t('community.talk.archiveDate', { date: new Date(archive.date + 'T00:00:00').toLocaleDateString(locale, { year: 'numeric', month: 'long', day: 'numeric' }) }) : archive.label}</span>
                                <span className="text-[10px] text-[#65676b] font-bold block">{t('community.talk.messagesUnit', { count: archive.messageCount })}</span>
                              </span>
                              <span className={`text-[10px] font-black text-[#00843D] transition-transform duration-200 ${isOpen ? 'rotate-90' : ''}`}>▶</span>
                            </button>
                            {isAdmin && (
                              <button
                                onClick={() => handleDeleteArchive(archive.id)}
                                className="p-1.5 text-red-500 hover:bg-red-50 rounded-lg transition-colors shrink-0 flex items-center justify-center"
                                title={t('community.talk.deleteArchive')}
                              >
                                <Trash2 size={14} />
                              </button>
                            )}
                          </div>
                          {isOpen && (
                            <div className="border-t border-[#f0f2f5]">
                              {/* AI 요약 */}
                              <div className="mx-4 mt-4 mb-3 bg-gradient-to-r from-[#00843D]/5 to-emerald-50 border border-[#00843D]/15 rounded-xl p-4">
                                <div className="flex items-center gap-2 mb-2">
                                  <span className="text-sm">🤖</span>
                                  <span className="text-[10px] font-black text-[#00843D] uppercase tracking-wider">{t('community.talk.aiSummary')}</span>
                                </div>
                                <p className="text-[12.5px] text-[#1c1e21] font-semibold leading-relaxed">{archive.summary}</p>
                              </div>
                              {/* 메시지 목록 */}
                              <div className="flex flex-col gap-2 bg-[#f7f8fa] mx-4 mb-4 rounded-xl p-3 max-h-[240px] overflow-y-auto">
                                {(archive.messages || []).map((msg, idx) => (
                                  <div key={idx} className="flex gap-2 items-start group relative">
                                    <div className="w-6 h-6 rounded-full bg-[#00843D]/10 flex items-center justify-center text-[10px] font-black text-[#00843D] shrink-0">
                                      {msg.photoURL ? <img src={msg.photoURL} alt="" className="w-full h-full object-cover rounded-full" /> : (msg.displayName?.[0] || '?')}
                                    </div>
                                    <div className="flex-1 min-w-0 pr-6">
                                      <div className="flex items-baseline gap-1.5">
                                        <span className="text-[10px] font-black text-[#65676b]">{nameLabel(msg.displayName)}</span>
                                        <span className="text-[9px] text-[#bcc0c4]">{msg.time}</span>
                                      </div>
                                      <p className="text-[12px] font-medium text-[#1c1e21] break-words leading-snug">{msg.text}</p>
                                    </div>
                                    {isAdmin && (
                                      <button
                                        onClick={() => handleDeleteArchivedMessage(archive.id, idx)}
                                        className="absolute right-1 top-1 hidden group-hover:flex w-4 h-4 bg-red-100 hover:bg-red-500 text-red-600 hover:text-white rounded-full items-center justify-center text-[8px] transition-colors shadow-sm"
                                        title={t('community.talk.deleteMessage')}
                                      >✕</button>
                                    )}
                                  </div>
                                ))}
                              </div>
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                )}

                {/* ── 오늘의 실시간 채팅방 ── */}
                <div className="flex flex-col gap-3">
                  <div className="flex items-center gap-2 pb-2 border-b border-[#e4e6eb]">
                    <span className="text-base">🟢</span>
                    <h3 className="text-base font-black text-[#1c1e21]">{t('community.talk.liveChat')}</h3>
                    <span className="text-[10px] bg-emerald-100 text-[#00843D] px-2 py-0.5 rounded-full font-black ml-auto">LIVE</span>
                  </div>
                  <div
                    className="flex flex-col gap-2 bg-[#f7f8fa] rounded-2xl border border-[#e4e6eb] p-4 overflow-y-auto"
                    style={{ height: '340px' }}
                  >
                    {liveChatMessages.length === 0 && (
                      <div className="flex-1 flex flex-col items-center justify-center text-[#65676b] text-[12px] font-bold gap-2 py-10">
                        <span className="text-3xl">💬</span>
                        <p>{t('community.talk.firstMessage')}</p>
                      </div>
                    )}
                    {liveChatMessages.map((msg) => {
                      const isMe = user && msg.uid === user.uid;
                      return (
                        <div key={msg.id} className={`flex gap-2 items-end ${isMe ? 'flex-row-reverse' : 'flex-row'}`}>
                          {!isMe && (
                            <div className="w-7 h-7 rounded-full overflow-hidden shrink-0 bg-[#00843D]/10 flex items-center justify-center text-[11px] font-black text-[#00843D]">
                              {msg.photoURL ? <img src={msg.photoURL} alt="" className="w-full h-full object-cover" /> : (msg.displayName?.[0] || '?')}
                            </div>
                          )}
                          <div className={`flex flex-col gap-0.5 max-w-[70%] ${isMe ? 'items-end' : 'items-start'}`}>
                            {!isMe && <span className="text-[10px] font-black text-[#65676b] px-1">{nameLabel(msg.displayName)}</span>}
                            <div className={`relative group px-3 py-2 rounded-2xl text-[13px] font-medium leading-snug break-words shadow-sm ${
                              isMe ? 'bg-[#00843D] text-white rounded-tr-sm' : 'bg-white text-[#1c1e21] border border-[#e4e6eb] rounded-tl-sm'
                            }`}>
                              {msg.text}
                              {(isMe || isAdmin) && (
                                <button
                                  onClick={() => handleDeleteLiveChat(msg.id)}
                                  className="absolute -top-1.5 -right-1.5 hidden group-hover:flex w-5 h-5 bg-red-500 text-white rounded-full items-center justify-center text-[9px] shadow"
                                  title={t('community.talk.delete')}
                                >✕</button>
                              )}
                            </div>
                            <span className="text-[9px] text-[#bcc0c4] px-1">
                              {msg.createdAt?.toDate ? msg.createdAt.toDate().toLocaleTimeString(locale, { hour: '2-digit', minute: '2-digit', hour12: false }) : ''}
                            </span>
                          </div>
                        </div>
                      );
                    })}
                    <div ref={chatBottomRef} />
                  </div>
                  {user ? (
                    <div className="flex gap-2">
                      <input
                        type="text"
                        value={liveChatInput}
                        onChange={(e) => setLiveChatInput(e.target.value)}
                        onKeyDown={(e) => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); handleSendLiveChat(); } }}
                        placeholder={t('community.talk.inputPlaceholder')}
                        maxLength={300}
                        className="flex-1 border border-[#e4e6eb] rounded-xl px-4 py-2.5 text-[13px] font-medium bg-white focus:outline-none focus:border-[#00843D] transition-colors"
                      />
                      <button
                        onClick={handleSendLiveChat}
                        disabled={!liveChatInput.trim() || isSendingChat}
                        className="bg-[#00843D] disabled:bg-slate-300 text-white px-4 py-2.5 rounded-xl font-black text-[12px] transition-all hover:bg-[#006b31] flex items-center gap-1.5 shrink-0"
                      >
                        <Send size={14} /> {t('community.talk.send')}
                      </button>
                    </div>
                  ) : (
                    <button
                      onClick={handleGoogleLogin}
                      className="w-full py-3 rounded-xl bg-[#00843D]/10 text-[#00843D] font-black text-[13px] hover:bg-[#00843D]/20 transition-colors border border-[#00843D]/20"
                    >
                      {t('community.talk.loginJoin')}
                    </button>
                  )}
                </div>
              </div>
            )}
          </main>

          {/* 3. RIGHT SIDEBAR */}
          <aside className="hidden lg:flex flex-col gap-5">


            <div className="bg-white rounded-2xl border border-black/5 p-5 shadow-[0_8px_32px_rgba(0,0,0,0.05)]">
              <div className="flex items-center gap-2 text-[#1c1e21] mb-3 pb-2 border-b border-[#f0f2f5]">
                 <Sparkles size={14} className="text-[#00843D]" /><span className="text-[12px] font-extrabold tracking-tight">{t('community.rules.title')}</span>
              </div>
              <ul className="space-y-2 text-[11.5px] font-bold text-[#65676b] leading-relaxed">
                <li className="flex gap-1.5"><span className="text-[#00843D]">•</span> {t('community.rules.r1')}</li>
                <li className="flex gap-1.5"><span className="text-[#00843D]">•</span> {t('community.rules.r2')}</li>
                <li className="flex gap-1.5"><span className="text-[#00843D]">•</span> {t('community.rules.r3')}</li>
              </ul>
            </div>
          </aside>

        </div>
      </div>

      {/* SDGs DETAIL MODAL */}
      {selectedSDGGoal && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fadeIn">
          <div className="bg-white rounded-3xl w-full max-w-lg overflow-hidden shadow-2xl animate-scaleUp">
            <div className="px-6 py-5 flex items-center justify-between text-white" style={{ backgroundColor: selectedSDGGoal.color }}>
              <div className="flex items-center gap-2.5">
                <span className="text-2xl">{selectedSDGGoal.emoji}</span>
                <div>
                  <h3 className="font-black text-[16px] leading-tight">SDG {selectedSDGGoal.num} - {sdgName(selectedSDGGoal)}</h3>
                  <span className="text-[10px] opacity-90 font-extrabold">{isEn ? selectedSDGGoal.nameKo : selectedSDGGoal.nameEn}</span>
                </div>
              </div>
              <button 
                onClick={() => setSelectedSDGGoal(null)} 
                className="hover:bg-white/20 p-1.5 rounded-full transition-colors"
              >
                <XCircle size={20} />
              </button>
            </div>
            <div className="p-6 flex flex-col gap-5">
              <div>
                <h4 className="text-[12px] font-black text-slate-400 uppercase tracking-wider mb-1.5">{t('community.board.goalDesc')}</h4>
                <p className="text-[13.5px] font-bold text-slate-800 leading-relaxed">{sdgDesc(selectedSDGGoal)}</p>
              </div>

              <div>
                <h4 className="text-[12px] font-black text-slate-400 uppercase tracking-wider mb-2">{t('community.board.targets')}</h4>
                <div className="flex flex-col gap-2.5 bg-slate-50 border border-black/5 rounded-2xl p-4 max-h-[220px] overflow-y-auto pr-1">
                  {sdgTargets(selectedSDGGoal).map((target, idx) => (
                    <div key={idx} className="flex gap-2.5 items-start text-[12.5px] font-bold text-slate-700 leading-relaxed">
                      <span className="w-5 h-5 rounded-full shrink-0 flex items-center justify-center text-[10px] font-black text-white" style={{ backgroundColor: selectedSDGGoal.color }}>
                        {idx + 1}
                      </span>
                      <span>{target}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex gap-3 mt-2 border-t border-[#f0f2f5] pt-4">
                <button
                  onClick={() => {
                    setFeedFilter(`SDG ${selectedSDGGoal.num}`);
                    setActiveTab('feed');
                    setSelectedSDGGoal(null);
                  }}
                  className="flex-1 text-white font-black text-[12px] py-3 rounded-xl transition-all shadow text-center hover:brightness-95 active:scale-95 flex items-center justify-center gap-1.5"
                  style={{ backgroundColor: selectedSDGGoal.color }}
                >
                  {t('community.board.relatedCount', { count: getPostCountForSDG(selectedSDGGoal.num) })}
                </button>
                <button
                  onClick={() => setSelectedSDGGoal(null)}
                  className="bg-[#f0f2f5] hover:bg-[#e4e6eb] text-[#65676b] font-black text-[12px] px-6 py-3 rounded-xl transition-all"
                >
                  {t('community.board.close')}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* NEW TALK MODAL */}
      {showTalkModal && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fadeIn">
          <div className="bg-white rounded-3xl w-full max-w-md overflow-hidden shadow-2xl animate-scaleUp">
            <div className="bg-[#00843D] px-6 py-4 flex items-center justify-between text-white">
              <h3 className="font-black text-lg">{t('community.talkModal.title')}</h3>
              <button onClick={() => setShowTalkModal(false)} className="hover:bg-white/20 p-1 rounded-full transition-colors"><XCircle size={20} /></button>
            </div>
            <form onSubmit={handleSubmitTalk} className="p-6 flex flex-col gap-5">
              <div className="flex flex-col gap-2">
                <label className="text-xs font-black text-[#65676b] uppercase">{t('community.talkModal.category')}</label>
                <select 
                  value={newTalkCategory}
                  onChange={(e) => setNewTalkCategory(e.target.value)}
                  className="bg-[#f8f9fa] border border-[#e4e6eb] rounded-xl px-4 py-3 text-sm font-bold outline-none focus:border-[#00843D] transition-all"
                >
                  <option value="기술혁신">{t('community.talkModal.catTech')}</option>
                  <option value="환경보호">{t('community.talkModal.catEnv')}</option>
                  <option value="세대통합">{t('community.talkModal.catGen')}</option>
                  <option value="교육복지">{t('community.talkModal.catEdu')}</option>
                  <option value="기타">{t('community.talkModal.catOther')}</option>
                </select>
              </div>
              <div className="flex flex-col gap-2">
                <label className="text-xs font-black text-[#65676b] uppercase">{t('community.talkModal.topicTitle')}</label>
                <input 
                  type="text"
                  placeholder={t('community.talkModal.titlePlaceholder')}
                  value={newTalkTitle}
                  onChange={(e) => setNewTalkTitle(e.target.value)}
                  className="bg-[#f8f9fa] border border-[#e4e6eb] rounded-xl px-4 py-3 text-sm font-bold outline-none focus:border-[#00843D] transition-all"
                  required
                />
              </div>
              <p className="text-[11px] text-[#65676b] font-medium leading-relaxed bg-slate-50 p-3 rounded-xl border border-black/5">
                {t('community.talkModal.note')}
              </p>
              <button 
                type="submit" 
                disabled={isSubmittingTalk || !newTalkTitle.trim()}
                className="w-full bg-[#00843D] text-white font-black py-4 rounded-2xl shadow-lg hover:bg-[#006b31] transition-all active:scale-95 disabled:bg-slate-300 flex items-center justify-center gap-2"
              >
                {isSubmittingTalk ? <Loader2 size={18} className="animate-spin" /> : t('community.talkModal.submit')}
              </button>
            </form>
          </div>
        </div>
      )}

      {/* 4. MODALS FOR COMMUNITY FEATURES */}
      <UserListModal 
        isOpen={isUserListOpen} 
        onClose={() => setIsUserListOpen(false)} 
        currentUser={user} 
        onSelectUser={handleSelectUserFromList} 
      />
      <UserProfileModal 
        isOpen={!!selectedUserUid} 
        onClose={() => setSelectedUserUid(null)} 
        targetUid={selectedUserUid} 
        currentUser={user} 
        currentUserData={currentUserData} 
        onChangeUser={setSelectedUserUid}
      />
      <GupanjangModal 
        isOpen={isGupanjangOpen} 
        onClose={() => setIsGupanjangOpen(false)} 
        currentUser={user} 
        currentUserData={currentUserData} 
      />
      <AuthModal 
        isOpen={isAuthOpen} 
        onClose={() => setIsAuthOpen(false)} 
      />

      {/* Attendance Success Celebration Modal */}
      {showAttendanceModal && attendanceResult && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-fadeIn">
          <div className="relative w-full max-w-sm bg-white rounded-3xl shadow-2xl overflow-hidden border border-slate-100 p-8 text-center animate-scaleUp">
            <div className="w-20 h-20 mx-auto bg-amber-500/10 text-amber-500 rounded-full flex items-center justify-center mb-6 border border-amber-500/20">
              <span className="text-4xl">☀️</span>
            </div>
            <h3 className="text-2xl font-black text-slate-800 mb-3">
              {t('community.attendanceModal.title')}
            </h3>
            <p className="text-slate-500 text-sm font-medium leading-relaxed mb-6">
              {t('community.attendanceModal.sub')}
            </p>
            <div className="bg-slate-50 rounded-2xl p-4 border border-slate-100 flex flex-col gap-2 mb-6">
              <div className="flex justify-between items-center text-sm">
                <span className="text-slate-400 font-bold">{t('community.attendanceModal.basePoints')}</span>
                <span className="text-[#00843D] font-black font-mono">+{attendanceResult.pointsEarned} P</span>
              </div>
              <div className="flex justify-between items-center text-sm border-t border-slate-100 pt-2">
                <span className="text-slate-400 font-bold">{t('community.attendanceModal.streak')}</span>
                <span className="text-slate-700 font-black font-mono">{t('community.attendanceModal.streakUnit', { count: attendanceResult.consecutiveDays })}</span>
              </div>
            </div>
            {attendanceResult.unlockedTitles && attendanceResult.unlockedTitles.length > 0 && (
              <div className="mb-6 p-3 bg-indigo-50 border border-indigo-100 rounded-2xl text-left flex items-start gap-2.5 animate-bounce">
                <span className="text-lg">🎉</span>
                <div>
                  <p className="text-indigo-600 font-black text-xs">{t('community.attendanceModal.newTitle')}</p>
                  <p className="text-indigo-700 font-bold text-xs mt-0.5">{titlesLabel(attendanceResult.unlockedTitles)}</p>
                </div>
              </div>
            )}
            <button
              onClick={() => setShowAttendanceModal(false)}
              className="w-full bg-[#00843D] hover:bg-[#006b31] text-white font-black py-3.5 rounded-2xl transition-all shadow-md active:scale-95 cursor-pointer text-sm"
            >
              {t('community.attendanceModal.enter')}
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Community;
