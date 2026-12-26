import { ImageResponse } from 'next/og';
import { SITE_CONFIG } from '@/config/site';

export const runtime = 'edge';
export const alt = 'Yoddha Taekwondo Academy — Laheriasarai, Darbhanga';
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = 'image/png';

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          backgroundColor: '#151422',
          color: '#FBF9F2',
          padding: '64px',
          position: 'relative',
          fontFamily: 'sans-serif',
        }}
      >
        <div
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            height: '8px',
            display: 'flex',
            background:
              'linear-gradient(90deg, #FBF9F2 0%, #F4E7A1 45%, #A99BEA 90%, #A99BEA 100%)',
          }}
        />
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            width: '100%',
            fontSize: '20px',
            letterSpacing: '0.16em',
            color: '#B9B4CE',
            textTransform: 'uppercase',
          }}
        >
          <span>Laheriasarai · Darbhanga · Bihar</span>
          <span>5.0 ★ · 6 Google Reviews</span>
        </div>

        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            gap: '16px',
          }}
        >
          <div
            style={{
              display: 'flex',
              fontSize: '124px',
              fontWeight: 800,
              lineHeight: 0.9,
              letterSpacing: '-0.03em',
              textTransform: 'uppercase',
              color: '#FBF9F2',
            }}
          >
            YODDHA
          </div>
          <div
            style={{
              display: 'flex',
              fontSize: '42px',
              fontWeight: 700,
              letterSpacing: '0.04em',
              textTransform: 'uppercase',
              color: '#A99BEA',
            }}
          >
            Taekwondo Academy
          </div>
        </div>

        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'flex-end',
            borderTop: '1px solid rgba(251,249,242,0.18)',
            paddingTop: '24px',
            width: '100%',
          }}
        >
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              gap: '6px',
              fontSize: '22px',
              color: '#FBF9F2',
            }}
          >
            <span>{SITE_CONFIG.address.venue}</span>
            <span style={{ color: '#B9B4CE', fontSize: '18px' }}>
              {SITE_CONFIG.address.street}, {SITE_CONFIG.address.city} {SITE_CONFIG.address.postalCode}
            </span>
          </div>
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'flex-end',
              gap: '6px',
              fontSize: '20px',
              color: '#FBF9F2',
            }}
          >
            <span>{SITE_CONFIG.schedule.daysLabel}</span>
            <span style={{ color: '#A99BEA', fontSize: '18px' }}>
              {SITE_CONFIG.schedule.hoursLabel}
            </span>
          </div>
        </div>
      </div>
    ),
    { ...size }
  );
}




