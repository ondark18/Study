import { fetchSchedule } from '../lib/fetchSchedule';
import ScheduleView from '../components/ScheduleView';

/* ── 상단 네비게이션 바 ── */
function Navbar() {
  return (
    <header
      className="sticky top-0 z-40 w-full"
      style={{
        background: 'rgba(255,255,255,0.92)',
        backdropFilter: 'blur(16px)',
        borderBottom: '1px solid #f2f3f5',
      }}
    >
      <div className="max-w-5xl mx-auto px-4 sm:px-8 h-[73px] flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div
            className="w-8 h-8 rounded-lg flex items-center justify-center text-white text-sm font-bold"
            style={{ background: 'linear-gradient(135deg, #1456f0, #3daeff)' }}
          >
            S
          </div>
          <span
            className="text-base font-semibold"
            style={{ color: '#18181b', fontFamily: 'var(--font-outfit)' }}
          >
            골든래빗
          </span>
        </div>

        <nav className="flex items-center gap-2">
          <span
            className="text-sm font-medium px-4 py-2 rounded-full"
            style={{
              background: 'rgba(0,0,0,0.05)',
              color: '#18181b',
            }}
          >
            2025년 12월 일정
          </span>
        </nav>
      </div>
    </header>
  );
}

/* ── 히어로 섹션 ── */
function Hero() {
  return (
    <section className="px-4 sm:px-8 max-w-5xl mx-auto pt-16 pb-8">
      <div className="flex flex-col gap-4">
        <span
          className="text-sm font-semibold px-3 py-1.5 rounded-full self-start"
          style={{
            background: '#eff6ff',
            color: '#1456f0',
            border: '1px solid #bfdbfe',
          }}
        >
          Company Schedule
        </span>

        <h1
          className="leading-tight"
          style={{
            fontFamily: 'var(--font-outfit)',
            fontSize: 'clamp(36px, 6vw, 64px)',
            fontWeight: 600,
            lineHeight: 1.1,
            color: '#18181b',
          }}
        >
          2025년 12월
          <br />
          <span style={{ color: '#1456f0' }}>주요 일정</span>
        </h1>

        <p
          className="text-base sm:text-lg max-w-xl"
          style={{ color: '#45515e', lineHeight: 1.6 }}
        >
          12월 한 달 동안 진행되는 전사 일정을 한눈에 확인하세요.
          부서별·상태별로 필터링하여 필요한 일정만 빠르게 찾아볼 수 있습니다.
        </p>
      </div>
    </section>
  );
}

/* ── 페이지 (서버 컴포넌트) ── */
export default async function Page() {
  const items = await fetchSchedule();

  return (
    <div className="min-h-screen" style={{ background: '#ffffff' }}>
      <Navbar />
      <Hero />
      <ScheduleView items={items} />

      {/* 푸터 */}
      <footer
        className="mt-20 py-12 px-4 sm:px-8"
        style={{ background: '#181e25' }}
      >
        <div className="max-w-5xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div
              className="w-7 h-7 rounded-lg flex items-center justify-center text-white text-xs font-bold"
              style={{ background: 'linear-gradient(135deg, #1456f0, #3daeff)' }}
            >
              S
            </div>
            <span
              className="text-sm font-medium"
              style={{ color: 'rgba(255,255,255,0.8)' }}
            >
              골든래빗 일정 관리 시스템
            </span>
          </div>
          <p className="text-xs" style={{ color: 'rgba(255,255,255,0.4)' }}>
            데이터 출처: Google Sheets · 1시간마다 자동 갱신
          </p>
        </div>
      </footer>
    </div>
  );
}
