import React, { useMemo, useState } from 'react';
import {
  BookMarked,
  Calendar,
  Check,
  Copy,
  ExternalLink,
  FileText,
  Filter,
  Search,
  Sparkles,
  Tag,
  User,
  X,
} from 'lucide-react';
import { MathText } from './MathText';

const CATEGORY_STYLES = {
  '연구 노트': 'bg-indigo-50 text-indigo-700 border-indigo-200',
  '수업 자료': 'bg-emerald-50 text-emerald-700 border-emerald-200',
  '논문 리뷰': 'bg-amber-50 text-amber-800 border-amber-200',
};

function ArchiveDetailModal({ item, onClose }) {
  const [copied, setCopied] = useState(false);

  if (!item) return null;

  const handleCopyFormula = async () => {
    try {
      await navigator.clipboard.writeText(item.keyFormula);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // 클립보드 권한 제한 시 무시
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-slate-200 bg-white p-6 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4">
          <div className="space-y-2">
            <span
              className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold ${
                CATEGORY_STYLES[item.category] || 'bg-slate-100 text-slate-700 border-slate-200'
              }`}
            >
              {item.category}
            </span>
            <h2 className="text-xl font-bold leading-snug text-slate-900">
              <MathText text={item.title} />
            </h2>
            <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-slate-500">
              <span className="inline-flex items-center gap-1">
                <User className="h-3.5 w-3.5" />
                {item.authors}
              </span>
              <span className="inline-flex items-center gap-1">
                <Calendar className="h-3.5 w-3.5" />
                {item.date}
              </span>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-600 cursor-pointer"
            aria-label="상세 창 닫기"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="mt-5 space-y-5">
          <div>
            <h3 className="mb-1.5 text-xs font-bold uppercase tracking-wider text-slate-400">
              연구 요약
            </h3>
            <p className="text-sm leading-7 text-slate-700">
              <MathText text={item.summary} />
            </p>
          </div>

          <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
            <div className="mb-2 flex items-center justify-between">
              <span className="text-xs font-bold text-slate-600">핵심 수식 (LaTeX)</span>
              <button
                type="button"
                onClick={handleCopyFormula}
                className="inline-flex items-center gap-1 rounded-md border border-slate-200 bg-white px-2 py-1 text-xs font-medium text-slate-600 hover:bg-slate-100 cursor-pointer"
              >
                {copied ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-emerald-600" />
                    <span className="text-emerald-600">복사됨</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" />
                    <span>수식 복사</span>
                  </>
                )}
              </button>
            </div>
            <div className="rounded-lg bg-white px-3 py-2 border border-slate-200/70 text-slate-900">
              <MathText text={item.keyFormula} />
            </div>
          </div>

          {item.pedagogicalNote && (
            <div className="rounded-xl border border-indigo-100 bg-indigo-50/60 p-4">
              <div className="mb-1 flex items-center gap-1.5 text-xs font-bold text-indigo-800">
                <Sparkles className="h-3.5 w-3.5" />
                <span>수학교육적 시사점</span>
              </div>
              <p className="text-sm leading-6 text-indigo-950">
                <MathText text={item.pedagogicalNote} />
              </p>
            </div>
          )}

          <div>
            <h3 className="mb-2 text-xs font-bold uppercase tracking-wider text-slate-400">
              키워드 태그
            </h3>
            <div className="flex flex-wrap gap-1.5">
              {item.tags.map((tag) => (
                <span
                  key={tag}
                  className="inline-flex items-center gap-1 rounded-full bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-700"
                >
                  #{tag}
                </span>
              ))}
            </div>
          </div>

          <div className="border-t border-slate-100 pt-4">
            <h3 className="mb-2.5 text-xs font-bold uppercase tracking-wider text-slate-400">
              외부 파일 · 논문 링크
            </h3>
            <div className="flex flex-wrap gap-2.5">
              {item.links.map((link) => (
                <a
                  key={link.label}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl border border-indigo-200 bg-indigo-50 px-3.5 py-2 text-xs font-semibold text-indigo-700 transition hover:bg-indigo-100"
                >
                  <FileText className="h-4 w-4" />
                  <span>{link.label}</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function ArchiveView({ items }) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('전체');
  const [selectedTag, setSelectedTag] = useState('전체');
  const [detailItem, setDetailItem] = useState(null);

  const categories = ['전체', '연구 노트', '수업 자료', '논문 리뷰'];

  const allTags = useMemo(() => {
    const counts = new Map();
    items.forEach((item) => {
      item.tags.forEach((tag) => {
        counts.set(tag, (counts.get(tag) || 0) + 1);
      });
    });
    return Array.from(counts.entries());
  }, [items]);

  const filteredItems = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return items.filter((item) => {
      const matchCategory =
        selectedCategory === '전체' || item.category === selectedCategory;
      const matchTag =
        selectedTag === '전체' || item.tags.includes(selectedTag);
      const matchQuery =
        !q ||
        item.title.toLowerCase().includes(q) ||
        item.summary.toLowerCase().includes(q) ||
        item.authors.toLowerCase().includes(q) ||
        item.tags.some((t) => t.toLowerCase().includes(q));
      return matchCategory && matchTag && matchQuery;
    });
  }, [items, searchQuery, selectedCategory, selectedTag]);

  const hasActiveFilters =
    searchQuery.trim() !== '' ||
    selectedCategory !== '전체' ||
    selectedTag !== '전체';

  const resetFilters = () => {
    setSearchQuery('');
    setSelectedCategory('전체');
    setSelectedTag('전체');
  };

  return (
    <section className="space-y-6">
      {/* 안내 배너 + 검색/필터 박스 */}
      <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs space-y-4">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
              <BookMarked className="h-4 w-4 text-indigo-600" />
              <span>수학교육 연구 자료실 (샘플 데이터)</span>
            </h2>
            <p className="mt-0.5 text-xs text-slate-500">
              특수다항식, 정적분 수업 자료, 제타함수 노트 및 외부 논문·PDF 링크를 한곳에서 탐색하세요.
            </p>
          </div>

          <div className="relative w-full sm:w-72">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="제목, 키워드, 수식 내용 검색..."
              className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2 pl-9 pr-8 text-sm text-slate-800 placeholder-slate-400 focus:border-indigo-500 focus:bg-white focus:outline-none"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 cursor-pointer"
                aria-label="검색어 지우기"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>
        </div>

        {/* 자료 유형 필터 */}
        <div className="flex flex-wrap items-center gap-2 border-t border-slate-100 pt-3">
          <span className="inline-flex items-center gap-1 text-xs font-semibold text-slate-500 mr-1">
            <Filter className="h-3.5 w-3.5" />
            분류:
          </span>
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedCategory(cat)}
              className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition cursor-pointer ${
                selectedCategory === cat
                  ? 'bg-slate-900 text-white'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* 태그 필터 */}
        <div className="flex flex-wrap items-center gap-1.5">
          <span className="inline-flex items-center gap-1 text-xs font-semibold text-slate-500 mr-1">
            <Tag className="h-3.5 w-3.5" />
            태그:
          </span>
          <button
            type="button"
            onClick={() => setSelectedTag('전체')}
            className={`rounded-full px-3 py-1 text-xs font-medium transition cursor-pointer ${
              selectedTag === '전체'
                ? 'bg-indigo-600 text-white'
                : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
            }`}
          >
            전체 ({items.length})
          </button>
          {allTags.map(([tag, count]) => (
            <button
              key={tag}
              type="button"
              onClick={() => setSelectedTag(selectedTag === tag ? '전체' : tag)}
              className={`rounded-full px-3 py-1 text-xs font-medium transition cursor-pointer ${
                selectedTag === tag
                  ? 'bg-indigo-600 text-white'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              #{tag} ({count})
            </button>
          ))}
          {hasActiveFilters && (
            <button
              type="button"
              onClick={resetFilters}
              className="ml-auto text-xs font-semibold text-indigo-600 hover:underline cursor-pointer"
            >
              필터 초기화
            </button>
          )}
        </div>
      </div>

      {/* 결과 카운트 */}
      <div className="flex items-center justify-between text-xs text-slate-500 px-1">
        <span>
          총 <strong className="text-slate-800">{filteredItems.length}</strong>건의 연구 자료
        </span>
      </div>

      {/* 아카이브 카드 그리드 */}
      {filteredItems.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-12 text-center">
          <p className="text-sm font-semibold text-slate-700">
            조건에 맞는 연구 자료가 없습니다.
          </p>
          <p className="mt-1 text-xs text-slate-500">
            검색어를 바꾸거나 필터를 초기화해 보세요.
          </p>
          <button
            type="button"
            onClick={resetFilters}
            className="mt-4 rounded-xl bg-indigo-600 px-4 py-2 text-xs font-semibold text-white hover:bg-indigo-700 cursor-pointer"
          >
            전체 자료 다시 보기
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          {filteredItems.map((item) => (
            <article
              key={item.id}
              className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 shadow-xs transition hover:border-indigo-200 hover:shadow-md"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span
                    className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold ${
                      CATEGORY_STYLES[item.category] ||
                      'bg-slate-100 text-slate-700 border-slate-200'
                    }`}
                  >
                    {item.category}
                  </span>
                  <span className="text-xs text-slate-400">{item.date}</span>
                </div>

                <h3 className="mt-3 text-base font-bold leading-snug text-slate-900">
                  <MathText text={item.title} />
                </h3>

                <p className="mt-1 text-xs text-slate-500">{item.authors}</p>

                <p className="mt-3 text-sm leading-6 text-slate-600">
                  <MathText text={item.summary} />
                </p>

                {/* 핵심 수식 미리보기 박스 */}
                <div className="mt-3.5 rounded-xl border border-slate-200/80 bg-slate-50 px-3 py-2 text-slate-800">
                  <MathText text={item.keyFormula} />
                </div>

                {/* 태그 목록 */}
                <div className="mt-3.5 flex flex-wrap gap-1.5">
                  {item.tags.map((tag) => (
                    <button
                      key={tag}
                      type="button"
                      onClick={() => setSelectedTag(tag)}
                      className="rounded-full bg-slate-100 px-2.5 py-0.5 text-xs font-medium text-slate-600 hover:bg-indigo-50 hover:text-indigo-700 cursor-pointer"
                    >
                      #{tag}
                    </button>
                  ))}
                </div>
              </div>

              {/* 하단 외부 링크 & 상세 보기 */}
              <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 pt-3.5">
                <div className="flex flex-wrap gap-1.5">
                  {item.links.map((link) => (
                    <a
                      key={link.label}
                      href={link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-medium text-slate-700 transition hover:border-indigo-300 hover:text-indigo-700"
                    >
                      <span>{link.type === 'arxiv' ? 'arXiv' : link.type === 'drive' ? 'Drive PDF' : '자료 링크'}</span>
                      <ExternalLink className="h-3 w-3" />
                    </a>
                  ))}
                </div>

                <button
                  type="button"
                  onClick={() => setDetailItem(item)}
                  className="rounded-lg bg-indigo-600 px-3.5 py-1.5 text-xs font-semibold text-white transition hover:bg-indigo-700 cursor-pointer"
                >
                  상세 보기
                </button>
              </div>
            </article>
          ))}
        </div>
      )}

      <ArchiveDetailModal item={detailItem} onClose={() => setDetailItem(null)} />
    </section>
  );
}
