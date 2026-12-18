import React, { useEffect, useState } from 'react';
import Header from './components/Header';
import ArchiveView from './components/ArchiveView';
import IdeasView from './components/IdeasView';
import AdminModal from './components/AdminModal';
import { ARCHIVE_ITEMS, INITIAL_IDEAS } from './data/sampleData';

const STORAGE_KEY = 'mathed_archive_ideas_v1';

function loadInitialIdeas() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return INITIAL_IDEAS;
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : INITIAL_IDEAS;
  } catch {
    return INITIAL_IDEAS;
  }
}

export default function App() {
  const [activeTab, setActiveTab] = useState('archive');
  const [ideas, setIdeas] = useState(loadInitialIdeas);
  const [isAdminModalOpen, setIsAdminModalOpen] = useState(false);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(ideas));
    } catch {
      // 브라우저 저장 공간 제한 시 무시
    }
  }, [ideas]);

  const handleSaveIdea = ({ id, title, status, tags, content }) => {
    const today = new Date().toISOString().slice(0, 10);
    if (id) {
      setIdeas((prev) =>
        prev.map((item) =>
          item.id === id
            ? { ...item, title, status, tags, content, updatedAt: today }
            : item
        )
      );
      return id;
    }

    const newId = `idea-${Date.now()}`;
    const newItem = {
      id: newId,
      title,
      status,
      tags,
      content,
      updatedAt: today,
    };
    setIdeas((prev) => [newItem, ...prev]);
    return newId;
  };

  const handleDeleteIdea = (id) => {
    setIdeas((prev) => prev.filter((item) => item.id !== id));
  };

  const handleResetSamples = () => {
    setIdeas(INITIAL_IDEAS);
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
      <Header
        activeTab={activeTab}
        onTabChange={setActiveTab}
        archiveCount={ARCHIVE_ITEMS.length}
        ideaCount={ideas.length}
        onOpenAdminModal={() => setIsAdminModalOpen(true)}
      />

      <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-6 sm:px-6 sm:py-8">
        {activeTab === 'archive' ? (
          <ArchiveView items={ARCHIVE_ITEMS} />
        ) : (
          <IdeasView
            ideas={ideas}
            onSaveIdea={handleSaveIdea}
            onDeleteIdea={handleDeleteIdea}
            onResetSamples={handleResetSamples}
          />
        )}
      </main>

      <footer className="border-t border-slate-200 bg-white py-5 text-center text-xs text-slate-500">
        <div className="mx-auto max-w-6xl px-4">
          수학교육과 연구 아카이브 &amp; 콘텐츠 스튜디오 · 샘플 데이터 버전 (Vite + React + Tailwind CSS)
        </div>
      </footer>

      <AdminModal
        isOpen={isAdminModalOpen}
        onClose={() => setIsAdminModalOpen(false)}
      />
    </div>
  );
}
