'use client';

import { useState, useMemo } from 'react';

/* ── 부서별 색상 팔레트 ── */
const DEPT_PALETTE = {
  '경영 기획팀':    { bg: '#eff6ff', text: '#1d4ed8', dot: '#3b82f6' },
  '영업 1팀':       { bg: '#fff7ed', text: '#c2410c', dot: '#f97316' },
  '영업/마케팅팀':  { bg: '#fef3c7', text: '#b45309', dot: '#f59e0b' },
  'IT 기술팀':      { bg: '#f5f3ff', text: '#6d28d9', dot: '#8b5cf6' },
  '구매/법무팀':    { bg: '#fef2f2', text: '#b91c1c', dot: '#ef4444' },
  '디자인/개발팀':  { bg: '#fdf4ff', text: '#a21caf', dot: '#d946ef' },
  '마케팅팀':       { bg: '#fefce8', text: '#a16207', dot: '#eab308' },
  '인사 총무팀':    { bg: '#f0fdf4', text: '#166534', dot: '#22c55e' },
  '재무 회계팀':    { bg: '#f0fdfa', text: '#0f766e', dot: '#14b8a6' },
  '개발팀':         { bg: '#eef2ff', text: '#3730a3', dot: '#6366f1' },
  '생산/물류팀':    { bg: '#fff8f1', text: '#92400e', dot: '#d97706' },
  '생산/재고팀':    { bg: '#fff8f1', text: '#92400e', dot: '#d97706' },
  '해외 사업팀':    { bg: '#ecfeff', text: '#0e7490', dot: '#06b6d4' },
  '전 부서':        { bg: '#f8fafc', text: '#475569', dot: '#94a3b8' },
  '나':             { bg: '#fdf4ff', text: '#a21caf', dot: '#d946ef' },
  '-':              { bg: '#f8fafc', text: '#475569', dot: '#94a3b8' },
};

function getDeptColor(dept) {
  return DEPT_PALETTE[dept] ?? { bg: '#f8fafc', text: '#475569', dot: '#94a3b8' };
}

/* ── 날짜 파싱 (예: "2025. 12. 1") ── */
function parseDate(dateStr) {
  const clean = dateStr.replace(/\./g, '').trim();
  const parts = clean.split(/\s+/);
  if (parts.length >= 3) {
    return new Date(parseInt(parts[0]), parseInt(parts[1]) - 1, parseInt(parts[2]));
  }
  return new Date(dateStr);
}

function formatDateShort(dateStr) {
  try {
    const d = parseDate(dateStr);
    return `${d.getMonth() + 1}월 ${d.getDate()}일`;
  } catch {
    return dateStr;
  }
}

/* ── 통계 카드 ── */
function StatCard({ label, value, color, icon }) {
  return (
    <div
      className="flex flex-col gap-1 px-6 py-5 rounded-2xl"
      style={{ boxShadow: '0px 4px 6px rgba(0,0,0,0.08)' }}
    >
      <div className="flex items-center gap-2 mb-1">
        <span className="text-xl">{icon}</span>
        <span className="text-sm font-medium" style={{ color: '#8e8e93' }}>{label}</span>
      </div>
      <span className="text-3xl font-semibold" style={{ color, fontFamily: 'var(--font-outfit)' }}>
        {value}
      </span>
    </div>
  );
}

/* ── 필터 탭 ── */
function FilterTab({ label, active, onClick, count }) {
  return (
    <button
      onClick={onClick}
      className="flex items-center gap-2 px-4 py-2 text-sm font-medium transition-all duration-200"
      style={{
        borderRadius: '9999px',
        background: active ? '#181e25' : 'rgba(0,0,0,0.05)',
        color: active ? '#ffffff' : '#18181b',
        border: 'none',
        cursor: 'pointer',
      }}
    >
      {label}
      {count !== undefined && (
        <span
          className="text-xs font-semibold px-1.5 py-0.5 rounded-full"
          style={{
            background: active ? 'rgba(255,255,255,0.2)' : 'rgba(0,0,0,0.08)',
            color: active ? '#fff' : '#45515e',
            minWidth: '20px',
            textAlign: 'center',
          }}
        >
          {count}
        </span>
      )}
    </button>
  );
}

/* ── 일정 카드 ── */
function ScheduleCard({ item, index }) {
  const deptColor = getDeptColor(item.department);
  const isHoliday = item.department === '-';
  const animDelay = `${index * 40}ms`;

  return (
    <div
      className="animate-fade-in-up bg-white rounded-2xl p-5 flex gap-4 transition-all duration-200 hover:-translate-y-0.5"
      style={{
        boxShadow: '0px 4px 6px rgba(0,0,0,0.08)',
        animationDelay: animDelay,
        opacity: 0,
        animationFillMode: 'forwards',
        border: isHoliday ? '1.5px solid #fde68a' : '1.5px solid #f2f3f5',
      }}
    >
      {/* 날짜 + 요일 블록 */}
      <div
        className="flex-shrink-0 flex flex-col items-center justify-center rounded-xl px-3 py-2 min-w-[64px]"
        style={{
          background: isHoliday ? '#fefce8' : '#f8fafc',
          border: `1.5px solid ${isHoliday ? '#fde68a' : '#e5e7eb'}`,
        }}
      >
        <span className="text-xs font-medium" style={{ color: '#8e8e93' }}>
          {formatDateShort(item.date)}
        </span>
        <span
          className="text-sm font-semibold mt-0.5"
          style={{
            color: isHoliday ? '#b45309' : '#18181b',
            fontFamily: 'var(--font-outfit)',
          }}
        >
          {item.dayOfWeek}
        </span>
        <span
          className="text-xs mt-1 px-1.5 py-0.5 rounded-full"
          style={{
            background: item.time === '종일' ? '#fef3c7' : '#eff6ff',
            color: item.time === '종일' ? '#92400e' : '#1d4ed8',
            fontWeight: 500,
          }}
        >
          {item.time}
        </span>
      </div>

      {/* 본문 */}
      <div className="flex-1 min-w-0">
        <div className="flex items-start justify-between gap-3 flex-wrap">
          <h3
            className="text-base font-semibold leading-snug"
            style={{ color: '#18181b', fontFamily: 'var(--font-outfit)' }}
          >
            {item.content}
          </h3>

          {/* 완료 상태 뱃지 */}
          <span
            className="flex-shrink-0 flex items-center gap-1.5 text-xs font-semibold px-2.5 py-1 rounded-full"
            style={{
              background: item.completed ? '#e8ffea' : '#fef2f2',
              color: item.completed ? '#166534' : '#b91c1c',
              border: `1px solid ${item.completed ? '#bbf7d0' : '#fecaca'}`,
            }}
          >
            <span
              className="w-1.5 h-1.5 rounded-full"
              style={{ background: item.completed ? '#22c55e' : '#ef4444', display: 'inline-block' }}
            />
            {item.completed ? '완료' : '미완료'}
          </span>
        </div>

        {/* 담당 부서 태그 */}
        <div className="flex items-center gap-2 mt-2 flex-wrap">
          <span
            className="text-xs font-medium px-2.5 py-1 rounded-full"
            style={{
              background: deptColor.bg,
              color: deptColor.text,
              border: `1px solid ${deptColor.bg === '#f8fafc' ? '#e2e8f0' : deptColor.bg}`,
            }}
          >
            <span
              className="inline-block w-1.5 h-1.5 rounded-full mr-1.5"
              style={{ background: deptColor.dot, verticalAlign: 'middle' }}
            />
            {item.department}
          </span>
        </div>

        {/* 비고 */}
        {item.notes && (
          <p
            className="text-xs mt-2 leading-relaxed"
            style={{ color: '#8e8e93' }}
          >
            {item.notes}
          </p>
        )}
      </div>
    </div>
  );
}

/* ── 메인 뷰 ── */
export default function ScheduleView({ items }) {
  const [statusFilter, setStatusFilter] = useState('all');
  const [deptFilter, setDeptFilter] = useState('all');

  const departments = useMemo(() => {
    const set = new Set(items.map((i) => i.department).filter((d) => d && d !== '-'));
    return ['all', ...Array.from(set)];
  }, [items]);

  const filtered = useMemo(() => {
    return items.filter((item) => {
      const statusOk =
        statusFilter === 'all' ||
        (statusFilter === 'done' && item.completed) ||
        (statusFilter === 'todo' && !item.completed);
      const deptOk = deptFilter === 'all' || item.department === deptFilter;
      return statusOk && deptOk;
    });
  }, [items, statusFilter, deptFilter]);

  const totalCount = items.length;
  const doneCount = items.filter((i) => i.completed).length;
  const todoCount = totalCount - doneCount;
  const progress = totalCount > 0 ? Math.round((doneCount / totalCount) * 100) : 0;

  return (
    <div>
      {/* ── 통계 섹션 ── */}
      <section className="px-4 sm:px-8 max-w-5xl mx-auto mt-10 mb-8">
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          <StatCard label="전체 일정" value={totalCount} color="#1456f0" icon="📅" />
          <StatCard label="완료" value={doneCount} color="#166534" icon="✅" />
          <StatCard label="미완료" value={todoCount} color="#b91c1c" icon="⏳" />
          <div
            className="flex flex-col gap-1 px-6 py-5 rounded-2xl"
            style={{ boxShadow: '0px 4px 6px rgba(0,0,0,0.08)' }}
          >
            <div className="flex items-center gap-2 mb-1">
              <span className="text-xl">📊</span>
              <span className="text-sm font-medium" style={{ color: '#8e8e93' }}>완료율</span>
            </div>
            <span
              className="text-3xl font-semibold"
              style={{ color: '#1456f0', fontFamily: 'var(--font-outfit)' }}
            >
              {progress}%
            </span>
            <div className="mt-2 h-1.5 rounded-full bg-gray-100 overflow-hidden">
              <div
                className="h-full rounded-full transition-all duration-700"
                style={{ width: `${progress}%`, background: 'linear-gradient(90deg, #1456f0, #3daeff)' }}
              />
            </div>
          </div>
        </div>
      </section>

      {/* ── 필터 섹션 ── */}
      <section
        className="sticky top-[73px] z-30 px-4 sm:px-8 py-4"
        style={{
          background: 'rgba(255,255,255,0.85)',
          backdropFilter: 'blur(12px)',
          borderBottom: '1px solid #f2f3f5',
        }}
      >
        <div className="max-w-5xl mx-auto flex flex-col sm:flex-row gap-3">
          {/* 상태 필터 */}
          <div className="flex gap-2 flex-wrap">
            <FilterTab
              label="전체"
              active={statusFilter === 'all'}
              onClick={() => setStatusFilter('all')}
              count={totalCount}
            />
            <FilterTab
              label="완료"
              active={statusFilter === 'done'}
              onClick={() => setStatusFilter('done')}
              count={doneCount}
            />
            <FilterTab
              label="미완료"
              active={statusFilter === 'todo'}
              onClick={() => setStatusFilter('todo')}
              count={todoCount}
            />
          </div>

          {/* 구분선 */}
          <div className="hidden sm:block w-px bg-gray-200 my-1" />

          {/* 부서 필터 */}
          <div className="flex gap-2 flex-wrap overflow-x-auto">
            {departments.map((dept) => (
              <FilterTab
                key={dept}
                label={dept === 'all' ? '전 부서' : dept}
                active={deptFilter === dept}
                onClick={() => setDeptFilter(dept)}
              />
            ))}
          </div>
        </div>
      </section>

      {/* ── 일정 목록 ── */}
      <main className="px-4 sm:px-8 max-w-5xl mx-auto py-8">
        {filtered.length === 0 ? (
          <div className="text-center py-20">
            <div className="text-5xl mb-4">🔍</div>
            <p className="text-lg font-medium" style={{ color: '#45515e' }}>
              해당하는 일정이 없습니다
            </p>
          </div>
        ) : (
          <div className="flex flex-col gap-4">
            {filtered.map((item, index) => (
              <ScheduleCard key={item.id} item={item} index={index} />
            ))}
          </div>
        )}
      </main>
    </div>
  );
}
