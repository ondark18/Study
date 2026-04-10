'use client';

export default function Navbar() {
  return (
    <header style={{
      position: 'sticky', top: 0, zIndex: 40, width: '100%',
      background: 'rgba(255,255,255,0.92)',
      backdropFilter: 'blur(16px)',
      borderBottom: '1px solid #f2f3f5',
    }}>
      <div style={{
        maxWidth: 960, margin: '0 auto', padding: '0 24px',
        height: 72, display: 'flex', alignItems: 'center', justifyContent: 'space-between',
      }}>
        {/* 로고 */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <div style={{
            width: 36, height: 36, borderRadius: 10,
            background: 'linear-gradient(135deg, #1456f0 0%, #3daeff 100%)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            color: '#fff', fontSize: 16, fontWeight: 800,
            fontFamily: 'var(--font-outfit)',
            boxShadow: '0px 4px 12px rgba(20,86,240,0.3)',
          }}>G</div>
          <span style={{
            fontSize: 17, fontWeight: 600, color: '#18181b',
            fontFamily: 'var(--font-outfit)',
          }}>골든래빗</span>
        </div>

        {/* 스프레드시트 링크 버튼 */}
        <a
          href="https://docs.google.com/spreadsheets/d/1P--wtuvsTjwTc4ry_fk7GSQmgqqXL9QSUF0ZHNBtw24/edit"
          target="_blank"
          rel="noopener noreferrer"
          className="sheet-link-btn"
        >
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none"
            stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
            <polyline points="15 3 21 3 21 9" /><line x1="10" y1="14" x2="21" y2="3" />
          </svg>
          스프레드시트
        </a>
      </div>
    </header>
  );
}
