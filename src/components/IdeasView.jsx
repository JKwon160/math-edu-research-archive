import React, { useMemo, useRef, useState } from 'react';
import {
  CheckCircle2,
  Database,
  Edit3,
  Eye,
  FilePlus2,
  Lock,
  Save,
  Search,
  Sparkles,
  Trash2,
} from 'lucide-react';
import { MarkdownPreview } from './MathText';

const STATUS_STYLES = {
  아이디어: 'bg-sky-50 text-sky-700 border-sky-200',
  '초고 작성중': 'bg-amber-50 text-amber-800 border-amber-200',
  '검토 완료': 'bg-emerald-50 text-emerald-700 border-emerald-200',
};

const STATUS_OPTIONS = ['아이디어', '초고 작성중', '검토 완료'];

export default function IdeasView({
  ideas,
  isAdmin,
  isSampleMode,
  loading,
  onSaveIdea,
  onDeleteIdea,
  onSeedSamples,
}) {
  const [selectedId, setSelectedId] = useState(ideas[0]?.id || null);
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('전체');
  const [isEditing, setIsEditing] = useState(false);
  const [viewMode, setViewMode] = useState('split');
  const [saveNotice, setSaveNotice] = useState('');
  const [saving, setSaving] = useState(false);
  const [seeding, setSeeding] = useState(false);

  // 편집 폼 상태
  const [draftTitle, setDraftTitle] = useState('');
  const [draftStatus, setDraftStatus] = useState('아이디어');
  const [draftTagsText, setDraftTagsText] = useState('');
  const [draftContent, setDraftContent] = useState('');
  const [editingTargetId, setEditingTargetId] = useState(null);

  const textareaRef = useRef(null);

  const selectedIdea = useMemo(
    () => ideas.find((item) => item.id === selectedId) || ideas[0] || null,
    [ideas, selectedId]
  );

  const filteredIdeas = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return ideas.filter((item) => {
      const matchStatus =
        statusFilter === '전체' || item.status === statusFilter;
      const matchQuery =
        !q ||
        item.title.toLowerCase().includes(q) ||
        item.content.toLowerCase().includes(q) ||
        (item.tags || []).some((t) => t.toLowerCase().includes(q));
      return matchStatus && matchQuery;
    });
  }, [ideas, searchQuery, statusFilter]);

  const showToast = (msg) => {
    setSaveNotice(msg);
    setTimeout(() => setSaveNotice(''), 2500);
  };

  const startNewDraft = () => {
    if (!isAdmin) return;
    setEditingTargetId(null);
    setDraftTitle('');
    setDraftStatus('아이디어');
    setDraftTagsText('수학교육, 새아이디어');
    setDraftContent(
      `# 새로운 수학교육 콘텐츠 아이디어\n\n핵심 수식 예시: $\\int_0^1 x^2\\,dx = \\frac{1}{3}$\n\n## 다루고 싶은 포인트\n- 학생들이 자주 헷갈리는 개념 정리\n- 시각적 직관과 엄밀한 정의 연결\n\n> 메모를 자유롭게 수정한 뒤 '저장하기'를 눌러보세요.`
    );
    setIsEditing(true);
    setViewMode('split');
  };

  const startEditSelected = () => {
    if (!isAdmin || !selectedIdea || isSampleMode) return;
    setEditingTargetId(selectedIdea.id);
    setDraftTitle(selectedIdea.title);
    setDraftStatus(selectedIdea.status);
    setDraftTagsText((selectedIdea.tags || []).join(', '));
    setDraftContent(selectedIdea.content);
    setIsEditing(true);
    setViewMode('split');
  };

  const handleSave = async (e) => {
    e.preventDefault();
    if (!isAdmin) return;
    if (!draftTitle.trim()) {
      alert('제목을 입력해 주세요.');
      return;
    }

    const parsedTags = draftTagsText
      .split(',')
      .map((t) => t.trim().replace(/^#/, ''))
      .filter(Boolean);

    setSaving(true);
    try {
      const savedId = await onSaveIdea({
        id: editingTargetId,
        title: draftTitle.trim(),
        status: draftStatus,
        tags: parsedTags.length > 0 ? parsedTags : ['메모'],
        content: draftContent,
      });
      if (savedId) setSelectedId(savedId);
      setIsEditing(false);
      showToast('Firestore에 안전하게 저장되었습니다.');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id) => {
    if (!isAdmin || isSampleMode) return;
    if (!window.confirm('이 아이디어 초고를 Firestore에서 삭제할까요?')) return;
    await onDeleteIdea(id);
    if (editingTargetId === id) {
      setIsEditing(false);
    }
    showToast('초고가 삭제되었습니다.');
  };

  const handleSeed = async () => {
    setSeeding(true);
    try {
      await onSeedSamples();
      showToast('샘플 초고 3건을 Firestore에 저장했습니다.');
    } finally {
      setSeeding(false);
    }
  };

  const insertSnippet = (snippet) => {
    const el = textareaRef.current;
    if (!el) {
      setDraftContent((prev) => prev + '\n' + snippet);
      return;
    }
    const start = el.selectionStart;
    const end = el.selectionEnd;
    const next =
      draftContent.slice(0, start) + snippet + draftContent.slice(end);
    setDraftContent(next);
    requestAnimationFrame(() => {
      el.focus();
      const pos = start + snippet.length;
      el.setSelectionRange(pos, pos);
    });
  };

  return (
    <section className="space-y-4">
      {/* DB 비어있을 때 샘플 미리보기 안내 */}
      {isSampleMode && !loading && (
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-indigo-200 bg-indigo-50/70 px-4 py-3 text-xs text-indigo-950">
          <div className="flex items-center gap-2">
            <Database className="h-4 w-4 text-indigo-600 shrink-0" />
            <span>
              현재 Firestore <code>ideas</code> 컬렉션이 비어 있어{' '}
              <strong>기본 샘플 초고 3건</strong>을 미리보기로 표시 중입니다.
            </span>
          </div>
          {isAdmin && (
            <button
              type="button"
              onClick={handleSeed}
              disabled={seeding}
              className="rounded-lg bg-indigo-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-indigo-700 disabled:opacity-50 cursor-pointer"
            >
              {seeding ? '올리는 중...' : '샘플 3건 Firestore에 저장하기'}
            </button>
          )}
        </div>
      )}

      {/* 상단 안내 바 */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-white px-5 py-4 shadow-xs">
        <div>
          <h2 className="text-base font-bold text-slate-900">
            콘텐츠 아이디어 &amp; 마크다운 초고 스튜디오
          </h2>
          <p className="text-xs text-slate-500">
            {isAdmin
              ? '관리자 권한으로 로그인되어 초고 작성·수정·삭제 내용이 Firestore에 실시간 저장됩니다.'
              : '방문자는 공개된 아이디어 초고를 열람할 수 있습니다. (작성·수정은 관리자 로그인 시 활성화)'}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {saveNotice && (
            <span className="inline-flex items-center gap-1 rounded-lg bg-emerald-50 px-3 py-1.5 text-xs font-semibold text-emerald-700">
              <CheckCircle2 className="h-3.5 w-3.5" />
              {saveNotice}
            </span>
          )}
          {isAdmin ? (
            <button
              type="button"
              onClick={startNewDraft}
              className="inline-flex items-center gap-1.5 rounded-xl bg-indigo-600 px-3.5 py-2 text-xs font-semibold text-white transition hover:bg-indigo-700 cursor-pointer"
            >
              <FilePlus2 className="h-4 w-4" />
              <span>새 초고 작성</span>
            </button>
          ) : (
            <span className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-medium text-slate-500">
              <Lock className="h-3.5 w-3.5" />
              <span>열람 전용 모드</span>
            </span>
          )}
        </div>
      </div>

      {/* 본문 2단 레이아웃 */}
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
        {/* 왼쪽 목록 사이드바 */}
        <aside className="lg:col-span-4 space-y-3">
          <div className="space-y-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-xs">
            <div className="relative">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="초고 제목/내용 검색..."
                className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2 pl-9 pr-3 text-xs text-slate-800 placeholder-slate-400 focus:border-indigo-500 focus:bg-white focus:outline-none"
              />
            </div>

            <div className="flex flex-wrap gap-1">
              {['전체', ...STATUS_OPTIONS].map((st) => (
                <button
                  key={st}
                  type="button"
                  onClick={() => setStatusFilter(st)}
                  className={`rounded-lg px-2.5 py-1 text-xs font-medium transition cursor-pointer ${
                    statusFilter === st
                      ? 'bg-slate-900 text-white'
                      : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                  }`}
                >
                  {st}
                </button>
              ))}
            </div>

            <div className="max-h-[540px] divide-y divide-slate-100 overflow-y-auto">
              {loading ? (
                <p className="py-8 text-center text-xs text-indigo-600">
                  초고 목록 불러오는 중...
                </p>
              ) : filteredIdeas.length === 0 ? (
                <p className="py-8 text-center text-xs text-slate-400">
                  해당하는 초고가 없습니다.
                </p>
              ) : (
                filteredIdeas.map((item) => {
                  const active = !isEditing && selectedIdea?.id === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => {
                        setSelectedId(item.id);
                        setIsEditing(false);
                      }}
                      className={`w-full rounded-xl px-2.5 py-3 text-left transition cursor-pointer ${
                        active ? 'bg-indigo-50/80' : 'hover:bg-slate-50'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span
                          className={`inline-flex items-center rounded-full border px-2 py-0.5 text-[11px] font-semibold ${
                            STATUS_STYLES[item.status] ||
                            'bg-slate-100 text-slate-700 border-slate-200'
                          }`}
                        >
                          {item.status}
                        </span>
                        <span className="text-[11px] text-slate-400">
                          {item.updatedAt}
                        </span>
                      </div>
                      <h3 className="mt-1.5 line-clamp-2 text-sm font-semibold text-slate-900">
                        {item.title}
                      </h3>
                      <div className="mt-1.5 flex flex-wrap gap-1">
                        {(item.tags || []).slice(0, 3).map((tag) => (
                          <span key={tag} className="text-[11px] text-slate-500">
                            #{tag}
                          </span>
                        ))}
                      </div>
                    </button>
                  );
                })
              )}
            </div>
          </div>
        </aside>

        {/* 오른쪽 상세/작성/미리보기 패널 */}
        <div className="lg:col-span-8">
          {isAdmin && isEditing ? (
            <form
              onSubmit={handleSave}
              className="space-y-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-xs"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3">
                <h3 className="text-sm font-bold text-slate-900">
                  {editingTargetId ? '초고 수정하기' : '새 콘텐츠 초고 작성'}
                </h3>
                <div className="inline-flex rounded-lg border border-slate-200 bg-slate-50 p-0.5 text-xs">
                  <button
                    type="button"
                    onClick={() => setViewMode('write')}
                    className={`rounded-md px-2.5 py-1 font-medium cursor-pointer ${
                      viewMode === 'write'
                        ? 'bg-white text-indigo-700 shadow-2xs'
                        : 'text-slate-600'
                    }`}
                  >
                    작성만
                  </button>
                  <button
                    type="button"
                    onClick={() => setViewMode('split')}
                    className={`hidden rounded-md px-2.5 py-1 font-medium cursor-pointer sm:inline-block ${
                      viewMode === 'split'
                        ? 'bg-white text-indigo-700 shadow-2xs'
                        : 'text-slate-600'
                    }`}
                  >
                    나란히 보기
                  </button>
                  <button
                    type="button"
                    onClick={() => setViewMode('preview')}
                    className={`rounded-md px-2.5 py-1 font-medium cursor-pointer ${
                      viewMode === 'preview'
                        ? 'bg-white text-indigo-700 shadow-2xs'
                        : 'text-slate-600'
                    }`}
                  >
                    미리보기
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                <div className="sm:col-span-2">
                  <label className="mb-1 block text-xs font-semibold text-slate-600">
                    제목
                  </label>
                  <input
                    type="text"
                    value={draftTitle}
                    onChange={(e) => setDraftTitle(e.target.value)}
                    placeholder="예: [영상 초고] 르장드르 다항식이 물리학에 쓰이는 이유"
                    className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm focus:border-indigo-500 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-semibold text-slate-600">
                    진행 상태
                  </label>
                  <select
                    value={draftStatus}
                    onChange={(e) => setDraftStatus(e.target.value)}
                    className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm focus:border-indigo-500 focus:outline-none"
                  >
                    {STATUS_OPTIONS.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="mb-1 block text-xs font-semibold text-slate-600">
                  태그 (쉼표로 구분)
                </label>
                <input
                  type="text"
                  value={draftTagsText}
                  onChange={(e) => setDraftTagsText(e.target.value)}
                  placeholder="예: 특수다항식, 카드뉴스, 수학교육"
                  className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm focus:border-indigo-500 focus:outline-none"
                />
              </div>

              {/* 빠른 서식/수식 입력 버튼 */}
              <div className="flex flex-wrap items-center gap-1.5 rounded-xl border border-slate-200/80 bg-slate-50 px-3 py-2">
                <span className="mr-1 inline-flex items-center gap-1 text-[11px] font-semibold text-slate-500">
                  <Sparkles className="h-3 w-3 text-indigo-600" />
                  빠른 삽입:
                </span>
                {[
                  { label: '큰 제목', code: '\n## 소제목\n' },
                  { label: '굵게', code: '**강조할 내용**' },
                  { label: '인용문', code: '\n> 핵심 교육 포인트\n' },
                  { label: '인라인 수식', code: '$f(x) = x^2$' },
                  {
                    label: '블록 수식',
                    code: '\n$$\n\\int_a^b f(x)\\,dx = F(b) - F(a)\n$$\n',
                  },
                ].map((btn) => (
                  <button
                    key={btn.label}
                    type="button"
                    onClick={() => insertSnippet(btn.code)}
                    className="rounded-md border border-slate-200 bg-white px-2 py-1 text-xs font-medium text-slate-700 hover:border-indigo-300 hover:text-indigo-700 cursor-pointer"
                  >
                    {btn.label}
                  </button>
                ))}
              </div>

              {/* 작성 & 실시간 미리보기 */}
              <div
                className={`grid gap-4 ${
                  viewMode === 'split'
                    ? 'grid-cols-1 md:grid-cols-2'
                    : 'grid-cols-1'
                }`}
              >
                {viewMode !== 'preview' && (
                  <div>
                    <label className="mb-1 block text-xs font-semibold text-slate-500">
                      본문 작성 (마크다운 + LaTeX 수식)
                    </label>
                    <textarea
                      ref={textareaRef}
                      rows={13}
                      value={draftContent}
                      onChange={(e) => setDraftContent(e.target.value)}
                      placeholder="여기에 초고를 작성하세요. 수식은 $...$ 또는 $$...$$ 로 감싸면 됩니다."
                      className="w-full rounded-xl border border-slate-200 p-3 font-mono text-xs leading-6 text-slate-800 focus:border-indigo-500 focus:outline-none"
                    />
                  </div>
                )}

                {viewMode !== 'write' && (
                  <div>
                    <div className="mb-1 flex items-center gap-1 text-xs font-semibold text-slate-500">
                      <Eye className="h-3.5 w-3.5 text-indigo-600" />
                      <span>실시간 미리보기</span>
                    </div>
                    <div className="h-[318px] overflow-y-auto rounded-xl border border-slate-200 bg-slate-50/70 p-4">
                      <MarkdownPreview content={draftContent} />
                    </div>
                  </div>
                )}
              </div>

              <div className="flex justify-end gap-2 border-t border-slate-100 pt-3">
                <button
                  type="button"
                  onClick={() => setIsEditing(false)}
                  className="rounded-xl border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 cursor-pointer"
                >
                  취소
                </button>
                <button
                  type="submit"
                  disabled={saving}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-indigo-600 px-4 py-2 text-xs font-semibold text-white hover:bg-indigo-700 disabled:opacity-50 cursor-pointer"
                >
                  <Save className="h-3.5 w-3.5" />
                  <span>{saving ? '저장중...' : 'Firestore에 저장'}</span>
                </button>
              </div>
            </form>
          ) : selectedIdea ? (
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
              <div className="flex flex-wrap items-start justify-between gap-3 border-b border-slate-100 pb-4">
                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <span
                      className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold ${
                        STATUS_STYLES[selectedIdea.status] ||
                        'bg-slate-100 text-slate-700 border-slate-200'
                      }`}
                    >
                      {selectedIdea.status}
                    </span>
                    <span className="text-xs text-slate-400">
                      최근 수정: {selectedIdea.updatedAt}
                    </span>
                  </div>
                  <h3 className="text-xl font-bold text-slate-900">
                    {selectedIdea.title}
                  </h3>
                  <div className="flex flex-wrap gap-1.5">
                    {(selectedIdea.tags || []).map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full bg-slate-100 px-2.5 py-0.5 text-xs font-medium text-slate-600"
                      >
                        #{tag}
                      </span>
                    ))}
                  </div>
                </div>

                {isAdmin && !isSampleMode && (
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={startEditSelected}
                      className="inline-flex items-center gap-1.5 rounded-xl border border-indigo-200 bg-indigo-50 px-3 py-2 text-xs font-semibold text-indigo-700 hover:bg-indigo-100 cursor-pointer"
                    >
                      <Edit3 className="h-3.5 w-3.5" />
                      <span>수정</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDelete(selectedIdea.id)}
                      className="inline-flex items-center gap-1.5 rounded-xl border border-rose-200 bg-rose-50 px-3 py-2 text-xs font-semibold text-rose-700 hover:bg-rose-100 cursor-pointer"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                      <span>삭제</span>
                    </button>
                  </div>
                )}
              </div>

              <div className="mt-5">
                <MarkdownPreview content={selectedIdea.content} />
              </div>
            </div>
          ) : (
            <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-12 text-center">
              <p className="text-sm font-semibold text-slate-700">
                아직 저장된 초고가 없습니다.
              </p>
              {isAdmin && (
                <button
                  type="button"
                  onClick={startNewDraft}
                  className="mt-4 inline-flex items-center gap-1.5 rounded-xl bg-indigo-600 px-4 py-2 text-xs font-semibold text-white hover:bg-indigo-700 cursor-pointer"
                >
                  <FilePlus2 className="h-4 w-4" />
                  <span>새 초고 작성하기</span>
                </button>
              )}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
