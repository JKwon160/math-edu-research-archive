import React from 'react';
import { CloudOff, Info, ShieldCheck, X } from 'lucide-react';

export default function AdminModal({ isOpen, onClose }) {
  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-6 shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
              <ShieldCheck className="h-5 w-5" />
            </div>
            <div>
              <h2 className="text-base font-bold text-slate-900">
                관리자 로그인 안내 (준비중)
              </h2>
              <p className="text-xs text-slate-500">
                다음 단계에서 클라우드 연동 예정
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-600 cursor-pointer"
            aria-label="닫기"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="mt-4 space-y-3 text-sm leading-relaxed text-slate-600">
          <div className="rounded-xl border border-amber-200 bg-amber-50/70 p-3.5 text-amber-900">
            <div className="flex items-center gap-2 font-semibold text-xs mb-1">
              <CloudOff className="h-4 w-4 shrink-0" />
              <span>현재는 1단계 샘플 데이터 모드입니다</span>
            </div>
            <p className="text-xs leading-5">
              아직 <strong>Firebase 로그인·데이터베이스</strong>와{' '}
              <strong>Gemini AI 도우미</strong>가 연결되지 않은 상태입니다.
            </p>
          </div>

          <div className="rounded-xl border border-slate-200 bg-slate-50 p-3.5 text-xs space-y-1.5">
            <div className="flex items-center gap-1.5 font-semibold text-slate-800">
              <Info className="h-4 w-4 text-indigo-600 shrink-0" />
              <span>지금 바로 사용할 수 있는 기능</span>
            </div>
            <ul className="list-disc pl-5 space-y-1 text-slate-600">
              <li>연구 아카이브 카드·상세 보기, 태그 필터, 수식 렌더링 확인</li>
              <li>Google Drive · arXiv 외부 자료 링크 바로 열기</li>
              <li>콘텐츠 아이디어·초고 작성/수정/삭제 (현재 브라우저에 자동 저장)</li>
            </ul>
          </div>
        </div>

        <div className="mt-5 flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="rounded-xl bg-indigo-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-indigo-700 cursor-pointer"
          >
            확인했어요
          </button>
        </div>
      </div>
    </div>
  );
}
