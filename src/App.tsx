/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from "react";
import { CatState } from "./types";
import { StatusMeters } from "./components/StatusMeters";
import { PawTapper } from "./components/PawTapper";
import { ActionDeck } from "./components/ActionDeck";
import { EvidenceCards } from "./components/EvidenceCards";
import { HealthGuidesSection } from "./components/HealthGuidesSection";
import { Heart, BookOpen, ThumbsUp, Sparkles, Volume2, Calendar } from "lucide-react";
import juljiImg from "./assets/images/julji_tabby_real_close_up_1779334570783.png";

const INITIAL_STATS: CatState = {
  happiness: 65,
  fullness: 50,
  hydration: 40,
  cleanliness: 70,
  energy: 80,
  trust: 15,
};

export default function App() {
  // Persistence state
  const [likes, setLikes] = useState<number>(() => {
    const saved = localStorage.getItem("julji_likes");
    return saved ? parseInt(saved) : 48;
  });

  const [pawTaps, setPawTaps] = useState<number>(() => {
    const saved = localStorage.getItem("julji_pawTaps");
    return saved ? parseInt(saved) : 0;
  });

  const [isMuted, setIsMuted] = useState<boolean>(() => {
    const saved = localStorage.getItem("julji_muted");
    return saved ? saved === "true" : false;
  });

  const [catState, setCatState] = useState<CatState>(() => {
    const saved = localStorage.getItem("julji_stats");
    return saved ? JSON.parse(saved) : INITIAL_STATS;
  });

  const [observedList, setObservedList] = useState<Record<string, boolean>>(() => {
    const saved = localStorage.getItem("julji_observed");
    return saved ? JSON.parse(saved) : {};
  });

  const [studiedList, setStudiedList] = useState<Record<string, boolean>>(() => {
    const saved = localStorage.getItem("julji_studied");
    return saved ? JSON.parse(saved) : {};
  });

  const [actionLog, setActionLog] = useState<string>(
    "쥴지씨의 상큼 달콤한 하루에 오신 집사님 환영합니다! 아래 일과를 눌러 함께 교감해 주세요. 🐾"
  );

  const [activeTab, setActiveTab] = useState<"actions" | "evidences" | "guides">("actions");

  // Save states on change
  useEffect(() => {
    localStorage.setItem("julji_likes", likes.toString());
  }, [likes]);

  useEffect(() => {
    localStorage.setItem("julji_pawTaps", pawTaps.toString());
  }, [pawTaps]);

  useEffect(() => {
    localStorage.setItem("julji_muted", isMuted.toString());
  }, [isMuted]);

  useEffect(() => {
    localStorage.setItem("julji_stats", JSON.stringify(catState));
  }, [catState]);

  useEffect(() => {
    localStorage.setItem("julji_observed", JSON.stringify(observedList));
  }, [observedList]);

  useEffect(() => {
    localStorage.setItem("julji_studied", JSON.stringify(studiedList));
  }, [studiedList]);

  // Action Triggers
  const handleTriggerAction = (
    actionId: string,
    statChanges: any,
    message: string
  ) => {
    setActionLog(message);

    // If it's a lock failure, skip stats modifying
    if (actionId === "FAIL_NAILS") return;

    setCatState((prev) => {
      const next = { ...prev };
      Object.keys(statChanges).forEach((key) => {
        const k = key as keyof CatState;
        const delta = statChanges[k] || 0;
        next[k] = Math.max(0, Math.min(100, (next[k] || 0) + delta));
      });
      return next;
    });
  };

  const handleResetStats = () => {
    if (window.confirm("쥴지씨가 처음 왔던 날로 돌봄 일지를 리셋하시겠습니까?")) {
      setCatState(INITIAL_STATS);
      setActionLog("지수가 리셋되었습니다. 다시 만난 쥴지씨를 상냥하게 돌봐주세요! 💞");
    }
  };

  const toggleObserved = (id: string) => {
    setObservedList((prev) => {
      const updated = { ...prev, [id]: !prev[id] };
      // Give a tiny trust boost of +4 for observing and logging cat behavior!
      if (!prev[id]) {
        setCatState((c) => ({
          ...c,
          trust: Math.min(100, c.trust + 4),
        }));
        setActionLog("마음의 상호를 찾아 관찰 메모에 기록했습니다! 신뢰도가 +4 상승했습니다! 🤝");
      }
      return updated;
    });
  };

  const toggleStudied = (id: string) => {
    setStudiedList((prev) => {
      const updated = { ...prev, [id]: !prev[id] };
      // Give a tiny happiness boost of +3 to Julji-ssi for study progress!
      if (!prev[id]) {
        setCatState((c) => ({
          ...c,
          happiness: Math.min(100, c.happiness + 3),
        }));
        setActionLog("집사의 올바른 의학/생활 공부 완료! 행복도가 +3 상승합니다! 📚");
      }
      return updated;
    });
  };

  return (
    <div className="bg-[#FEF9EF] min-h-screen text-[#4A4A4A] font-sans antialiased selection:bg-rose-100 flex flex-col justify-between">
      
      {/* 1. 상단 글로벌 소프티 헤더 */}
      <header className="sticky top-0 bg-[#FEF9EF]/90 backdrop-blur-md z-40 border-b-4 border-[#FFD93D] py-4 px-4 sm:px-8 shadow-xs">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="text-center sm:text-left space-y-0.5">
            <div className="flex items-center justify-center sm:justify-start gap-2">
              <span className="text-2xl animate-bounce-soft">🐈</span>
              <h1 className="text-xl md:text-2xl font-black text-[#FF7E67] tracking-tight">
                왕크왕귀 쥴지씨의 하루 🐾
              </h1>
              <span className="text-[10px] font-black text-white bg-[#FF7E67] px-2.5 py-1 rounded-full shadow-2xs">
                힐링 팡팡
              </span>
            </div>
            <p className="text-xs text-gray-500 font-extrabold">
              힐링 팡팡 쥴지씨 보며 힐링하세요 • 거대하고 사랑스러운 쥴지씨 육묘 수첩 🦁
            </p>
          </div>

          <div className="flex items-center gap-2.5">
            {/* 귀여운 집사 지위 요약 배지 */}
            <div className="text-xs font-black bg-white border-3 border-[#FF7E67] rounded-full px-4 py-1.5 text-[#FF7E67] flex items-center gap-1.5 shadow-sm">
              <span>💖 집사 애정도 </span>
              <span className="text-[#4A4A4A] font-mono font-black text-sm">{likes}</span>
            </div>
            <div className="text-xs font-black bg-white border-3 border-[#FFD93D] rounded-full px-4 py-1.5 text-[#D4B12A] flex items-center gap-1.5 shadow-sm">
              <span>🐾 젤리 탭스 </span>
              <span className="text-[#4A4A4A] font-mono font-black text-sm">{pawTaps}</span>
            </div>
          </div>
        </div>
      </header>

      {/* 2. 메인 컨텐츠 영역 */}
      <main className="flex-1 max-w-6xl w-full mx-auto p-4 sm:p-6 md:p-8 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        
        {/* 왼쪽 섹션 (쥴지씨의 아바타, 상태바, 발바닥 탭퍼) - 1/3 너비 */}
        <section className="lg:col-span-5 space-y-5">
          
          {/* 캐릭터 초상화 바인더 */}
          <div className="bg-white rounded-[32px] border-4 border-[#FFD93D] p-5 shadow-lg text-center space-y-4">
            <span className="text-[10px] uppercase tracking-widest text-[#FF7E67] font-black block">
              🐱 OUR ROYAL GIANT KITTEN 💖
            </span>
            
            {/* 메인 이미지 액자 (Vibrant Yellow thick border) */}
            <div className="w-full aspect-square bg-[#FEF9EF] border-4 border-[#FF7E67] rounded-[24px] overflow-hidden relative group shadow-md flex items-center justify-center">
              <img
                src={juljiImg}
                alt="Julian - Big Cute Cat"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
              />
              <div className="absolute bottom-3 left-3 bg-[#FF7E67] text-white text-[11px] font-black px-3 py-1 rounded-full shadow-sm">
                왕크왕귀 쥴지씨 (Julji)
              </div>
            </div>

            {/* 실시간 리액션 오버레이 로그 보드 (귀여운 말풍선 형태) */}
            <div className="bg-[#FEF9EF] border-3 border-[#FFD93D] rounded-[22px] p-4 text-left space-y-1 animate-fade-in min-h-[75px] flex flex-col justify-center">
              <div className="flex items-center gap-1 text-[10px] font-black text-[#D4B12A] uppercase tracking-wider">
                <Sparkles className="w-3.5 h-3.5 text-amber-500 animate-spin-slow animate-pulse" />
                <span>실시간 돌봄 상태 일지</span>
              </div>
              <p className="text-xs font-black text-[#555] leading-relaxed">
                {actionLog}
              </p>
            </div>
          </div>

          {/* 발바닥 탭퍼 & 하트 팡팡 기어 */}
          <PawTapper
            likes={likes}
            pawTaps={pawTaps}
            onLike={() => setLikes((l) => l + 1)}
            onTapPaw={() => setPawTaps((p) => p + 1)}
            isMuted={isMuted}
            onToggleMute={() => setIsMuted((m) => !m)}
          />

          {/* 실시간 쥴지씨 건강 상태 지표 */}
          <StatusMeters stats={catState} onResetStats={handleResetStats} />
        </section>

        {/* 오른쪽 섹션 (일과, 사랑의 증거, 공부 가이드) - 2/3 너비 */}
        <section className="lg:col-span-7 space-y-5">
          
          {/* 내비게이션 탭 (3대 MVP 영역) - Beautiful Vibrant 3D Accent Tabs */}
          <nav className="flex bg-[#FEF9EF] p-1.5 rounded-[22px] border-4 border-[#FFD93D] gap-1.5">
            <button
              onClick={() => setActiveTab("actions")}
              className={`flex-1 py-3 text-xs md:text-sm font-black rounded-[15px] transition-all flex items-center justify-center gap-1.5 cursor-pointer ${
                activeTab === "actions"
                  ? "bg-[#6BCB77] text-white shadow-md font-black"
                  : "text-gray-500 hover:text-[#4A4A4A] font-bold"
              }`}
            >
              <Calendar className="w-4 h-4 shrink-0" />
              <span>하루 일과</span>
            </button>
            <button
              onClick={() => setActiveTab("evidences")}
              className={`flex-1 py-3 text-xs md:text-sm font-black rounded-[15px] transition-all flex items-center justify-center gap-1.5 cursor-pointer ${
                activeTab === "evidences"
                  ? "bg-[#FF7E67] text-white shadow-md font-black"
                  : "text-gray-500 hover:text-[#4A4A4A] font-bold"
              }`}
            >
              <Heart className="w-4 h-4 fill-current shrink-0" />
              <span>사랑과 신뢰</span>
            </button>
            <button
              onClick={() => setActiveTab("guides")}
              className={`flex-1 py-3 text-xs md:text-sm font-black rounded-[15px] transition-all flex items-center justify-center gap-1.5 cursor-pointer ${
                activeTab === "guides"
                  ? "bg-[#4D96FF] text-white shadow-md font-black"
                  : "text-gray-500 hover:text-[#4A4A4A] font-bold"
              }`}
            >
              <BookOpen className="w-4 h-4 shrink-0" />
              <span>집사 대백과</span>
            </button>
          </nav>

          {/* 탭 본문 내용 */}
          <div className="bg-white rounded-[32px] border-4 border-[#FFD93D] p-5 sm:p-7 shadow-lg min-h-[460px] animate-fade-in">
            {activeTab === "actions" && (
              <ActionDeck
                onTriggerAction={handleTriggerAction}
                catTrust={catState.trust}
                isMuted={isMuted}
              />
            )}

            {activeTab === "evidences" && (
              <EvidenceCards
                isMuted={isMuted}
                observedList={observedList}
                onToggleObserved={toggleObserved}
              />
            )}

            {activeTab === "guides" && (
              <HealthGuidesSection
                isMuted={isMuted}
                studiedList={studiedList}
                onToggleStudied={toggleStudied}
              />
            )}
          </div>
        </section>

      </main>

      {/* 3. 하단 풋터 */}
      <footer className="border-t-4 border-[#FFD93D] bg-white py-8 px-4 text-center text-xs text-gray-500 font-bold">
        <div className="max-w-6xl mx-auto space-y-1.5">
          <p className="font-black text-[#FF7E67] text-sm flex items-center justify-center gap-1">
            <span>왕크왕귀 쥴지씨의 하루 © 2026</span>
            <span className="animate-spin-slow">🌟</span>
          </p>
          <p className="max-w-2xl mx-auto leading-relaxed">
            전 세계 고양이를 사랑하는 모든 정성 가득한 집사님들을 위한 귀염 힐링, 마음의 평안 처방전.
            왕크니까 왕귀여운 쥴지씨 보며 오늘도 하루의 피로를 사르르 녹여 보세용! 솜방망이는 진리다냥 🐾
          </p>
        </div>
      </footer>
    </div>
  );
}
