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
  아이디어: 'bg-[#EDF2F8] text-[#2B4C7E] border-[#D2DEEE]',
  '초고 작성중': 'bg-[#FAF2E4] text-[#8A5A19] border-[#EAD8B8]',
  '검토 완료': 'bg-[#EAF4F0] text-[#25604B] border-[#C9E2D7]',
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
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#D2DEEE] bg-[#EEF3F9] px-4 py-3 text-xs text-[#23416E]">
          <div className="flex items-center gap-2">
            <Database className="h-4 w-4 shrink-0 text-[#2B4C7E]" />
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
              className="rounded-lg bg-[#2B4C7E] px-3 py-1.5 text-xs font-semibold text-white hover:bg-[#1F3A63] disabled:opacity-50 cursor-pointer"
            >
              {seeding ? '올리는 중...' : '샘플 3건 Firestore에 저장하기'}
            </button>
          )}
        </div>
      )}

      {/* 상단 안내 바 */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#E6E1D6] bg-[#FDFCF9] px-5 py-4 shadow-[0_2px_10px_rgba(28,36,52,0.04)]">
        <div>
          <h2 className="text-base font-bold text-[#1C2434]">
            콘텐츠 아이디어 &amp; 마크다운 초고 스튜디오
          </h2>
          <p className="text-xs text-[#646D7E]">
            {isAdmin
              ? '관리자 권한으로 로그인되어 초고 작성·수정·삭제 내용이 Firestore에 실시간 저장됩니다.'
              : '방문자는 공개된 아이디어 초고를 열람할 수 있습니다. (작성·수정은 관리자 로그인 시 활성화)'}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {saveNotice && (
            <span className="inline-flex items-center gap-1 rounded-lg border border-[#C9E2D7] bg-[#EAF4F0] px-3 py-1.5 text-xs font-semibold text-[#25604B]">
              <CheckCircle2 className="h-3.5 w-3.5" />
              {saveNotice}
            </span>
          )}
          {isAdmin ? (
            <button
              type="button"
              onClick={startNewDraft}
              className="inline-flex items-center gap-1.5 rounded-xl bg-[#2B4C7E] px-3.5 py-2 text-xs font-semibold text-white transition hover:bg-[#1F3A63] cursor-pointer"
            >
              <FilePlus2 className="h-4 w-4" />
              <span>새 초고 작성</span>
            </button>
          ) : (
            <span className="inline-flex items-center gap-1.5 rounded-xl border border-[#E2DDD2] bg-[#F5F2EA] px-3 py-2 text-xs font-medium text-[#646D7E]">
              <Lock className="h-3.5 w-3.5" />
              <span>열람 전용 모드</span>
            </span>
          )}
        </div>
      </div>

      {/* 본문 2단 레이아웃 */}
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
        {/* 왼쪽 목록 사이드바 */}
        <aside className="space-y-3 lg:col-span-4">
          <div className="space-y-3 rounded-2xl border border-[#E6E1D6] bg-[#FDFCF9] p-4 shadow-[0_2px_10px_rgba(28,36,52,0.04)]">
            <div className="relative">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#8A92A1]" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="초고 제목/내용 검색..."
                className="w-full rounded-xl border border-[#DDD7CA] bg-[#F8F6F1] py-2 pl-9 pr-3 text-xs text-[#1C2434] placeholder-[#8A92A1] focus:border-[#2B4C7E] focus:bg-white focus:outline-none"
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
                      ? 'bg-[#2B4C7E] text-white'
                      : 'bg-[#F1EEE7] text-[#525B6B] hover:bg-[#E7E2D8]'
                  }`}
                >
                  {st}
                </button>
              ))}
            </div>

            <div className="max-h-[540px] divide-y divide-[#EAE5DA] overflow-y-auto">
              {loading ? (
                <p className="py-8 text-center text-xs text-[#2B4C7E]">
                  초고 목록 불러오는 중...
                </p>
              ) : filteredIdeas.length === 0 ? (
                <p className="py-8 text-center text-xs text-[#8A92A1]">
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
                        active ? 'bg-[#EEF3F9]' : 'hover:bg-[#F5F2EA]'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span
                          className={`inline-flex items-center rounded-full border px-2 py-0.5 text-[11px] font-semibold ${
                            STATUS_STYLES[item.status] ||
                            'border-[#E2DDD2] bg-[#F2EFE9] text-[#4A5364]'
                          }`}
                        >
                          {item.status}
                        </span>
                        <span className="text-[11px] text-[#8A92A1]">
                          {item.updatedAt}
                        </span>
                      </div>
                      <h3 className="mt-1.5 line-clamp-2 text-sm font-semibold text-[#1C2434]">
                        {item.title}
                      </h3>
                      <div className="mt-1.5 flex flex-wrap gap-1">
                        {(item.tags || []).slice(0, 3).map((tag) => (
                          <span key={tag} className="text-[11px] text-[#646D7E]">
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
              className="space-y-4 rounded-2xl border border-[#E6E1D6] bg-[#FDFCF9] p-5 shadow-[0_2px_10px_rgba(28,36,52,0.04)]"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#EAE5DA] pb-3">
                <h3 className="text-sm font-bold text-[#1C2434]">
                  {editingTargetId ? '초고 수정하기' : '새 콘텐츠 초고 작성'}
                </h3>
                <div className="inline-flex rounded-lg border border-[#DDD7CA] bg-[#F5F2EA] p-0.5 text-xs">
                  <button
                    type="button"
                    onClick={() => setViewMode('write')}
                    className={`rounded-md px-2.5 py-1 font-medium cursor-pointer ${
                      viewMode === 'write'
                        ? 'bg-white text-[#2B4C7E] shadow-2xs'
                        : 'text-[#5B6475]'
                    }`}
                  >
                    작성만
                  </button>
                  <button
                    type="button"
                    onClick={() => setViewMode('split')}
                    className={`hidden rounded-md px-2.5 py-1 font-medium cursor-pointer sm:inline-block ${
                      viewMode === 'split'
                        ? 'bg-white text-[#2B4C7E] shadow-2xs'
                        : 'text-[#5B6475]'
                    }`}
                  >
                    나란히 보기
                  </button>
                  <button
                    type="button"
                    onClick={() => setViewMode('preview')}
                    className={`rounded-md px-2.5 py-1 font-medium cursor-pointer ${
                      viewMode === 'preview'
                        ? 'bg-white text-[#2B4C7E] shadow-2xs'
                        : 'text-[#5B6475]'
                    }`}
                  >
                    미리보기
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                <div className="sm:col-span-2">
                  <label className="mb-1 block text-xs font-semibold text-[#4A5364]">
                    제목
                  </label>
                  <input
                    type="text"
                    value={draftTitle}
                    onChange={(e) => setDraftTitle(e.target.value)}
                    placeholder="예: [영상 초고] 르장드르 다항식이 물리학에 쓰이는 이유"
                    className="w-full rounded-xl border border-[#DDD7CA] bg-white px-3 py-2 text-sm focus:border-[#2B4C7E] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-semibold text-[#4A5364]">
                    진행 상태
                  </label>
                  <select
                    value={draftStatus}
                    onChange={(e) => setDraftStatus(e.target.value)}
                    className="w-full rounded-xl border border-[#DDD7CA] bg-white px-3 py-2 text-sm focus:border-[#2B4C7E] focus:outline-none"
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
                <label className="mb-1 block text-xs font-semibold text-[#4A5364]">
                  태그 (쉼표로 구분)
                </label>
                <input
                  type="text"
                  value={draftTagsText}
                  onChange={(e) => setDraftTagsText(e.target.value)}
                  placeholder="예: 특수다항식, 카드뉴스, 수학교육"
                  className="w-full rounded-xl border border-[#DDD7CA] bg-white px-3 py-2 text-sm focus:border-[#2B4C7E] focus:outline-none"
                />
              </div>

              {/* 빠른 서식/수식 입력 버튼 */}
              <div className="flex flex-wrap items-center gap-1.5 rounded-xl border border-[#E5DFD2] bg-[#F5F2EA] px-3 py-2">
                <span className="mr-1 inline-flex items-center gap-1 text-[11px] font-semibold text-[#5B6475]">
                  <Sparkles className="h-3 w-3 text-[#2B4C7E]" />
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
                    className="rounded-md border border-[#DDD7CA] bg-white px-2 py-1 text-xs font-medium text-[#4A5364] hover:border-[#B9C9E0] hover:text-[#2B4C7E] cursor-pointer"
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
                    <label className="mb-1 block text-xs font-semibold text-[#5B6475]">
                      본문 작성 (마크다운 + LaTeX 수식)
                    </label>
                    <textarea
                      ref={textareaRef}
                      rows={13}
                      value={draftContent}
                      onChange={(e) => setDraftContent(e.target.value)}
                      placeholder="여기에 초고를 작성하세요. 수식은 $...$ 또는 $$...$$ 로 감싸면 됩니다."
                      className="w-full rounded-xl border border-[#DDD7CA] bg-white p-3 font-mono text-xs leading-6 text-[#1C2434] focus:border-[#2B4C7E] focus:outline-none"
                    />
                  </div>
                )}

                {viewMode !== 'write' && (
                  <div>
                    <div className="mb-1 flex items-center gap-1 text-xs font-semibold text-[#5B6475]">
                      <Eye className="h-3.5 w-3.5 text-[#2B4C7E]" />
                      <span>실시간 미리보기</span>
                    </div>
                    <div className="h-[318px] overflow-y-auto rounded-xl border border-[#E5DFD2] bg-[#FAF8F3] p-4">
                      <MarkdownPreview content={draftContent} />
                    </div>
                  </div>
                )}
              </div>

              <div className="flex justify-end gap-2 border-t border-[#EAE5DA] pt-3">
                <button
                  type="button"
                  onClick={() => setIsEditing(false)}
                  className="rounded-xl border border-[#DDD7CA] bg-white px-4 py-2 text-xs font-semibold text-[#4A5364] hover:bg-[#F3EFE6] cursor-pointer"
                >
                  취소
                </button>
                <button
                  type="submit"
                  disabled={saving}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-[#2B4C7E] px-4 py-2 text-xs font-semibold text-white hover:bg-[#1F3A63] disabled:opacity-50 cursor-pointer"
                >
                  <Save className="h-3.5 w-3.5" />
                  <span>{saving ? '저장중...' : 'Firestore에 저장'}</span>
                </button>
              </div>
            </form>
          ) : selectedIdea ? (
            <div className="rounded-2xl border border-[#E6E1D6] bg-[#FDFCF9] p-6 shadow-[0_2px_10px_rgba(28,36,52,0.04)]">
              <div className="flex flex-wrap items-start justify-between gap-3 border-b border-[#EAE5DA] pb-4">
                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <span
                      className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold ${
                        STATUS_STYLES[selectedIdea.status] ||
                        'border-[#E2DDD2] bg-[#F2EFE9] text-[#4A5364]'
                      }`}
                    >
                      {selectedIdea.status}
                    </span>
                    <span className="text-xs text-[#8A92A1]">
                      최근 수정: {selectedIdea.updatedAt}
                    </span>
                  </div>
                  <h3 className="text-xl font-bold text-[#1C2434]">
                    {selectedIdea.title}
                  </h3>
                  <div className="flex flex-wrap gap-1.5">
                    {(selectedIdea.tags || []).map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full bg-[#F1EEE7] px-2.5 py-0.5 text-xs font-medium text-[#525B6B]"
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
                      className="inline-flex items-center gap-1.5 rounded-xl border border-[#D2DEEE] bg-[#EEF3F9] px-3 py-2 text-xs font-semibold text-[#23416E] hover:bg-[#E2EAF4] cursor-pointer"
                    >
                      <Edit3 className="h-3.5 w-3.5" />
                      <span>수정</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDelete(selectedIdea.id)}
                      className="inline-flex items-center gap-1.5 rounded-xl border border-[#EBCACA] bg-[#FBF1F1] px-3 py-2 text-xs font-semibold text-[#9B3B3B] hover:bg-[#F6E4E4] cursor-pointer"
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
            <div className="rounded-2xl border border-dashed border-[#D7D1C4] bg-[#FDFCF9] p-12 text-center">
              <p className="text-sm font-semibold text-[#3B4454]">
                아직 저장된 초고가 없습니다.
              </p>
              {isAdmin && (
                <button
                  type="button"
                  onClick={startNewDraft}
                  className="mt-4 inline-flex items-center gap-1.5 rounded-xl bg-[#2B4C7E] px-4 py-2 text-xs font-semibold text-white hover:bg-[#1F3A63] cursor-pointer"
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
