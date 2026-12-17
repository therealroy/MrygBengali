import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { useLive } from '../../hooks/queries';
import { useNow } from '../../hooks/useNow';
import { bnCompact, currentShowIndex, toBn } from '../../utils/bn';
import { liveTvUrl } from '../../utils/urls';
import VideoPlayer from '../common/VideoPlayer';
import SectionHead from '../common/SectionHead';
import { useI18n } from '../../i18n/I18nContext';

/** The 16:9 live screen: poster with LIVE badge + play button, then the HLS stream. */
export function LivePlayer({ live, current, playerRef, autoPlay = false }) {
  const [playing, setPlaying] = useState(autoPlay);
  const { t } = useI18n();
  return (
    <div className="live-player ratio ratio-16x9" ref={playerRef}>
      {playing && live?.streamUrl ? (
        <div className="live-video-wrap">
          <VideoPlayer src={live.streamUrl} poster={live.poster} autoPlay className="live-video" title={`${t('site.name')} — ${t('live.title')}`} />
          <span className="live-badge"><span className="pulse" />LIVE</span>
        </div>
      ) : (
        <div className="live-screen">
          <span className="live-badge"><span className="pulse" />LIVE</span>
          <span className="live-viewers"><i className="bi bi-eye me-1" />{live ? t('live.viewers', { n: bnCompact(live.viewers) }) : '…'}</span>
          <button className="play-btn" type="button" aria-label={t('live.play')} onClick={() => setPlaying(true)} disabled={!live?.streamUrl}>
            <i className="bi bi-play-fill" />
          </button>
          <div className="lower-third">
            <span className="lt-tag">{t('site.name')}</span>
            <span className="lt-text" id="lowerThird">{current ? `${current.title} — ${current.desc}` : t('live.broadcast')}</span>
          </div>
        </div>
      )}
    </div>
  );
}

/**
 * Live TV band (GET /live). The "now on air" show is worked out from the
 * schedule and the clock. variant="page" is used by /live-tv: h1, full schedule,
 * real full-screen button.
 */
export default function LiveTvBlock({ variant = 'home' }) {
  const { data: live } = useLive();
  const { t } = useI18n();
  const now = useNow();
  const playerRef = useRef(null);
  const isPage = variant === 'page';

  const schedule = live?.schedule || [];
  const idx = currentShowIndex(schedule, new Date(now));
  const current = idx >= 0 ? schedule[idx] : null;
  const upcoming = isPage
    ? schedule.map((s, k) => ({ s, now: k === idx }))
    : [0, 1, 2, 3].filter((k) => k < schedule.length).map((k) => ({ s: schedule[(idx + k) % schedule.length], now: k === 0 }));

  const fullscreen = () => {
    const el = playerRef.current;
    if (el?.requestFullscreen) el.requestFullscreen().catch(() => {});
    else el?.webkitRequestFullscreen?.();
  };

  return (
    <section className="live-band" id="live-tv" aria-labelledby="sec-live">
      <div className="container">
        <div className="row g-4 align-items-center">
          <div className="col-lg-7">
            <LivePlayer live={live} current={current} playerRef={playerRef} />
          </div>
          <div className="col-lg-5">
            <SectionHead id="sec-live" title={t('live.title')} icon="bi-broadcast" as={isPage ? 'h1' : 'h2'} />
            <div className="on-air">
              <small><span className="pulse pulse-red d-inline-block me-2" />{t('live.onAir')}</small>
              <h3 id="onAirTitle">{current?.title || t('header.defaultShow')}</h3>
              <p id="onAirDesc">{current?.desc}</p>
            </div>
            <ul className="schedule" id="scheduleList" aria-label={t('live.schedule')}>
              {upcoming.map(({ s, now: isNow }) => (
                <li key={s.time}>
                  <time>{toBn(s.time)}</time><span>{s.title}</span>{isNow && <span className="now">{t('live.now')}</span>}
                </li>
              ))}
            </ul>
            {isPage ? (
              <button type="button" className="btn btn-gold mt-3" onClick={fullscreen}>
                <i className="bi bi-fullscreen me-2" />{t('live.fullscreen')}
              </button>
            ) : (
              <Link to={liveTvUrl()} className="btn btn-gold mt-3"><i className="bi bi-fullscreen me-2" />{t('live.fullscreen')}</Link>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
