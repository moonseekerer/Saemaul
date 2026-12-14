import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { ArrowRight, ArrowUpRight, Play } from 'lucide-react';

// 메인페이지: 반 고흐 미술관 벤치마킹 개편.
// 한 화면에 하나의 메시지, 섹션마다 배경색으로 장을 나눈다.
// 표지(크림) → 01 새댕이(짙은 초록) → 02 마을회관(연두)
// → 03 성향 진단(크림) → 04 지식 허브(흙색) → 협력 기관(어두운 배경).
// 스크롤하면 장면 단위로 넘어가는 스냅 + 등장 전환을 유지한다.
const Home = ({ onWatchVideo }) => {
  const { t, i18n } = useTranslation();
  const isKo = i18n.language === 'ko';
  const rootRef = useRef(null);
  const [activeScene, setActiveScene] = useState(0);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return undefined;

    // 메인에서만 섹션 스냅을 켠다. 다른 페이지 스크롤에는 영향이 없다.
    document.documentElement.classList.add('home-snap');

    const revealEls = root.querySelectorAll('[data-reveal]');
    const scenes = root.querySelectorAll('[data-scene]');

    if (!('IntersectionObserver' in window)) {
      revealEls.forEach((el) => el.classList.add('is-visible'));
      return () => document.documentElement.classList.remove('home-snap');
    }

    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.16, rootMargin: '0px 0px -6% 0px' },
    );
    revealEls.forEach((el) => revealObserver.observe(el));

    const sceneObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveScene(Number(entry.target.dataset.scene));
          }
        });
      },
      { threshold: 0.45 },
    );
    scenes.forEach((el) => sceneObserver.observe(el));

    return () => {
      revealObserver.disconnect();
      sceneObserver.disconnect();
      document.documentElement.classList.remove('home-snap');
    };
  }, []);

  const scrollToScene = (idx) => {
    rootRef.current
      ?.querySelector(`[data-scene="${idx}"]`)
      ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  // 기능 4개: 각자 한 장면씩, 큰 이미지 하나와 밑줄 링크 하나.
  const chapters = [
    {
      no: '01',
      title: t('features.card3.title'),
      desc: t('features.card3.desc'),
      to: '/chatbot',
      img: '/mascot.png',
      imgAlt: isKo ? '새댕이 마스코트' : 'Saedaeng-i, the mascot',
      imgClass: 'object-contain',
      sectionClass: 'bg-[#1d4d2b] text-white',
      eyebrowClass: 'text-white/60',
      descClass: 'text-white/80',
      linkClass: 'border-white hover:border-[#b7d99a] hover:text-[#b7d99a]',
      flip: false,
    },
    {
      no: '02',
      title: t('features.card2.title'),
      desc: t('features.card2.desc'),
      to: '/community',
      img: '/cheongdo_park.png',
      imgAlt: isKo ? '청도 새마을운동 발상지 기념공원' : 'Cheongdo Saemaul Undong Memorial Park',
      imgClass: 'object-cover',
      sectionClass: 'bg-[#dcebc8] text-stone-900',
      eyebrowClass: 'text-stone-500',
      descClass: 'text-stone-600',
      linkClass: 'border-stone-900 hover:border-saemaul-green hover:text-saemaul-green',
      flip: true,
    },
    {
      no: '03',
      title: t('features.card1.title'),
      desc: t('features.card1.desc'),
      to: '/saemaul-test',
      img: '/assets/quest_diligence_1.png',
      imgAlt: isKo ? '근면 퀘스트 일러스트' : 'Diligence quest illustration',
      imgClass: 'object-cover',
      sectionClass: 'bg-[#faf8f3] text-stone-900',
      eyebrowClass: 'text-stone-500',
      descClass: 'text-stone-600',
      linkClass: 'border-stone-900 hover:border-saemaul-green hover:text-saemaul-green',
      flip: false,
    },
    {
      no: '04',
      title: t('features.card4.title'),
      desc: t('features.card4.desc'),
      to: '/hub',
      imgs: [
        { src: '/images/glory_cover.png', alt: isKo ? '영광의 발자취 표지' : 'Cover of Traces of Glory' },
        { src: '/images/10years_cover.png', alt: isKo ? '새마을운동 10년사 표지' : 'Cover of Saemaul Undong 10 Years History' },
      ],
      sectionClass: 'bg-[#e3d3b8] text-stone-900',
      eyebrowClass: 'text-stone-500',
      descClass: 'text-stone-700',
      linkClass: 'border-stone-900 hover:border-saemaul-green hover:text-saemaul-green',
      flip: true,
    },
  ];

  const partners = [
    { name: t('app.partners.dept'), url: 'https://intdev.yu.ac.kr/intdev/index.do' },
    { name: t('app.partners.psps'), url: 'https://www.yu.ac.kr/pspsk/index.do' },
    { name: t('app.partners.unesco'), url: 'https://unesco.or.kr/%EC%83%88%EB%A7%88%EC%9A%B4%EB%8F%99-%EA%B8%B0%EB%A1%9D%EB%AC%BC/' },
    { name: t('app.partners.foundation'), url: 'https://www.smuf.or.kr/' },
    { name: t('app.partners.center'), url: 'https://www.saemaul.or.kr/home/?mode=main' },
  ];

  const sceneLabels = isKo
    ? ['표지', '새댕이', '마을회관', '성향 진단', '지식 허브', '의견과 협력 기관']
    : ['Cover', 'Saedaeng-i', 'Village Hall', 'Leadership test', 'Knowledge hub', 'Feedback and partnerships'];

  return (
    <div ref={rootRef} className="bg-[#faf8f3] text-stone-900">
      {/* 장면 표시 점 (넓은 화면에서만) */}
      <div className="fixed right-7 top-1/2 z-40 hidden -translate-y-1/2 flex-col items-center gap-3 xl:flex">
        {sceneLabels.map((label, idx) => (
          <button
            key={label}
            type="button"
            onClick={() => scrollToScene(idx)}
            aria-label={label}
            aria-current={activeScene === idx ? 'true' : undefined}
            className={`rounded-full transition-all duration-500 ${
              activeScene === idx
                ? 'h-8 w-[3px] bg-saemaul-green'
                : 'h-[3px] w-[3px] bg-stone-400 hover:bg-stone-700'
            }`}
          />
        ))}
      </div>

      {/* ── 장면 1. 표지 (크림) ─────────────────────────────── */}
      <section data-scene="0" className="home-scene flex min-h-svh flex-col justify-center bg-[#faf8f3]">
        <div className="mx-auto w-full max-w-6xl px-6 pb-16 pt-32 sm:pt-36 lg:pb-10 lg:pt-28">
          <div data-reveal className="flex items-baseline justify-between border-b border-stone-900 pb-4 text-[11px] font-semibold uppercase tracking-[0.35em] text-stone-500">
            <span className="font-display-latin">Saemaul Undong · SDGs</span>
            <span className="font-display-latin hidden sm:inline">Yeungnam University</span>
          </div>

          <div className="pt-12 lg:pt-14">
            <p data-reveal className="font-display-latin mb-6 text-[1.65rem] italic leading-none text-saemaul-green sm:text-3xl">
              Towards a Safer and Happier World
            </p>
            <h1 data-reveal style={{ '--reveal-delay': '120ms' }} className="font-serif-display text-[2.7rem] font-semibold leading-[1.12] tracking-[-0.02em] break-keep sm:text-6xl lg:text-[4.7rem]">
              {t('hero.title1')}
              <br />
              <span className="text-saemaul-green">{t('hero.title2')}</span>
            </h1>
            <p data-reveal style={{ '--reveal-delay': '240ms' }} className="mt-10 max-w-xl text-base leading-[1.95] text-stone-600 break-keep sm:text-lg">
              {t('hero.subtitle')}
            </p>
            <div data-reveal style={{ '--reveal-delay': '340ms' }} className="mt-12 flex flex-wrap items-center gap-x-8 gap-y-4">
              <Link
                to="/hub"
                className="inline-flex items-center gap-2 rounded-full bg-stone-900 px-7 py-3.5 text-sm font-semibold tracking-wide text-white transition-colors hover:bg-saemaul-green"
              >
                {t('hero.cta_start')}
                <ArrowRight size={16} />
              </Link>
              <button
                onClick={onWatchVideo}
                className="inline-flex items-center gap-2 border-b-2 border-stone-900 pb-1 text-sm font-semibold tracking-wide transition-colors hover:border-saemaul-green hover:text-saemaul-green"
              >
                <Play size={14} className="fill-current" />
                {t('hero.cta_demo')}
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* ── 장면 2~5. 기능별 장 ─────────────────────────────── */}
      {chapters.map((chapter, idx) => (
        <section
          key={chapter.no}
          data-scene={idx + 1}
          className={`home-scene flex min-h-svh flex-col justify-center ${chapter.sectionClass}`}
        >
          <div className="mx-auto grid w-full max-w-6xl items-center gap-12 px-6 py-24 lg:grid-cols-12 lg:gap-10 lg:py-16">
            <div className={`lg:col-span-6 ${chapter.flip ? 'lg:order-2' : ''}`}>
              <p data-reveal className={`font-display-latin text-[11px] font-semibold uppercase tracking-[0.35em] ${chapter.eyebrowClass}`}>
                {chapter.no}
              </p>
              <h2 data-reveal style={{ '--reveal-delay': '90ms' }} className="font-serif-display mt-5 text-4xl font-semibold leading-[1.2] tracking-[-0.01em] break-keep sm:text-5xl lg:text-[3.4rem]">
                {chapter.title}
              </h2>
              <p data-reveal style={{ '--reveal-delay': '180ms' }} className={`mt-7 max-w-md text-base leading-[1.95] break-keep ${chapter.descClass}`}>
                {chapter.desc}
              </p>
              <div data-reveal style={{ '--reveal-delay': '270ms' }} className="mt-10">
                <Link
                  to={chapter.to}
                  className={`inline-flex items-center gap-2 border-b-2 pb-1 text-sm font-semibold tracking-wide transition-colors ${chapter.linkClass}`}
                >
                  {t('features.learn_more')}
                  <ArrowUpRight size={15} />
                </Link>
              </div>
            </div>
            <div data-reveal style={{ '--reveal-delay': '160ms' }} className={`lg:col-span-6 ${chapter.flip ? 'lg:order-1' : ''}`}>
              {chapter.imgs ? (
                <div className="grid grid-cols-2 gap-4 sm:gap-6">
                  {chapter.imgs.map((image) => (
                    <img
                      key={image.src}
                      src={image.src}
                      alt={image.alt}
                      loading="lazy"
                      className="aspect-[3/4] w-full bg-white object-contain p-2 shadow-sm sm:p-3"
                    />
                  ))}
                </div>
              ) : (
                <img
                  src={chapter.img}
                  alt={chapter.imgAlt}
                  loading="lazy"
                  className={`aspect-[4/3] w-full ${chapter.imgClass}`}
                />
              )}
            </div>
          </div>
        </section>
      ))}

      {/* ── 장면 6. 의견 + 협력 기관 (어두운 배경) ─────────────── */}
      <section data-scene="5" className="home-scene flex min-h-svh flex-col justify-center bg-[#1c1917] text-white">
        <div className="mx-auto w-full max-w-6xl px-6 py-24 lg:py-16">
          <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-8">
              <p data-reveal className="font-display-latin text-[11px] font-semibold uppercase tracking-[0.35em] text-white/50">Feedback</p>
              <h2 data-reveal style={{ '--reveal-delay': '90ms' }} className="font-serif-display mt-5 text-3xl font-semibold leading-snug tracking-[-0.01em] break-keep sm:text-[2.6rem] sm:leading-[1.25]">
                {t('app.feedbackBanner.title')}
              </h2>
              <p data-reveal style={{ '--reveal-delay': '180ms' }} className="mt-5 max-w-xl text-sm leading-[1.95] text-white/70 break-keep">
                {t('app.feedbackBanner.desc')}
              </p>
            </div>
            <div data-reveal style={{ '--reveal-delay': '240ms' }} className="lg:col-span-4 lg:text-right">
              <Link
                to="/feedback"
                className="inline-flex items-center gap-2 rounded-full border border-white px-7 py-3.5 text-sm font-semibold tracking-wide transition-colors hover:bg-white hover:text-stone-900"
              >
                {t('app.feedbackBanner.cta')}
                <ArrowRight size={16} />
              </Link>
            </div>
          </div>

          <div data-reveal style={{ '--reveal-delay': '160ms' }} className="mt-24 border-t border-white/20 pt-12">
            <p className="font-display-latin text-[11px] font-semibold uppercase tracking-[0.35em] text-white/50">
              Partnerships &amp; Cooperation
            </p>
            <ul className="mt-7 flex flex-wrap gap-x-10 gap-y-3">
              {partners.map((partner) => (
                <li key={partner.url}>
                  <a
                    href={partner.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-serif-display text-lg text-white/70 transition-colors hover:text-white"
                  >
                    {partner.name}
                  </a>
                </li>
              ))}
            </ul>
            <p className="font-display-latin mt-14 text-xl italic text-white/40">
              Towards a Safer and Happier World
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
