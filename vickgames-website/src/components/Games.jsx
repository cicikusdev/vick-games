import { useState, useEffect, useRef } from 'react';
import { useLanguage } from '../context/LanguageContext';
import splitGearArt from '../assets/splitgear-capsule-header.jpg';
import beatABooArt from '../assets/beataboo-capsule-header.png';
import scrapItArt from '../assets/scrapit-feature-graphic.png';
import ideaArt from '../assets/abscinema.png';
import './Games.css';

// Every visible text is a key under `games` in translations.js.
const gamesData = [
  {
    id: 4,
    title: 'SplitGear',
    genreKey: 'genreCombatRacer',
    descKey: 'splitgearDesc',
    statusKey: 'statusComingSoon',
    ctaKey: 'wishlistSteam',
    tagKeys: ['tagRacing', 'tagCarBuilding', 'tagOnlineCoop'],
    image: splitGearArt,
    imageAspect: '920 / 430',
    color: '#ff5a1f',
    url: 'https://store.steampowered.com/app/5661540/SplitGear/',
  },
  {
    id: 1,
    title: 'Beat A Boo!',
    genreKey: 'genreCoop',
    descKey: 'game1Desc',
    statusKey: 'statusDemoOut',
    ctaKey: 'playDemo',
    tagKeys: ['tagAction', 'tagRhythm', 'tagMultiplayer'],
    image: beatABooArt,
    imageAspect: '920 / 430',
    trailerId: 'eWQwN8-ZinE',
    color: '#9954e2ff',
    url: 'https://store.steampowered.com/app/4537500/Beat_A_Boo/',
  },
  {
    id: 2,
    title: 'ScrapIt!',
    genreKey: 'genreTycoon',
    descKey: 'scrapitDesc',
    statusKey: 'statusOutNow',
    ctaKey: 'getOnPlay',
    tagKeys: ['tagTycoon', 'tagVillage', 'tagPixel'],
    image: scrapItArt,
    imageAspect: '1024 / 500',
    trailerId: 'G4JcFqbOOOs',
    color: '#ff9f1c',
    url: 'https://play.google.com/store/apps/details?id=com.vickgames.scrapit',
  },
  {
    id: 3,
    titleKey: 'game2Title',
    genreKey: 'genreIdea',
    descKey: 'game2Desc',
    statusKey: 'statusInDev',
    ctaKey: 'comingSoonBtn',
    tagKeys: ['genreIdea', 'statusInDev'],
    image: ideaArt,
    color: '#39ff14',
    url: null,
  },
];

function Games() {
  const { t } = useLanguage();
  const [activeGame, setActiveGame] = useState(0);
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('games--visible');
          }
        });
      },
      { threshold: 0.1 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  const titleOf = (game) => game.title ?? t('games', game.titleKey);
  const game = gamesData[activeGame];

  return (
    <section id="games" className="games" ref={sectionRef}>
      <div className="games__container">
        {/* Header */}
        <div className="games__header">
          <span className="games__label">{t('games', 'label')}</span>
          <h2 className="games__title">
            {t('games', 'title1')} <span className="games__title-accent">{t('games', 'title2')}</span>
          </h2>
          <p className="games__subtitle">
            {t('games', 'subtitle')}
          </p>
        </div>

        {/* Game Showcase */}
        <div className="games__showcase">
          {/* Game Cards Selector */}
          <div className="games__selector">
            {gamesData.map((g, index) => (
              <button
                key={g.id}
                id={`game-select-${g.id}`}
                className={`games__selector-item ${activeGame === index ? 'games__selector-item--active' : ''}`}
                onClick={() => setActiveGame(index)}
                style={{ '--game-color': g.color }}
              >
                <span className="games__selector-number">{String(index + 1).padStart(2, '0')}</span>
                <div className="games__selector-info">
                  <span className="games__selector-title">{titleOf(g)}</span>
                  <span className="games__selector-genre">{t('games', g.genreKey)}</span>
                </div>
                <span className="games__selector-arrow">→</span>
              </button>
            ))}
          </div>

          {/* Active Game Display */}
          <div className="games__display" key={activeGame}>
            <div
              className={`games__display-image-wrapper ${game.imageAspect ? 'games__display-image-wrapper--capsule' : ''}`}
              style={game.imageAspect ? { aspectRatio: game.imageAspect, height: 'auto' } : undefined}
            >
              <img
                src={game.image}
                alt={titleOf(game)}
                className="games__display-image"
              />
              <div className="games__display-overlay"></div>
              <span
                className="games__display-status"
                style={{ background: game.color }}
              >
                {t('games', game.statusKey)}
              </span>
            </div>

            <div className="games__display-info">
              <div className="games__display-genre-badge" style={{ borderColor: game.color, color: game.color }}>
                {t('games', game.genreKey)}
              </div>
              <h3 className="games__display-title">{titleOf(game)}</h3>
              <p className="games__display-desc">{t('games', game.descKey)}</p>

              <div className="games__display-tags">
                {game.tagKeys.map((key) => (
                  <span key={key} className="games__display-tag" style={{ borderColor: game.color }}>
                    {t('games', key)}
                  </span>
                ))}
              </div>

              {game.url ? (
                <a
                  href={game.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="games__display-btn"
                  style={{ background: game.color }}
                >
                  {t('games', game.ctaKey)}
                </a>
              ) : (
                <button
                  className="games__display-btn games__display-btn--disabled"
                  style={{ background: game.color, opacity: 0.5, cursor: 'not-allowed' }}
                  disabled
                >
                  {t('games', game.ctaKey)}
                </button>
              )}

              {game.trailerId && (
                <div className="games__trailer" style={{ '--game-color': game.color }}>
                  <span className="games__trailer-label">▶ {t('games', 'trailerLabel')}</span>
                  <div className="games__trailer-frame">
                    <iframe
                      src={`https://www.youtube-nocookie.com/embed/${game.trailerId}?rel=0`}
                      title={`${titleOf(game)} – ${t('games', 'trailerLabel')}`}
                      loading="lazy"
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                      referrerPolicy="strict-origin-when-cross-origin"
                      allowFullScreen
                    ></iframe>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Decorative */}
      <div className="games__comic-strip">
        <div className="games__strip-panel"></div>
        <div className="games__strip-panel"></div>
        <div className="games__strip-panel"></div>
        <div className="games__strip-panel"></div>
        <div className="games__strip-panel"></div>
      </div>

      <div className="games__border-bottom"></div>
    </section>
  );
}

export default Games;
