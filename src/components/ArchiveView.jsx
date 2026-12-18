import React, { useMemo, useState } from 'react';
import {
  BookMarked,
  Calendar,
  Check,
  Copy,
  Database,
  Edit3,
  ExternalLink,
  FileText,
  Filter,
  Plus,
  Save,
  Search,
  Sparkles,
  Tag,
  Trash2,
  User,
  X,
} from 'lucide-react';
import { MathText } from './MathText';

const CATEGORY_OPTIONS = ['연구 노트', '수업 자료', '논문 리뷰'];

const CATEGORY_STYLES = {
  '연구 노트': 'bg-[#EDF2F8] text-[#2B4C7E] border-[#D2DEEE]',
  '수업 자료': 'bg-[#EAF4F0] text-[#25604B] border-[#C9E2D7]',
  '논문 리뷰': 'bg-[#FAF2E4] text-[#8A5A19] border-[#EAD8B8]',
};

function ArchiveDetailModal({
  item,
  isAdmin,
  isSampleMode,
  onClose,
  onEdit,
  onDelete,
}) {
  const [copied, setCopied] = useState(false);

  if (!item) return null;

  const handleCopyFormula = async () => {
    try {
      await navigator.clipboard.writeText(item.keyFormula || '');
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // 클립보드 권한 제한 시 무시
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#1C2434]/45 p-4 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-[#E6E1D6] bg-[#FDFCF9] p-6 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4">
          <div className="space-y-2">
            <span
              className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold ${
                CATEGORY_STYLES[item.category] ||
                'border-[#E2DDD2] bg-[#F2EFE9] text-[#4A5364]'
              }`}
            >
              {item.category}
            </span>
            <h2 className="text-xl font-bold leading-snug text-[#1C2434]">
              <MathText text={item.title} />
            </h2>
            <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-[#646D7E]">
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
            className="rounded-lg p-1.5 text-[#8A92A1] hover:bg-[#EFECE4] hover:text-[#4A5364] cursor-pointer"
            aria-label="상세 창 닫기"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="mt-5 space-y-5">
          <div>
            <h3 className="mb-1.5 text-xs font-bold uppercase tracking-wider text-[#8A92A1]">
              연구 요약
            </h3>
            <p className="text-sm leading-7 text-[#3B4454]">
              <MathText text={item.summary} />
            </p>
          </div>

          {item.keyFormula && (
            <div className="rounded-xl border border-[#E5DFD2] bg-[#F5F2EA] p-4">
              <div className="mb-2 flex items-center justify-between">
                <span className="text-xs font-bold text-[#4A5364]">
                  핵심 수식 (LaTeX)
                </span>
                <button
                  type="button"
                  onClick={handleCopyFormula}
                  className="inline-flex items-center gap-1 rounded-md border border-[#DDD7CA] bg-white px-2.5 py-1 text-xs font-medium text-[#4A5364] hover:bg-[#FAF8F3] cursor-pointer"
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-[#2C7259]" />
                      <span className="text-[#25604B]">복사됨</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      <span>수식 복사</span>
                    </>
                  )}
                </button>
              </div>
              <div className="rounded-lg border border-[#E6E1D6] bg-white px-3 py-2 text-[#1C2434]">
                <MathText text={item.keyFormula} />
              </div>
            </div>
          )}

          {item.pedagogicalNote && (
            <div className="rounded-xl border border-[#D4E0F0] bg-[#EEF3F9] p-4">
              <div className="mb-1 flex items-center gap-1.5 text-xs font-bold text-[#23416E]">
                <Sparkles className="h-3.5 w-3.5" />
                <span>수학교육적 시사점</span>
              </div>
              <p className="text-sm leading-6 text-[#253650]">
                <MathText text={item.pedagogicalNote} />
              </p>
            </div>
          )}

          <div>
            <h3 className="mb-2 text-xs font-bold uppercase tracking-wider text-[#8A92A1]">
              키워드 태그
            </h3>
            <div className="flex flex-wrap gap-1.5">
              {(item.tags || []).map((tag) => (
                <span
                  key={tag}
                  className="inline-flex items-center gap-1 rounded-full bg-[#EFECE4] px-2.5 py-1 text-xs font-medium text-[#4A5364]"
                >
                  #{tag}
                </span>
              ))}
            </div>
          </div>

          <div className="border-t border-[#EAE5DA] pt-4">
            <h3 className="mb-2.5 text-xs font-bold uppercase tracking-wider text-[#8A92A1]">
              외부 파일 · 논문 링크
            </h3>
            {(item.links || []).length === 0 ? (
              <p className="text-xs text-[#8A92A1]">등록된 외부 링크가 없습니다.</p>
            ) : (
              <div className="flex flex-wrap gap-2.5">
                {item.links.map((link, idx) => (
                  <a
                    key={`${link.url}-${idx}`}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl border border-[#D2DEEE] bg-[#EEF3F9] px-3.5 py-2 text-xs font-semibold text-[#23416E] transition hover:bg-[#E2EAF4]"
                  >
                    <FileText className="h-4 w-4" />
                    <span>{link.label}</span>
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                ))}
              </div>
            )}
          </div>

          {isAdmin && !isSampleMode && (
            <div className="flex justify-end gap-2 border-t border-[#EAE5DA] pt-4">
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onEdit(item);
                }}
                className="inline-flex items-center gap-1.5 rounded-xl border border-[#D2DEEE] bg-[#EEF3F9] px-3.5 py-2 text-xs font-semibold text-[#23416E] hover:bg-[#E2EAF4] cursor-pointer"
              >
                <Edit3 className="h-3.5 w-3.5" />
                <span>수정하기</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onDelete(item.id);
                }}
                className="inline-flex items-center gap-1.5 rounded-xl border border-[#EBCACA] bg-[#FBF1F1] px-3.5 py-2 text-xs font-semibold text-[#9B3B3B] hover:bg-[#F6E4E4] cursor-pointer"
              >
                <Trash2 className="h-3.5 w-3.5" />
                <span>삭제하기</span>
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function ArchiveFormModal({ initialItem, onClose, onSave }) {
  const today = new Date().toISOString().slice(0, 10);
  const [title, setTitle] = useState(initialItem?.title || '');
  const [category, setCategory] = useState(initialItem?.category || '연구 노트');
  const [authors, setAuthors] = useState(initialItem?.authors || '수학교육과 연구팀');
  const [date, setDate] = useState(initialItem?.date || today);
  const [summary, setSummary] = useState(initialItem?.summary || '');
  const [keyFormula, setKeyFormula] = useState(initialItem?.keyFormula || '');
  const [pedagogicalNote, setPedagogicalNote] = useState(
    initialItem?.pedagogicalNote || ''
  );
  const [tagsText, setTagsText] = useState(
    (initialItem?.tags || []).join(', ')
  );
  const [links, setLinks] = useState(
    initialItem?.links && initialItem.links.length > 0
      ? initialItem.links
      : [{ label: 'Google Drive 자료 (PDF)', url: '', type: 'drive' }]
  );
  const [submitting, setSubmitting] = useState(false);

  const addLinkRow = () => {
    setLinks((prev) => [...prev, { label: '', url: '', type: 'pdf' }]);
  };

  const updateLinkRow = (idx, field, value) => {
    setLinks((prev) =>
      prev.map((row, i) => (i === idx ? { ...row, [field]: value } : row))
    );
  };

  const removeLinkRow = (idx) => {
    setLinks((prev) => prev.filter((_, i) => i !== idx));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!title.trim() || !summary.trim()) {
      alert('제목과 연구 요약은 꼭 입력해 주세요.');
      return;
    }

    const parsedTags = tagsText
      .split(',')
      .map((t) => t.trim().replace(/^#/, ''))
      .filter(Boolean);

    const validLinks = links
      .filter((l) => l.url.trim())
      .map((l) => ({
        label: l.label.trim() || '외부 자료 링크',
        url: l.url.trim(),
        type: l.type || 'pdf',
      }));

    setSubmitting(true);
    try {
      await onSave({
        id: initialItem?.id || null,
        title: title.trim(),
        category,
        authors: authors.trim() || '수학교육과 연구실',
        date: date || today,
        summary: summary.trim(),
        keyFormula: keyFormula.trim(),
        pedagogicalNote: pedagogicalNote.trim(),
        tags: parsedTags.length > 0 ? parsedTags : ['연구자료'],
        links: validLinks,
      });
      onClose();
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#1C2434]/45 p-4 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="max-h-[92vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-[#E6E1D6] bg-[#FDFCF9] p-6 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-[#EAE5DA] pb-3">
          <h2 className="text-base font-bold text-[#1C2434]">
            {initialItem ? '연구 자료 수정' : '새 연구 자료 등록 (Firestore)'}
          </h2>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-1.5 text-[#8A92A1] hover:bg-[#EFECE4] hover:text-[#4A5364] cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="mt-4 space-y-4 text-sm">
          <div>
            <label className="mb-1 block text-xs font-semibold text-[#4A5364]">
              자료 제목 *
            </label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="예: 르장드르 다항식과 정적분 수업 지도안"
              className="w-full rounded-xl border border-[#DDD7CA] bg-white px-3 py-2 text-sm focus:border-[#2B4C7E] focus:outline-none"
              required
            />
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
            <div>
              <label className="mb-1 block text-xs font-semibold text-[#4A5364]">
                분류
              </label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full rounded-xl border border-[#DDD7CA] bg-white px-3 py-2 text-sm focus:border-[#2B4C7E] focus:outline-none"
              >
                {CATEGORY_OPTIONS.map((opt) => (
                  <option key={opt} value={opt}>
                    {opt}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="mb-1 block text-xs font-semibold text-[#4A5364]">
                작성자 / 연구팀
              </label>
              <input
                type="text"
                value={authors}
                onChange={(e) => setAuthors(e.target.value)}
                className="w-full rounded-xl border border-[#DDD7CA] bg-white px-3 py-2 text-sm focus:border-[#2B4C7E] focus:outline-none"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-semibold text-[#4A5364]">
                작성일
              </label>
              <input
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="w-full rounded-xl border border-[#DDD7CA] bg-white px-3 py-2 text-sm focus:border-[#2B4C7E] focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label className="mb-1 block text-xs font-semibold text-[#4A5364]">
              연구 요약 * (문장 속 수식은 $...$ 로 감싸세요)
            </label>
            <textarea
              rows={3}
              value={summary}
              onChange={(e) => setSummary(e.target.value)}
              placeholder="예: 리만 합 $\sum f(x_k^*)\Delta x$ 에서 정적분으로의 개념 연결을 다룬 수업 자료입니다."
              className="w-full rounded-xl border border-[#DDD7CA] bg-white p-3 text-sm focus:border-[#2B4C7E] focus:outline-none"
              required
            />
          </div>

          <div>
            <label className="mb-1 block text-xs font-semibold text-[#4A5364]">
              핵심 수식 (LaTeX, $$...$$ 권장)
            </label>
            <input
              type="text"
              value={keyFormula}
              onChange={(e) => setKeyFormula(e.target.value)}
              placeholder="예: $$\zeta(s) = \sum_{n=1}^{\infty} \frac{1}{n^s}$$"
              className="w-full rounded-xl border border-[#DDD7CA] bg-white px-3 py-2 font-mono text-xs focus:border-[#2B4C7E] focus:outline-none"
            />
            {keyFormula.trim() && (
              <div className="mt-2 rounded-xl border border-[#E5DFD2] bg-[#F5F2EA] px-3 py-2">
                <span className="block text-[11px] font-semibold text-[#646D7E]">
                  수식 미리보기
                </span>
                <MathText text={keyFormula} />
              </div>
            )}
          </div>

          <div>
            <label className="mb-1 block text-xs font-semibold text-[#4A5364]">
              수학교육적 시사점 (선택)
            </label>
            <textarea
              rows={2}
              value={pedagogicalNote}
              onChange={(e) => setPedagogicalNote(e.target.value)}
              placeholder="수업 적용 시 유의점이나 학생 오개념 포인트를 적어 주세요."
              className="w-full rounded-xl border border-[#DDD7CA] bg-white p-3 text-sm focus:border-[#2B4C7E] focus:outline-none"
            />
          </div>

          <div>
            <label className="mb-1 block text-xs font-semibold text-[#4A5364]">
              태그 (쉼표로 구분)
            </label>
            <input
              type="text"
              value={tagsText}
              onChange={(e) => setTagsText(e.target.value)}
              placeholder="예: 특수다항식, 정적분, 수업자료"
              className="w-full rounded-xl border border-[#DDD7CA] bg-white px-3 py-2 text-sm focus:border-[#2B4C7E] focus:outline-none"
            />
          </div>

          {/* 외부 URL 링크 입력 */}
          <div className="space-y-2 rounded-xl border border-[#E5DFD2] bg-[#F5F2EA]/80 p-3.5">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-[#4A5364]">
                외부 자료 링크 (Google Drive · arXiv · PDF 주소만 입력)
              </span>
              <button
                type="button"
                onClick={addLinkRow}
                className="inline-flex items-center gap-1 rounded-lg border border-[#DDD7CA] bg-white px-2.5 py-1 text-xs font-semibold text-[#2B4C7E] hover:bg-[#EEF3F9] cursor-pointer"
              >
                <Plus className="h-3.5 w-3.5" />
                링크 추가
              </button>
            </div>
            {links.map((link, idx) => (
              <div key={idx} className="grid grid-cols-1 gap-2 sm:grid-cols-12">
                <select
                  value={link.type}
                  onChange={(e) => updateLinkRow(idx, 'type', e.target.value)}
                  className="rounded-lg border border-[#DDD7CA] bg-white px-2 py-1.5 text-xs sm:col-span-3"
                >
                  <option value="drive">Drive PDF</option>
                  <option value="arxiv">arXiv</option>
                  <option value="pdf">자료 링크</option>
                </select>
                <input
                  type="text"
                  value={link.label}
                  onChange={(e) => updateLinkRow(idx, 'label', e.target.value)}
                  placeholder="버튼 이름 (예: 수업 PDF)"
                  className="rounded-lg border border-[#DDD7CA] bg-white px-2.5 py-1.5 text-xs sm:col-span-4"
                />
                <input
                  type="url"
                  value={link.url}
                  onChange={(e) => updateLinkRow(idx, 'url', e.target.value)}
                  placeholder="https://..."
                  className="rounded-lg border border-[#DDD7CA] bg-white px-2.5 py-1.5 text-xs sm:col-span-4"
                />
                <button
                  type="button"
                  onClick={() => removeLinkRow(idx)}
                  className="flex items-center justify-center rounded-lg border border-[#EBCACA] bg-white py-1.5 text-[#9B3B3B] hover:bg-[#FBF1F1] cursor-pointer sm:col-span-1"
                  aria-label="링크 삭제"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
              </div>
            ))}
          </div>

          <div className="flex justify-end gap-2 border-t border-[#EAE5DA] pt-3">
            <button
              type="button"
              onClick={onClose}
              className="rounded-xl border border-[#DDD7CA] bg-white px-4 py-2 text-xs font-semibold text-[#4A5364] hover:bg-[#F3EFE6] cursor-pointer"
            >
              취소
            </button>
            <button
              type="submit"
              disabled={submitting}
              className="inline-flex items-center gap-1.5 rounded-xl bg-[#2B4C7E] px-4 py-2 text-xs font-semibold text-white hover:bg-[#1F3A63] disabled:opacity-50 cursor-pointer"
            >
              <Save className="h-3.5 w-3.5" />
              <span>{submitting ? '저장중...' : 'Firestore에 저장'}</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default function ArchiveView({
  items,
  isAdmin,
  isSampleMode,
  missingSampleCount = 0,
  totalSampleCount = items.length,
  loading,
  onSaveArchive,
  onDeleteArchive,
  onSeedSamples,
}) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('전체');
  const [selectedTag, setSelectedTag] = useState('전체');
  const [detailItem, setDetailItem] = useState(null);
  const [formModalState, setFormModalState] = useState({
    open: false,
    item: null,
  });
  const [seeding, setSeeding] = useState(false);

  const categories = ['전체', ...CATEGORY_OPTIONS];

  const allTags = useMemo(() => {
    const counts = new Map();
    items.forEach((item) => {
      (item.tags || []).forEach((tag) => {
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
        selectedTag === '전체' || (item.tags || []).includes(selectedTag);
      const matchQuery =
        !q ||
        item.title.toLowerCase().includes(q) ||
        item.summary.toLowerCase().includes(q) ||
        (item.authors || '').toLowerCase().includes(q) ||
        (item.tags || []).some((t) => t.toLowerCase().includes(q));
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

  const handleSeed = async () => {
    setSeeding(true);
    try {
      await onSeedSamples();
    } finally {
      setSeeding(false);
    }
  };

  const handleDeleteClick = async (id) => {
    if (!window.confirm('이 연구 자료를 Firestore에서 삭제할까요?')) return;
    await onDeleteArchive(id);
  };

  return (
    <section className="space-y-6">
      {/* DB 비어있을 때 샘플 미리보기 안내 */}
      {isSampleMode && !loading && (
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#D2DEEE] bg-[#EEF3F9] px-4 py-3 text-xs text-[#23416E]">
          <div className="flex items-center gap-2">
            <Database className="h-4 w-4 shrink-0 text-[#2B4C7E]" />
            <span>
              현재 Firestore가 비어 있어 <strong>기본 샘플 {totalSampleCount}건</strong>을 미리보기로 표시 중입니다.
            </span>
          </div>
          {isAdmin && (
            <button
              type="button"
              onClick={handleSeed}
              disabled={seeding}
              className="rounded-lg bg-[#2B4C7E] px-3 py-1.5 text-xs font-semibold text-white hover:bg-[#1F3A63] disabled:opacity-50 cursor-pointer"
            >
              {seeding ? '올리는 중...' : `샘플 ${totalSampleCount}건 Firestore에 저장하기`}
            </button>
          )}
        </div>
      )}

      {/* 이미 DB가 있을 때 새로 보충된 기본 자료가 있으면 1클릭 추가 안내 */}
      {!isSampleMode && isAdmin && missingSampleCount > 0 && !loading && (
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#C9E2D7] bg-[#EAF4F0] px-4 py-3 text-xs text-[#25604B]">
          <div className="flex items-center gap-2">
            <Database className="h-4 w-4 shrink-0 text-[#2C7259]" />
            <span>
              복소함수론 등 새로 보충된 기본 수업자료 <strong>{missingSampleCount}건</strong>을 Firestore에 바로 추가할 수 있습니다.
            </span>
          </div>
          <button
            type="button"
            onClick={handleSeed}
            disabled={seeding}
            className="rounded-lg bg-[#25604B] px-3 py-1.5 text-xs font-semibold text-white hover:bg-[#1D4C3B] disabled:opacity-50 cursor-pointer"
          >
            {seeding ? '추가 중...' : `새 자료 ${missingSampleCount}건 Firestore에 추가하기`}
          </button>
        </div>
      )}

      {/* 안내 배너 + 검색/필터 박스 */}
      <div className="space-y-4 rounded-2xl border border-[#E6E1D6] bg-[#FDFCF9] p-5 shadow-[0_2px_10px_rgba(28,36,52,0.04)]">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="flex items-center gap-2 text-base font-bold text-[#1C2434]">
              <BookMarked className="h-4 w-4 text-[#2B4C7E]" />
              <span>수학교육 연구 자료실</span>
            </h2>
            <p className="mt-0.5 text-xs text-[#646D7E]">
              특수다항식, 복소함수론, 정적분 수업 자료, 제타함수 노트 및 외부 논문·PDF 링크를 탐색하세요.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <div className="relative w-full sm:w-64">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#8A92A1]" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="제목, 키워드, 수식 검색..."
                className="w-full rounded-xl border border-[#DDD7CA] bg-[#F8F6F1] py-2 pl-9 pr-8 text-sm text-[#1C2434] placeholder-[#8A92A1] focus:border-[#2B4C7E] focus:bg-white focus:outline-none"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#8A92A1] hover:text-[#4A5364] cursor-pointer"
                  aria-label="검색어 지우기"
                >
                  <X className="h-4 w-4" />
                </button>
              )}
            </div>

            {isAdmin && (
              <button
                type="button"
                onClick={() => setFormModalState({ open: true, item: null })}
                className="inline-flex items-center gap-1.5 rounded-xl bg-[#2B4C7E] px-3.5 py-2 text-xs font-semibold text-white transition hover:bg-[#1F3A63] cursor-pointer"
              >
                <Plus className="h-4 w-4" />
                <span>새 연구 자료 등록</span>
              </button>
            )}
          </div>
        </div>

        {/* 자료 유형 필터 */}
        <div className="flex flex-wrap items-center gap-2 border-t border-[#EAE5DA] pt-3">
          <span className="mr-1 inline-flex items-center gap-1 text-xs font-semibold text-[#646D7E]">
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
                  ? 'bg-[#2B4C7E] text-white shadow-2xs'
                  : 'bg-[#F1EEE7] text-[#525B6B] hover:bg-[#E7E2D8]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* 태그 필터 */}
        <div className="flex flex-wrap items-center gap-1.5">
          <span className="mr-1 inline-flex items-center gap-1 text-xs font-semibold text-[#646D7E]">
            <Tag className="h-3.5 w-3.5" />
            태그:
          </span>
          <button
            type="button"
            onClick={() => setSelectedTag('전체')}
            className={`rounded-full px-3 py-1 text-xs font-medium transition cursor-pointer ${
              selectedTag === '전체'
                ? 'bg-[#2B4C7E] text-white'
                : 'bg-[#F1EEE7] text-[#525B6B] hover:bg-[#E7E2D8]'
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
                  ? 'bg-[#2B4C7E] text-white'
                  : 'bg-[#F1EEE7] text-[#525B6B] hover:bg-[#E7E2D8]'
              }`}
            >
              #{tag} ({count})
            </button>
          ))}
          {hasActiveFilters && (
            <button
              type="button"
              onClick={resetFilters}
              className="ml-auto text-xs font-semibold text-[#2B4C7E] hover:underline cursor-pointer"
            >
              필터 초기화
            </button>
          )}
        </div>
      </div>

      {/* 결과 카운트 */}
      <div className="flex items-center justify-between px-1 text-xs text-[#646D7E]">
        <span>
          총 <strong className="text-[#1C2434]">{filteredItems.length}</strong>건의 연구 자료
        </span>
        {loading && <span className="text-[#2B4C7E]">Firestore 불러오는 중...</span>}
      </div>

      {/* 아카이브 카드 그리드 */}
      {filteredItems.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-[#D7D1C4] bg-[#FDFCF9] p-12 text-center">
          <p className="text-sm font-semibold text-[#3B4454]">
            조건에 맞는 연구 자료가 없습니다.
          </p>
          <p className="mt-1 text-xs text-[#646D7E]">
            검색어를 바꾸거나 필터를 초기화해 보세요.
          </p>
          <button
            type="button"
            onClick={resetFilters}
            className="mt-4 rounded-xl bg-[#2B4C7E] px-4 py-2 text-xs font-semibold text-white hover:bg-[#1F3A63] cursor-pointer"
          >
            전체 자료 다시 보기
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          {filteredItems.map((item) => (
            <article
              key={item.id}
              className="flex flex-col justify-between rounded-2xl border border-[#E6E1D6] bg-[#FDFCF9] p-5 shadow-[0_2px_10px_rgba(28,36,52,0.04)] transition hover:border-[#C7D3E6] hover:shadow-[0_6px_20px_rgba(43,76,126,0.08)]"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span
                    className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold ${
                      CATEGORY_STYLES[item.category] ||
                      'border-[#E2DDD2] bg-[#F2EFE9] text-[#4A5364]'
                    }`}
                  >
                    {item.category}
                  </span>
                  <span className="text-xs text-[#8A92A1]">{item.date}</span>
                </div>

                <h3 className="mt-3 text-base font-bold leading-snug text-[#1C2434]">
                  <MathText text={item.title} />
                </h3>

                <p className="mt-1 text-xs text-[#646D7E]">{item.authors}</p>

                <p className="mt-3 text-sm leading-6 text-[#4A5364]">
                  <MathText text={item.summary} />
                </p>

                {item.keyFormula && (
                  <div className="mt-3.5 rounded-xl border border-[#E7E2D6] bg-[#F5F2EA] px-3.5 py-2.5 text-[#1C2434]">
                    <MathText text={item.keyFormula} />
                  </div>
                )}

                <div className="mt-3.5 flex flex-wrap gap-1.5">
                  {(item.tags || []).map((tag) => (
                    <button
                      key={tag}
                      type="button"
                      onClick={() => setSelectedTag(tag)}
                      className="rounded-full bg-[#F1EEE7] px-2.5 py-0.5 text-xs font-medium text-[#525B6B] hover:bg-[#E7EEF7] hover:text-[#2B4C7E] cursor-pointer"
                    >
                      #{tag}
                    </button>
                  ))}
                </div>
              </div>

              {/* 하단 외부 링크 & 관리자/상세 버튼 */}
              <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-[#EAE5DA] pt-3.5">
                <div className="flex flex-wrap gap-1.5">
                  {(item.links || []).map((link, idx) => (
                    <a
                      key={`${link.url}-${idx}`}
                      href={link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 rounded-lg border border-[#DDD7CA] bg-white px-2.5 py-1.5 text-xs font-medium text-[#4A5364] transition hover:border-[#B9C9E0] hover:bg-[#F3F7FC] hover:text-[#23416E]"
                    >
                      <span>
                        {link.type === 'arxiv'
                          ? 'arXiv'
                          : link.type === 'drive'
                          ? 'Drive PDF'
                          : '자료 링크'}
                      </span>
                      <ExternalLink className="h-3 w-3" />
                    </a>
                  ))}
                </div>

                <div className="flex items-center gap-1.5">
                  {isAdmin && !isSampleMode && (
                    <>
                      <button
                        type="button"
                        onClick={() => setFormModalState({ open: true, item })}
                        className="rounded-lg border border-[#DDD7CA] bg-white p-1.5 text-[#5B6475] hover:border-[#B9C9E0] hover:text-[#2B4C7E] cursor-pointer"
                        title="수정"
                      >
                        <Edit3 className="h-3.5 w-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDeleteClick(item.id)}
                        className="rounded-lg border border-[#DDD7CA] bg-white p-1.5 text-[#5B6475] hover:border-[#E5B8B8] hover:text-[#9B3B3B] cursor-pointer"
                        title="삭제"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </>
                  )}
                  <button
                    type="button"
                    onClick={() => setDetailItem(item)}
                    className="rounded-lg bg-[#2B4C7E] px-3.5 py-1.5 text-xs font-semibold text-white transition hover:bg-[#1F3A63] cursor-pointer"
                  >
                    상세 보기
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}

      <ArchiveDetailModal
        item={detailItem}
        isAdmin={isAdmin}
        isSampleMode={isSampleMode}
        onClose={() => setDetailItem(null)}
        onEdit={(item) => setFormModalState({ open: true, item })}
        onDelete={handleDeleteClick}
      />

      {formModalState.open && (
        <ArchiveFormModal
          initialItem={formModalState.item}
          onClose={() => setFormModalState({ open: false, item: null })}
          onSave={onSaveArchive}
        />
      )}
    </section>
  );
}
