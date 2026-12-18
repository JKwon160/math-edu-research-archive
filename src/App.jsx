import React, { useEffect, useState } from 'react';
import { onAuthStateChanged } from 'firebase/auth';
import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  onSnapshot,
  orderBy,
  query,
  serverTimestamp,
  updateDoc,
} from 'firebase/firestore';
import { AlertCircle, X } from 'lucide-react';
import Header from './components/Header';
import ArchiveView from './components/ArchiveView';
import IdeasView from './components/IdeasView';
import { ARCHIVE_ITEMS, INITIAL_IDEAS } from './data/sampleData';
import {
  ADMIN_EMAILS,
  auth,
  db,
  isAdminEmail,
  loginWithGoogle,
  logoutGoogle,
} from './firebase';

function formatAuthError(err) {
  const code = err?.code || '';
  if (code === 'auth/unauthorized-domain') {
    return '현재 접속 주소가 Firebase 승인은 도메인(Authorized domains)에 등록되지 않았습니다. Firebase 콘솔 → Authentication → Settings → Authorized domains에 도메인을 추가해 주세요.';
  }
  if (code === 'auth/popup-closed-by-user') {
    return 'Google 로그인 창이 닫혔습니다. 다시 시도해 주세요.';
  }
  if (code === 'auth/popup-blocked') {
    return '브라우저에서 팝업이 차단되었습니다. 팝업 차단을 허용한 뒤 다시 눌러 주세요.';
  }
  return `로그인 중 오류가 발생했습니다: ${err?.message || '알 수 없는 오류'}`;
}

export default function App() {
  const [activeTab, setActiveTab] = useState('archive');
  const [user, setUser] = useState(null);
  const [authLoading, setAuthLoading] = useState(true);
  const [errorBanner, setErrorBanner] = useState('');

  // Firestore 데이터 상태
  const [dbArchives, setDbArchives] = useState([]);
  const [archivesLoading, setArchivesLoading] = useState(true);
  const [dbIdeas, setDbIdeas] = useState([]);
  const [ideasLoading, setIdeasLoading] = useState(true);

  const isAdmin = Boolean(user && isAdminEmail(user.email));

  // 로그인 상태 감시
  useEffect(() => {
    const unsub = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      setAuthLoading(false);
    });
    return () => unsub();
  }, []);

  // Firestore archives 실시간 구독
  useEffect(() => {
    const q = query(collection(db, 'archives'), orderBy('date', 'desc'));
    const unsub = onSnapshot(
      q,
      (snapshot) => {
        const list = snapshot.docs.map((d) => ({ id: d.id, ...d.data() }));
        setDbArchives(list);
        setArchivesLoading(false);
      },
      (err) => {
        setArchivesLoading(false);
        setErrorBanner(
          `연구 아카이브 데이터를 불러오지 못했습니다 (${err.code || err.message}). Firestore 보안 규칙을 확인해 주세요.`
        );
      }
    );
    return () => unsub();
  }, []);

  // Firestore ideas 실시간 구독
  useEffect(() => {
    const q = query(collection(db, 'ideas'), orderBy('updatedAt', 'desc'));
    const unsub = onSnapshot(
      q,
      (snapshot) => {
        const list = snapshot.docs.map((d) => ({ id: d.id, ...d.data() }));
        setDbIdeas(list);
        setIdeasLoading(false);
      },
      (err) => {
        setIdeasLoading(false);
        setErrorBanner(
          `콘텐츠 아이디어 데이터를 불러오지 못했습니다 (${err.code || err.message}). Firestore 보안 규칙을 확인해 주세요.`
        );
      }
    );
    return () => unsub();
  }, []);

  const isArchiveSampleMode = !archivesLoading && dbArchives.length === 0;
  const isIdeasSampleMode = !ideasLoading && dbIdeas.length === 0;

  const displayedArchives = isArchiveSampleMode ? ARCHIVE_ITEMS : dbArchives;
  const displayedIdeas = isIdeasSampleMode ? INITIAL_IDEAS : dbIdeas;

  const handleLogin = async () => {
    setErrorBanner('');
    try {
      await loginWithGoogle();
    } catch (err) {
      setErrorBanner(formatAuthError(err));
    }
  };

  const handleLogout = async () => {
    setErrorBanner('');
    try {
      await logoutGoogle();
    } catch (err) {
      setErrorBanner(`로그아웃 중 오류가 발생했습니다: ${err.message}`);
    }
  };

  // 연구 아카이브 저장(추가/수정) - 관리자 전용
  const handleSaveArchive = async (payload) => {
    if (!isAdmin) return;
    try {
      const { id, ...fields } = payload;
      if (id) {
        await updateDoc(doc(db, 'archives', id), {
          ...fields,
          updatedAt: serverTimestamp(),
        });
      } else {
        await addDoc(collection(db, 'archives'), {
          ...fields,
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        });
      }
    } catch (err) {
      setErrorBanner(
        `연구 자료 저장에 실패했습니다 (${err.code || err.message}). 관리자 이메일(${ADMIN_EMAILS.join(', ')})과 Firestore 보안 규칙을 확인해 주세요.`
      );
      throw err;
    }
  };

  const handleDeleteArchive = async (id) => {
    if (!isAdmin) return;
    try {
      await deleteDoc(doc(db, 'archives', id));
    } catch (err) {
      setErrorBanner(`연구 자료 삭제에 실패했습니다: ${err.message}`);
    }
  };

  const handleSeedArchives = async () => {
    if (!isAdmin) return;
    try {
      for (const item of ARCHIVE_ITEMS) {
        const { id: _unused, ...fields } = item;
        await addDoc(collection(db, 'archives'), {
          ...fields,
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        });
      }
    } catch (err) {
      setErrorBanner(`샘플 저장 실패: ${err.message}`);
    }
  };

  // 아이디어·초고 저장(추가/수정) - 관리자 전용
  const handleSaveIdea = async ({ id, title, status, tags, content }) => {
    if (!isAdmin) return null;
    const today = new Date().toISOString().slice(0, 10);
    try {
      if (id) {
        await updateDoc(doc(db, 'ideas', id), {
          title,
          status,
          tags,
          content,
          updatedAt: today,
          modifiedAt: serverTimestamp(),
        });
        return id;
      }
      const ref = await addDoc(collection(db, 'ideas'), {
        title,
        status,
        tags,
        content,
        updatedAt: today,
        createdAt: serverTimestamp(),
        modifiedAt: serverTimestamp(),
      });
      return ref.id;
    } catch (err) {
      setErrorBanner(`초고 저장에 실패했습니다: ${err.message}`);
      throw err;
    }
  };

  const handleDeleteIdea = async (id) => {
    if (!isAdmin) return;
    try {
      await deleteDoc(doc(db, 'ideas', id));
    } catch (err) {
      setErrorBanner(`초고 삭제에 실패했습니다: ${err.message}`);
    }
  };

  const handleSeedIdeas = async () => {
    if (!isAdmin) return;
    try {
      for (const item of INITIAL_IDEAS) {
        const { id: _unused, ...fields } = item;
        await addDoc(collection(db, 'ideas'), {
          ...fields,
          createdAt: serverTimestamp(),
          modifiedAt: serverTimestamp(),
        });
      }
    } catch (err) {
      setErrorBanner(`샘플 초고 저장 실패: ${err.message}`);
    }
  };

  return (
    <div className="flex min-h-screen flex-col bg-slate-50 text-slate-900">
      <Header
        activeTab={activeTab}
        onTabChange={setActiveTab}
        archiveCount={displayedArchives.length}
        ideaCount={displayedIdeas.length}
        user={user}
        isAdmin={isAdmin}
        authLoading={authLoading}
        onLogin={handleLogin}
        onLogout={handleLogout}
      />

      <main className="mx-auto w-full max-w-6xl flex-1 space-y-4 px-4 py-6 sm:px-6 sm:py-8">
        {/* 일반 구글 계정으로 로그인했을 때 안내 */}
        {user && !isAdmin && (
          <div className="rounded-2xl border border-amber-200 bg-amber-50 px-4 py-3 text-xs text-amber-900">
            현재 <strong>{user.email}</strong> 계정으로 로그인되어 있으며, 관리자 목록(
            <code>{ADMIN_EMAILS.join(', ')}</code>)에 포함되지 않아{' '}
            <strong>열람 전용 모드</strong>로 동작합니다.
          </div>
        )}

        {/* 오류 배너 */}
        {errorBanner && (
          <div className="flex items-start justify-between gap-3 rounded-2xl border border-rose-200 bg-rose-50 px-4 py-3 text-xs text-rose-800">
            <div className="flex items-start gap-2">
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-600" />
              <span className="leading-5">{errorBanner}</span>
            </div>
            <button
              type="button"
              onClick={() => setErrorBanner('')}
              className="rounded p-0.5 text-rose-500 hover:bg-rose-100 cursor-pointer"
              aria-label="오류 닫기"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        )}

        {activeTab === 'archive' ? (
          <ArchiveView
            items={displayedArchives}
            isAdmin={isAdmin}
            isSampleMode={isArchiveSampleMode}
            loading={archivesLoading}
            onSaveArchive={handleSaveArchive}
            onDeleteArchive={handleDeleteArchive}
            onSeedSamples={handleSeedArchives}
          />
        ) : (
          <IdeasView
            ideas={displayedIdeas}
            isAdmin={isAdmin}
            isSampleMode={isIdeasSampleMode}
            loading={ideasLoading}
            onSaveIdea={handleSaveIdea}
            onDeleteIdea={handleDeleteIdea}
            onSeedSamples={handleSeedIdeas}
          />
        )}
      </main>

      <footer className="border-t border-slate-200 bg-white py-5 text-center text-xs text-slate-500">
        <div className="mx-auto max-w-6xl px-4">
          수학교육과 연구 아카이브 &amp; 콘텐츠 스튜디오 · Firebase Spark 무료 연동 (Vite + React + Tailwind CSS)
        </div>
      </footer>
    </div>
  );
}
