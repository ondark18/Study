import { fetchSchedule } from '../lib/fetchSchedule';
import ScheduleView from '../components/ScheduleView';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

/* ─────────────────────────────────────────
   히어로 섹션 (서버 컴포넌트 — 이벤트 핸들러 없음)
───────────────────────────────────────── */
function Hero({ total, done }) {
  const progress = total > 0 ? Math.round((done / total) * 100) : 0;

  return (
    <section style={{
      maxWidth: 960, margin: '0 auto', padding: '64px 24px 40px',
      display: 'flex', flexDirection: 'column', gap: 20,
    }}>
      {/* 라이브 배지 */}
      <span style={{
        display: 'inline-flex', alignItems: 'center', gap: 6,
        fontSize: 12, fontWeight: 600, padding: '6px 14px', borderRadius: 9999,
        background: '#eff6ff', color: '#1456f0', border: '1px solid #bfdbfe',
        alignSelf: 'flex-start',
      }}>
        <span style={{
          width: 6, height: 6, borderRadius: '50%', background: '#3b82f6',
          display: 'inline-block',
        }} />
        Google Sheets 연동 · 1시간 자동 갱신
      </span>

      {/* 타이틀 */}
      <h1 style={{
        fontFamily: 'var(--font-outfit)',
        fontSize: 'clamp(40px, 7vw, 72px)',
        fontWeight: 600, lineHeight: 1.08, color: '#18181b',
        margin: 0, letterSpacing: '-0.02em',
      }}>
        2025년 12월<br />
        <span style={{
          background: 'linear-gradient(135deg, #1456f0 0%, #3daeff 60%, #ea5ec1 100%)',
          WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent',
          backgroundClip: 'text',
        }}>
          주요 일정
        </span>
      </h1>

      {/* 서브텍스트 */}
      <p style={{
        fontSize: 17, fontWeight: 400, color: '#45515e',
        lineHeight: 1.65, maxWidth: 480, margin: 0,
        fontFamily: 'var(--font-dm-sans)',
      }}>
        12월 한 달의 전사 일정을 한눈에 확인하세요.
        부서별·상태별 필터와 실시간 검색으로 필요한 일정을 빠르게 찾을 수 있습니다.
      </p>

      {/* 진행률 바 */}
      <div style={{
        display: 'inline-flex', flexDirection: 'column', gap: 8,
        padding: '16px 20px', borderRadius: 14,
        background: '#f8fafc', border: '1.5px solid #e5e7eb',
        alignSelf: 'flex-start', minWidth: 320,
      }}>
        <div style={{ display: 'flex', justifyContent: 'space-between' }}>
          <span style={{ fontSize: 12, fontWeight: 600, color: '#18181b' }}>12월 전체 진행률</span>
          <span style={{ fontSize: 12, fontWeight: 700, color: '#1456f0' }}>{progress}%</span>
        </div>
        <div style={{ height: 6, borderRadius: 9999, background: '#e5e7eb', overflow: 'hidden' }}>
          <div style={{
            height: '100%', borderRadius: 9999, width: `${progress}%`,
            background: 'linear-gradient(90deg, #1456f0, #3daeff)',
          }} />
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between' }}>
          <span style={{ fontSize: 11, color: '#8e8e93' }}>완료 {done}건</span>
          <span style={{ fontSize: 11, color: '#8e8e93' }}>전체 {total}건</span>
        </div>
      </div>
    </section>
  );
}

/* ─────────────────────────────────────────
   에러 상태
───────────────────────────────────────── */
function ErrorState() {
  return (
    <div style={{ maxWidth: 960, margin: '80px auto', padding: '0 24px', textAlign: 'center' }}>
      <div style={{ fontSize: 48, marginBottom: 16 }}>⚠️</div>
      <h2 style={{
        fontSize: 22, fontWeight: 600, color: '#18181b',
        fontFamily: 'var(--font-outfit)',
      }}>
        데이터를 불러올 수 없습니다
      </h2>
      <p style={{ fontSize: 15, color: '#45515e', marginTop: 8 }}>
        Google Sheets 연결을 확인하거나 잠시 후 다시 시도해주세요.
      </p>
    </div>
  );
}

/* ─────────────────────────────────────────
   페이지 (서버 컴포넌트)
───────────────────────────────────────── */
export default async function Page() {
  const items = await fetchSchedule();
  const doneCount = items.filter((i) => i.completed).length;

  return (
    <div style={{ minHeight: '100vh', background: '#ffffff' }}>
      <Navbar />
      {items.length === 0 ? (
        <ErrorState />
      ) : (
        <>
          <Hero total={items.length} done={doneCount} />
          <ScheduleView items={items} />
        </>
      )}
      <Footer />
    </div>
  );
}
