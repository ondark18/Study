'use client';

import { useState, useMemo, useEffect, useRef } from 'react';

/* ─────────────────────────────────────────
   부서별 색상 팔레트
───────────────────────────────────────── */
const DEPT_PALETTE = {
  '경영 기획팀':   { bg: '#eff6ff', text: '#1d4ed8', dot: '#3b82f6', border: '#bfdbfe' },
  '영업 1팀':      { bg: '#fff7ed', text: '#c2410c', dot: '#f97316', border: '#fed7aa' },
  '영업/마케팅팀': { bg: '#fef3c7', text: '#b45309', dot: '#f59e0b', border: '#fde68a' },
  'IT 기술팀':     { bg: '#f5f3ff', text: '#6d28d9', dot: '#8b5cf6', border: '#ddd6fe' },
  '구매/법무팀':   { bg: '#fef2f2', text: '#b91c1c', dot: '#ef4444', border: '#fecaca' },
  '디자인/개발팀': { bg: '#fdf4ff', text: '#a21caf', dot: '#d946ef', border: '#f0abfc' },
  '마케팅팀':      { bg: '#fefce8', text: '#a16207', dot: '#eab308', border: '#fef08a' },
  '인사 총무팀':   { bg: '#f0fdf4', text: '#166534', dot: '#22c55e', border: '#bbf7d0' },
  '재무 회계팀':   { bg: '#f0fdfa', text: '#0f766e', dot: '#14b8a6', border: '#99f6e4' },
  '개발팀':        { bg: '#eef2ff', text: '#3730a3', dot: '#6366f1', border: '#c7d2fe' },
  '생산/물류팀':   { bg: '#fff8f1', text: '#92400e', dot: '#d97706', border: '#fde0b2' },
  '생산/재고팀':   { bg: '#fff8f1', text: '#92400e', dot: '#d97706', border: '#fde0b2' },
  '해외 사업팀':   { bg: '#ecfeff', text: '#0e7490', dot: '#06b6d4', border: '#a5f3fc' },
  '전 부서':       { bg: '#f8fafc', text: '#475569', dot: '#94a3b8', border: '#e2e8f0' },
  '나':            { bg: '#fdf4ff', text: '#a21caf', dot: '#d946ef', border: '#f0abfc' },
  '-':             { bg: '#fefce8', text: '#92400e', dot: '#f59e0b', border: '#fde68a' },
};

function getDept(dept) {
  return DEPT_PALETTE[dept] ?? { bg: '#f8fafc', text: '#475569', dot: '#94a3b8', border: '#e2e8f0' };
}

/* ─────────────────────────────────────────
   날짜 파싱
───────────────────────────────────────── */
function parseDate(str) {
  const parts = str.replace(/\./g, '').trim().split(/\s+/);
  if (parts.length >= 3) return new Date(+parts[0], +parts[1] - 1, +parts[2]);
  return new Date(str);
}

function getWeekLabel(dateStr) {
  try {
    const d = parseDate(dateStr);
    const weekNum = Math.ceil(d.getDate() / 7);
    return `12월 ${weekNum}주차`;
  } catch { return ''; }
}

/* ─────────────────────────────────────────
   이벤트를 날짜별로 그룹화
───────────────────────────────────────── */
function groupByDate(items) {
  const map = new Map();
  items.forEach((item) => {
    if (!map.has(item.date)) map.set(item.date, []);
    map.get(item.date).push(item);
  });
  return Array.from(map.entries()).map(([date, events]) => ({ date, events }));
}

/* ─────────────────────────────────────────
   컴포넌트: 검색창
───────────────────────────────────────── */
function SearchBar({ value, onChange }) {
  return (
    <div className="relative flex-1 max-w-sm">
      <svg
        className="absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
        width="16" height="16" viewBox="0 0 24 24" fill="none"
        stroke="#8e8e93" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
      >
        <circle cx="11" cy="11" r="8" /><path d="m21 21-4.35-4.35" />
      </svg>
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="일정 또는 부서 검색..."
        style={{
          width: '100%',
          paddingLeft: '36px',
          paddingRight: value ? '36px' : '16px',
          paddingTop: '9px',
          paddingBottom: '9px',
          borderRadius: '9999px',
          border: '1.5px solid #e5e7eb',
          background: '#fff',
          fontSize: '14px',
          color: '#18181b',
          fontFamily: 'var(--font-dm-sans)',
          outline: 'none',
          boxShadow: '0px 2px 4px rgba(0,0,0,0.05)',
          transition: 'border-color 0.2s',
        }}
        onFocus={(e) => (e.target.style.borderColor = '#3b82f6')}
        onBlur={(e) => (e.target.style.borderColor = '#e5e7eb')}
      />
      {value && (
        <button
          onClick={() => onChange('')}
          style={{
            position: 'absolute', right: '12px', top: '50%', transform: 'translateY(-50%)',
            background: '#e5e7eb', border: 'none', borderRadius: '9999px',
            width: '18px', height: '18px', cursor: 'pointer', display: 'flex',
            alignItems: 'center', justifyContent: 'center', fontSize: '10px', color: '#475569',
          }}
        >✕</button>
      )}
    </div>
  );
}

/* ─────────────────────────────────────────
   컴포넌트: 필터 탭
───────────────────────────────────────── */
function Pill({ label, active, onClick, count, dot }) {
  return (
    <button
      onClick={onClick}
      style={{
        display: 'inline-flex', alignItems: 'center', gap: '6px',
        padding: '7px 14px', borderRadius: '9999px', border: 'none',
        fontSize: '13px', fontWeight: 500, cursor: 'pointer', whiteSpace: 'nowrap',
        fontFamily: 'var(--font-dm-sans)',
        background: active ? '#181e25' : 'rgba(0,0,0,0.05)',
        color: active ? '#ffffff' : '#18181b',
        transition: 'all 0.15s',
        boxShadow: active ? '0px 2px 8px rgba(24,30,37,0.25)' : 'none',
      }}
    >
      {dot && (
        <span style={{
          width: 7, height: 7, borderRadius: '50%',
          background: active ? 'rgba(255,255,255,0.7)' : dot, display: 'inline-block',
        }} />
      )}
      {label}
      {count !== undefined && (
        <span style={{
          fontSize: '11px', fontWeight: 600,
          background: active ? 'rgba(255,255,255,0.15)' : 'rgba(0,0,0,0.08)',
          color: active ? '#fff' : '#45515e',
          padding: '1px 6px', borderRadius: '9999px',
        }}>{count}</span>
      )}
    </button>
  );
}

/* ─────────────────────────────────────────
   컴포넌트: 진행률 링 (SVG)
───────────────────────────────────────── */
function ProgressRing({ percent }) {
  const r = 28;
  const circ = 2 * Math.PI * r;
  const dash = (percent / 100) * circ;
  return (
    <svg width="72" height="72" viewBox="0 0 72 72">
      <circle cx="36" cy="36" r={r} fill="none" stroke="#f0f0f0" strokeWidth="6" />
      <circle
        cx="36" cy="36" r={r} fill="none"
        stroke="url(#ring-grad)" strokeWidth="6"
        strokeDasharray={`${dash} ${circ}`}
        strokeLinecap="round"
        transform="rotate(-90 36 36)"
        style={{ transition: 'stroke-dasharray 0.8s ease' }}
      />
      <defs>
        <linearGradient id="ring-grad" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#1456f0" />
          <stop offset="100%" stopColor="#3daeff" />
        </linearGradient>
      </defs>
      <text x="36" y="40" textAnchor="middle"
        style={{ fontSize: '13px', fontWeight: 700, fill: '#18181b', fontFamily: 'var(--font-outfit)' }}>
        {percent}%
      </text>
    </svg>
  );
}

/* ─────────────────────────────────────────
   컴포넌트: 통계 카드
───────────────────────────────────────── */
function StatCard({ icon, label, value, color, bg }) {
  return (
    <div style={{
      background: bg ?? '#fff',
      borderRadius: '20px',
      padding: '20px 24px',
      boxShadow: '0px 4px 12px rgba(0,0,0,0.07)',
      border: '1.5px solid #f2f3f5',
      display: 'flex', flexDirection: 'column', gap: 4,
    }}>
      <div style={{ fontSize: 22, marginBottom: 4 }}>{icon}</div>
      <div style={{ fontSize: 13, fontWeight: 500, color: '#8e8e93', fontFamily: 'var(--font-dm-sans)' }}>{label}</div>
      <div style={{
        fontSize: 32, fontWeight: 700, color: color ?? '#18181b',
        fontFamily: 'var(--font-outfit)', lineHeight: 1.1,
      }}>{value}</div>
    </div>
  );
}

/* ─────────────────────────────────────────
   컴포넌트: 날짜 구분선
───────────────────────────────────────── */
function DateDivider({ dateStr, dayOfWeek, count, isHoliday }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 12, margin: '8px 0 12px' }}>
      <div style={{
        flexShrink: 0,
        background: isHoliday ? '#fefce8' : '#f8fafc',
        border: `1.5px solid ${isHoliday ? '#fde68a' : '#e5e7eb'}`,
        borderRadius: 12, padding: '6px 14px',
        display: 'flex', alignItems: 'center', gap: 8,
      }}>
        <span style={{
          fontSize: 13, fontWeight: 600, color: isHoliday ? '#92400e' : '#18181b',
          fontFamily: 'var(--font-outfit)',
        }}>
          {dateStr}
        </span>
        <span style={{
          fontSize: 11, fontWeight: 500, color: isHoliday ? '#b45309' : '#8e8e93',
          background: isHoliday ? '#fef3c7' : '#f0f0f0',
          padding: '2px 7px', borderRadius: 9999,
        }}>
          {dayOfWeek}
        </span>
      </div>
      <div style={{ flex: 1, height: 1, background: '#f2f3f5' }} />
      <span style={{ fontSize: 12, color: '#8e8e93', fontWeight: 500, flexShrink: 0 }}>
        {count}건
      </span>
    </div>
  );
}

/* ─────────────────────────────────────────
   컴포넌트: 일정 카드
───────────────────────────────────────── */
function ScheduleCard({ item, index }) {
  const dept = getDept(item.department);
  const isHoliday = item.time === '종일' && item.department === '-';

  return (
    <div
      className="animate-fade-in-up"
      style={{
        background: isHoliday ? '#fffbeb' : '#fff',
        borderRadius: 16, border: `1.5px solid ${isHoliday ? '#fde68a' : '#f2f3f5'}`,
        boxShadow: '0px 2px 8px rgba(0,0,0,0.06)',
        overflow: 'hidden',
        display: 'flex',
        animationDelay: `${index * 35}ms`,
        animationFillMode: 'forwards',
        opacity: 0,
        transition: 'box-shadow 0.2s, transform 0.2s',
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.boxShadow = '0px 8px 24px rgba(44,30,116,0.12)';
        e.currentTarget.style.transform = 'translateY(-2px)';
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.boxShadow = '0px 2px 8px rgba(0,0,0,0.06)';
        e.currentTarget.style.transform = 'translateY(0)';
      }}
    >
      {/* 왼쪽 부서 색상 스트라이프 */}
      <div style={{ width: 4, background: dept.dot, flexShrink: 0 }} />

      {/* 시간 블록 */}
      <div style={{
        flexShrink: 0, display: 'flex', flexDirection: 'column',
        alignItems: 'center', justifyContent: 'center',
        padding: '16px 16px', minWidth: 72,
        borderRight: '1px solid #f2f3f5',
        background: isHoliday ? '#fefce8' : '#fafafa',
      }}>
        <span style={{ fontSize: 11, color: '#8e8e93', fontWeight: 500 }}>시간</span>
        <span style={{
          fontSize: 14, fontWeight: 700, color: '#18181b', marginTop: 2,
          fontFamily: 'var(--font-outfit)',
        }}>
          {item.time}
        </span>
      </div>

      {/* 본문 */}
      <div style={{ flex: 1, padding: '14px 16px', minWidth: 0 }}>
        <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: 12, flexWrap: 'wrap' }}>
          {/* 제목 */}
          <p style={{
            fontSize: 15, fontWeight: 600, color: '#18181b', lineHeight: 1.4,
            fontFamily: 'var(--font-outfit)', margin: 0, flex: 1,
          }}>
            {item.content}
          </p>

          {/* 완료 뱃지 */}
          <span style={{
            flexShrink: 0, display: 'inline-flex', alignItems: 'center', gap: 5,
            fontSize: 12, fontWeight: 600, padding: '4px 10px', borderRadius: 9999,
            background: item.completed ? '#e8ffea' : '#fef2f2',
            color: item.completed ? '#166534' : '#b91c1c',
            border: `1px solid ${item.completed ? '#bbf7d0' : '#fecaca'}`,
          }}>
            {item.completed ? '✓ 완료' : '● 미완료'}
          </span>
        </div>

        {/* 부서 태그 */}
        <div style={{ marginTop: 8, display: 'flex', alignItems: 'center', gap: 6, flexWrap: 'wrap' }}>
          <span style={{
            display: 'inline-flex', alignItems: 'center', gap: 5,
            fontSize: 12, fontWeight: 500, padding: '3px 10px', borderRadius: 9999,
            background: dept.bg, color: dept.text, border: `1px solid ${dept.border}`,
          }}>
            <span style={{ width: 6, height: 6, borderRadius: '50%', background: dept.dot, display: 'inline-block' }} />
            {item.department}
          </span>

          {/* 비고 */}
          {item.notes && (
            <span style={{ fontSize: 12, color: '#8e8e93', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
              {item.notes}
            </span>
          )}
        </div>
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────
   컴포넌트: 위로 스크롤 버튼
───────────────────────────────────────── */
function ScrollTopButton() {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const handler = () => setVisible(window.scrollY > 400);
    window.addEventListener('scroll', handler);
    return () => window.removeEventListener('scroll', handler);
  }, []);

  if (!visible) return null;
  return (
    <button
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      style={{
        position: 'fixed', bottom: 32, right: 32, zIndex: 100,
        width: 48, height: 48, borderRadius: 9999,
        background: '#181e25', color: '#fff', border: 'none', cursor: 'pointer',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        boxShadow: '0px 4px 16px rgba(24,30,37,0.3)',
        fontSize: 18, transition: 'transform 0.2s',
      }}
      onMouseEnter={(e) => (e.currentTarget.style.transform = 'scale(1.1)')}
      onMouseLeave={(e) => (e.currentTarget.style.transform = 'scale(1)')}
      title="위로 이동"
    >
      ↑
    </button>
  );
}

/* ─────────────────────────────────────────
   메인 뷰
───────────────────────────────────────── */
export default function ScheduleView({ items }) {
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [deptFilter, setDeptFilter] = useState('all');

  const departments = useMemo(() => {
    const set = new Set(items.map((i) => i.department).filter((d) => d && d !== '-'));
    return Array.from(set);
  }, [items]);

  const filtered = useMemo(() => {
    const q = search.toLowerCase();
    return items.filter((item) => {
      if (q && !item.content.toLowerCase().includes(q) && !item.department.toLowerCase().includes(q) && !item.notes.toLowerCase().includes(q)) return false;
      if (statusFilter === 'done' && !item.completed) return false;
      if (statusFilter === 'todo' && item.completed) return false;
      if (deptFilter !== 'all' && item.department !== deptFilter) return false;
      return true;
    });
  }, [items, search, statusFilter, deptFilter]);

  const groups = useMemo(() => groupByDate(filtered), [filtered]);

  const totalCount = items.length;
  const doneCount = items.filter((i) => i.completed).length;
  const todoCount = totalCount - doneCount;
  const progress = totalCount > 0 ? Math.round((doneCount / totalCount) * 100) : 0;

  return (
    <>
      {/* ── 통계 섹션 ── */}
      <section style={{ maxWidth: 960, margin: '0 auto', padding: '40px 24px 0' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))', gap: 16 }}>
          <StatCard icon="📅" label="전체 일정" value={totalCount} color="#1456f0" />
          <StatCard icon="✅" label="완료" value={doneCount} color="#166534" bg="#f0fdf4" />
          <StatCard icon="⏳" label="미완료" value={todoCount} color="#b91c1c" bg="#fef2f2" />
          <div style={{
            background: '#fff', borderRadius: 20, padding: '20px 24px',
            boxShadow: '0px 4px 12px rgba(0,0,0,0.07)', border: '1.5px solid #f2f3f5',
            display: 'flex', flexDirection: 'column', gap: 4, alignItems: 'flex-start',
          }}>
            <div style={{ fontSize: 22, marginBottom: 4 }}>📊</div>
            <div style={{ fontSize: 13, fontWeight: 500, color: '#8e8e93', fontFamily: 'var(--font-dm-sans)' }}>완료율</div>
            <ProgressRing percent={progress} />
          </div>
        </div>
      </section>

      {/* ── 검색 + 필터 (sticky) ── */}
      <div style={{
        position: 'sticky', top: 72, zIndex: 30,
        background: 'rgba(255,255,255,0.92)',
        backdropFilter: 'blur(16px)',
        borderBottom: '1px solid #f2f3f5',
        padding: '12px 24px',
      }}>
        <div style={{ maxWidth: 960, margin: '0 auto', display: 'flex', flexDirection: 'column', gap: 10 }}>
          {/* 검색창 + 상태 필터 */}
          <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', alignItems: 'center' }}>
            <SearchBar value={search} onChange={setSearch} />
            <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
              <Pill label="전체" active={statusFilter === 'all'} onClick={() => setStatusFilter('all')} count={totalCount} />
              <Pill label="완료" active={statusFilter === 'done'} onClick={() => setStatusFilter('done')} count={doneCount} />
              <Pill label="미완료" active={statusFilter === 'todo'} onClick={() => setStatusFilter('todo')} count={todoCount} />
            </div>
          </div>

          {/* 부서 필터 (가로 스크롤) */}
          <div style={{ display: 'flex', gap: 6, overflowX: 'auto', paddingBottom: 4 }}>
            <Pill label="전체 부서" active={deptFilter === 'all'} onClick={() => setDeptFilter('all')} />
            {departments.map((dept) => {
              const c = getDept(dept);
              const cnt = items.filter((i) => i.department === dept).length;
              return (
                <Pill key={dept} label={dept} active={deptFilter === dept}
                  onClick={() => setDeptFilter(dept)} count={cnt} dot={c.dot} />
              );
            })}
          </div>
        </div>
      </div>

      {/* ── 일정 목록 ── */}
      <main style={{ maxWidth: 960, margin: '0 auto', padding: '32px 24px 80px' }}>
        {filtered.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '80px 0' }}>
            <div style={{ fontSize: 48, marginBottom: 16 }}>🔍</div>
            <p style={{ fontSize: 18, fontWeight: 500, color: '#45515e' }}>해당하는 일정이 없습니다</p>
            <p style={{ fontSize: 14, color: '#8e8e93', marginTop: 8 }}>검색어나 필터를 변경해보세요</p>
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 28 }}>
            {groups.map(({ date, events }) => {
              const isHoliday = events.some((e) => e.department === '-' && e.time === '종일');
              return (
                <div key={date}>
                  <DateDivider
                    dateStr={date.replace('2025. ', '')}
                    dayOfWeek={events[0].dayOfWeek}
                    count={events.length}
                    isHoliday={isHoliday}
                  />
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                    {events.map((item, i) => (
                      <ScheduleCard key={item.id} item={item} index={i} />
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </main>

      <ScrollTopButton />
    </>
  );
}
