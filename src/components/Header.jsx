import React from 'react';
import {
  BookOpen,
  Lightbulb,
  LogIn,
  LogOut,
  ShieldCheck,
  Sigma,
  UserCheck,
} from 'lucide-react';

export default function Header({
  activeTab,
  onTabChange,
  archiveCount,
  ideaCount,
  user,
  isAdmin,
  authLoading,
  onLogin,
  onLogout,
}) {
  return (
    <header className="sticky top-0 z-30 border-b border-slate-200/80 bg-white/90 backdrop-blur-md">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* 상단 타이틀 + Google 로그인/로그아웃 영역 */}
        <div className="flex flex-wrap items-center justify-between gap-3 py-4">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-600 text-white shadow-sm">
              <Sigma className="h-5 w-5" />
            </div>
            <div>
              <h1 className="text-lg font-bold tracking-tight text-slate-900 sm:text-xl">
                수학교육과 연구 아카이브
              </h1>
              <p className="text-xs text-slate-500">
                연구 노트 · 수업 자료 · 콘텐츠 아이디어 스튜디오
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {user ? (
              <>
                <div
                  className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-semibold ${
                    isAdmin
                      ? 'border-emerald-200 bg-emerald-50 text-emerald-800'
                      : 'border-amber-200 bg-amber-50 text-amber-800'
                  }`}
                >
                  {isAdmin ? (
                    <ShieldCheck className="h-3.5 w-3.5 text-emerald-600" />
                  ) : (
                    <UserCheck className="h-3.5 w-3.5 text-amber-600" />
                  )}
                  <span>
                    {isAdmin ? '관리자' : '열람 전용'} · {user.email}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={onLogout}
                  disabled={authLoading}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 transition hover:bg-slate-100 disabled:opacity-50 cursor-pointer"
                >
                  <LogOut className="h-3.5 w-3.5" />
                  <span>로그아웃</span>
                </button>
              </>
            ) : (
              <button
                type="button"
                onClick={onLogin}
                disabled={authLoading}
                className="inline-flex items-center gap-1.5 rounded-lg border border-indigo-200 bg-indigo-50 px-3.5 py-2 text-xs font-semibold text-indigo-700 transition hover:bg-indigo-100 disabled:opacity-50 cursor-pointer"
              >
                <LogIn className="h-3.5 w-3.5" />
                <span>{authLoading ? '로그인 확인중...' : '관리자 Google 로그인'}</span>
              </button>
            )}
          </div>
        </div>

        {/* 탭 전환 영역 */}
        <nav className="-mb-px flex gap-2 sm:gap-4" aria-label="주요 메뉴">
          <button
            type="button"
            onClick={() => onTabChange('archive')}
            className={`inline-flex items-center gap-2 border-b-2 px-3 py-2.5 text-sm font-semibold transition cursor-pointer ${
              activeTab === 'archive'
                ? 'border-indigo-600 text-indigo-600'
                : 'border-transparent text-slate-500 hover:border-slate-300 hover:text-slate-800'
            }`}
          >
            <BookOpen className="h-4 w-4" />
            <span>연구 아카이브</span>
            <span
              className={`rounded-full px-2 py-0.5 text-xs ${
                activeTab === 'archive'
                  ? 'bg-indigo-100 text-indigo-700'
                  : 'bg-slate-100 text-slate-600'
              }`}
            >
              {archiveCount}
            </span>
          </button>

          <button
            type="button"
            onClick={() => onTabChange('ideas')}
            className={`inline-flex items-center gap-2 border-b-2 px-3 py-2.5 text-sm font-semibold transition cursor-pointer ${
              activeTab === 'ideas'
                ? 'border-indigo-600 text-indigo-600'
                : 'border-transparent text-slate-500 hover:border-slate-300 hover:text-slate-800'
            }`}
          >
            <Lightbulb className="h-4 w-4" />
            <span>콘텐츠 아이디어·초고</span>
            <span
              className={`rounded-full px-2 py-0.5 text-xs ${
                activeTab === 'ideas'
                  ? 'bg-indigo-100 text-indigo-700'
                  : 'bg-slate-100 text-slate-600'
              }`}
            >
              {ideaCount}
            </span>
          </button>
        </nav>
      </div>
    </header>
  );
}
