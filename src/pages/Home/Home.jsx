import React from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { ArrowRight, ArrowUpRight, Play } from 'lucide-react';

// 메인페이지: 미술관·잡지 편집 스타일.
// 그라데이션 카드 대신 큰 세리프 타이포, 얇은 괘선, 번호 목차, 도판 캡션으로 구성한다.
const Home = ({ onWatchVideo }) => {
  const { t, i18n } = useTranslation();
  const isKo = i18n.language === 'ko';

  const index = [
    { no: '01', title: t('features.card3.title'), desc: t('features.card3.desc'), to: '/chatbot' },
    { no: '02', title: t('features.card2.title'), desc: t('features.card2.desc'), to: '/community' },
    { no: '03', title: t('features.card1.title'), desc: t('features.card1.desc'), to: '/saemaul-test' },
    { no: '04', title: t('features.card4.title'), desc: t('features.card4.desc'), to: '/hub' },
  ];

  const partners = [
    { name: t('app.partners.dept'), url: 'https://intdev.yu.ac.kr/intdev/index.do' },
    { name: t('app.partners.psps'), url: 'https://www.yu.ac.kr/pspsk/index.do' },
    { name: t('app.partners.unesco'), url: 'https://unesco.or.kr/%EC%83%88%EB%A7%88%EC%9A%B4%EB%8F%99-%EA%B8%B0%EB%A1%9D%EB%AC%BC/' },
    { name: t('app.partners.foundation'), url: 'https://www.smuf.or.kr/' },
    { name: t('app.partners.center'), url: 'https://www.saemaul.or.kr/home/?mode=main' },
  ];

  return (
    <div className="bg-[#faf8f3] text-stone-900">
      {/* ── 표지 ─────────────────────────────── */}
      <section className="mx-auto max-w-6xl px-6 pt-36 pb-20 sm:pt-44 lg:pt-52">
        <div className="flex items-baseline justify-between border-b border-stone-900 pb-4 text-[11px] font-semibold uppercase tracking-[0.3em] text-stone-500">
          <span>Saemaul Undong · SDGs</span>
          <span className="hidden sm:inline">Yeungnam University</span>
        </div>

        <div className="grid gap-14 pt-14 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-7">
            <p className="mb-8 text-sm font-medium text-saemaul-green">{t('hero.badge')}</p>
            <h1 className="font-serif-display text-[2.6rem] font-medium leading-[1.15] tracking-tight break-keep sm:text-6xl lg:text-[4.4rem]">
              {t('hero.title1')}
              <br />
              <span className="text-saemaul-green">{t('hero.title2')}</span>
            </h1>
            <p className="mt-10 max-w-xl text-base leading-loose text-stone-600 break-keep sm:text-lg">
              {t('hero.subtitle')}
            </p>
            <div className="mt-12 flex flex-wrap items-center gap-x-8 gap-y-4">
              <Link
                to="/hub"
                className="inline-flex items-center gap-2 bg-stone-900 px-7 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-saemaul-green"
              >
                {t('hero.cta_start')}
                <ArrowRight size={16} />
              </Link>
              <button
                onClick={onWatchVideo}
                className="inline-flex items-center gap-2 border-b border-stone-900 pb-1 text-sm font-semibold transition-colors hover:border-saemaul-green hover:text-saemaul-green"
              >
                <Play size={14} className="fill-current" />
                {t('hero.cta_demo')}
              </button>
            </div>
          </div>

          <figure className="lg:col-span-5 lg:pt-3">
            <div className="border border-stone-300 bg-white p-3">
              <img
                src="/assets/national-sm-map.png"
                alt={isKo ? '한국에서 세계로 이어지는 새마을운동 협력 지도' : 'Map of Saemaul cooperation spreading from Korea to the world'}
                className="aspect-[4/3] w-full object-cover grayscale-[35%] sepia-[18%]"
              />
            </div>
            <figcaption className="mt-3 flex justify-between text-xs text-stone-500">
              <span>{isKo ? '도판 1. 새마을운동의 세계 확산' : 'Plate 1. The global spread of Saemaul Undong'}</span>
              <span>1970 —</span>
            </figcaption>
          </figure>
        </div>
      </section>

      {/* ── 목차 ─────────────────────────────── */}
      <section className="mx-auto max-w-6xl px-6 pb-28">
        <div className="grid gap-10 border-t border-stone-300 pt-14 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="text-[11px] font-semibold uppercase tracking-[0.3em] text-stone-500">Contents</p>
            <h2 className="font-serif-display mt-4 text-3xl font-medium leading-snug break-keep sm:text-4xl">
              {t('features.title')}
            </h2>
            <p className="mt-5 max-w-sm text-sm leading-loose text-stone-600 break-keep">
              {t('features.subtitle')}
            </p>
          </div>

          <ol className="lg:col-span-8">
            {index.map((item) => (
              <li key={item.no} className="border-t border-stone-300 last:border-b">
                <Link to={item.to} className="group grid grid-cols-[3rem_1fr_auto] items-baseline gap-4 py-7 sm:grid-cols-[4.5rem_1fr_auto] sm:gap-6">
                  <span className="font-serif-display text-lg text-stone-400 transition-colors group-hover:text-saemaul-green">
                    {item.no}
                  </span>
                  <span>
                    <span className="font-serif-display block text-2xl font-medium break-keep transition-colors group-hover:text-saemaul-green sm:text-[1.7rem]">
                      {item.title}
                    </span>
                    <span className="mt-2 block max-w-xl text-sm leading-relaxed text-stone-600 break-keep">
                      {item.desc}
                    </span>
                  </span>
                  <span className="hidden items-center gap-1 text-xs font-semibold uppercase tracking-widest text-stone-500 transition-colors group-hover:text-saemaul-green sm:inline-flex">
                    {t('features.learn_more')}
                    <ArrowUpRight size={14} />
                  </span>
                </Link>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ── 의견 ─────────────────────────────── */}
      <section className="border-t border-stone-300">
        <div className="mx-auto grid max-w-6xl gap-8 px-6 py-20 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <p className="text-[11px] font-semibold uppercase tracking-[0.3em] text-stone-500">Feedback</p>
            <h2 className="font-serif-display mt-4 text-3xl font-medium leading-snug break-keep sm:text-4xl">
              {t('app.feedbackBanner.title')}
            </h2>
            <p className="mt-4 max-w-xl text-sm leading-loose text-stone-600 break-keep">
              {t('app.feedbackBanner.desc')}
            </p>
          </div>
          <div className="lg:col-span-4 lg:text-right">
            <Link
              to="/feedback"
              className="inline-flex items-center gap-2 border border-stone-900 px-7 py-3.5 text-sm font-semibold transition-colors hover:bg-stone-900 hover:text-white"
            >
              {t('app.feedbackBanner.cta')}
              <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* ── 협력 기관 (판권면) ────────────────── */}
      <section className="border-t border-stone-300 bg-white/60">
        <div className="mx-auto max-w-6xl px-6 py-14">
          <p className="text-[11px] font-semibold uppercase tracking-[0.3em] text-stone-500">
            Partnerships &amp; Cooperation
          </p>
          <ul className="mt-6 flex flex-wrap gap-x-10 gap-y-3">
            {partners.map((partner) => (
              <li key={partner.url}>
                <a
                  href={partner.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-serif-display text-base text-stone-600 transition-colors hover:text-saemaul-green"
                >
                  {partner.name}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </div>
  );
};

export default Home;
