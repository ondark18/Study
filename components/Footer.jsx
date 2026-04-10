'use client';

export default function Footer() {
  return (
    <footer style={{ background: '#181e25', padding: '48px 24px' }}>
      <div style={{
        maxWidth: 960, margin: '0 auto',
        display: 'flex', flexDirection: 'column', gap: 24,
      }}>
        <div style={{
          display: 'flex', alignItems: 'center',
          justifyContent: 'space-between', flexWrap: 'wrap', gap: 16,
        }}>
          {/* 로고 */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <div style={{
              width: 32, height: 32, borderRadius: 9,
              background: 'linear-gradient(135deg, #1456f0, #3daeff)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              color: '#fff', fontSize: 14, fontWeight: 800, fontFamily: 'var(--font-outfit)',
            }}>G</div>
            <span style={{
              fontSize: 15, fontWeight: 600,
              color: 'rgba(255,255,255,0.85)', fontFamily: 'var(--font-outfit)',
            }}>골든래빗</span>
          </div>

          {/* 링크 */}
          <div style={{ display: 'flex', gap: 24 }}>
            <a href="#" style={{
              fontSize: 13, color: 'rgba(255,255,255,0.5)', textDecoration: 'none',
              fontFamily: 'var(--font-dm-sans)',
            }}>2025년 12월 일정</a>
            <a
              href="https://docs.google.com/spreadsheets/d/1P--wtuvsTjwTc4ry_fk7GSQmgqqXL9QSUF0ZHNBtw24/edit"
              target="_blank" rel="noopener noreferrer"
              style={{
                fontSize: 13, color: 'rgba(255,255,255,0.5)', textDecoration: 'none',
                fontFamily: 'var(--font-dm-sans)',
              }}>Google Sheets 원본</a>
          </div>
        </div>

        <div style={{ height: 1, background: 'rgba(255,255,255,0.08)' }} />

        <p style={{
          fontSize: 12, color: 'rgba(255,255,255,0.3)', margin: 0,
          fontFamily: 'var(--font-dm-sans)',
        }}>
          데이터 출처: Google Sheets · 1시간마다 자동 갱신 · Next.js + Vercel
        </p>
      </div>
    </footer>
  );
}
