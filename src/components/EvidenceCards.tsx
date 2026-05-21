/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { LOVE_EVIDENCE, TRUST_EVIDENCE } from "../data";
import { playPurr } from "../utils/audio";
import { Heart, ShieldCheck, Check, Info, Award } from "lucide-react";

interface EvidenceCardsProps {
  isMuted: boolean;
  observedList: Record<string, boolean>;
  onToggleObserved: (id: string) => void;
}

export const EvidenceCards: React.FC<EvidenceCardsProps> = ({
  isMuted,
  observedList,
  onToggleObserved,
}) => {
  const [activeSubTab, setActiveSubTab] = useState<"love" | "trust">("love");
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const currentList = activeSubTab === "love" ? LOVE_EVIDENCE : TRUST_EVIDENCE;
  const totalObserved = currentList.filter((item) => observedList[item.id]).length;

  const handleCardClick = (id: string) => {
    setExpandedId(expandedId === id ? null : id);
    if (!isMuted) {
      playPurr();
    }
  };

  const handleCheckClick = (e: React.MouseEvent, id: string) => {
    e.stopPropagation(); // prevent expanding card when toggling the checkbox
    onToggleObserved(id);
    if (!isMuted && !observedList[id]) {
      playPurr();
    }
  };

  return (
    <div className="space-y-4">
      {/* 서브 네비게이션 */}
      <div className="flex bg-[#FEF9EF] p-1.5 rounded-[22px] border-3 border-[#FFD93D] gap-1">
        <button
          onClick={() => {
            setActiveSubTab("love");
            setExpandedId(null);
          }}
          className={`flex-1 py-2.5 text-xs font-black rounded-[15px] transition-all flex items-center justify-center gap-1.5 cursor-pointer ${
            activeSubTab === "love"
              ? "bg-[#FF7E67] text-white shadow-md"
              : "text-[#FF7E67] hover:bg-[#FF7E67]/5"
          }`}
        >
          <Heart className="w-4 h-4 fill-current shrink-0" />
          <span>사랑하는 증거 {activeSubTab === "love" && `(${totalObserved}/${LOVE_EVIDENCE.length})`}</span>
        </button>
        <button
          onClick={() => {
            setActiveSubTab("trust");
            setExpandedId(null);
          }}
          className={`flex-1 py-2.5 text-xs font-black rounded-[15px] transition-all flex items-center justify-center gap-1.5 cursor-pointer ${
            activeSubTab === "trust"
              ? "bg-[#6BCB77] text-white shadow-md"
              : "text-[#6BCB77] hover:bg-[#6BCB77]/5"
          }`}
        >
          <ShieldCheck className="w-4 h-4 shrink-0" />
          <span>신뢰하는 증거 {activeSubTab === "trust" && `(${totalObserved}/${TRUST_EVIDENCE.length})`}</span>
        </button>
      </div>

      {/* 안내 메시지 */}
      <div className="bg-[#FFF9E6] text-[#7A6B53] text-xs px-4 py-3 rounded-2xl flex items-center gap-2.5 border-2 border-[#FFD93D]">
        <Info className="w-4 h-4 text-[#FF7E67] shrink-0 animate-bounce" />
        <span className="font-bold">
          아래 행동 목록에서 쥴지씨가 집사님께 보여준 적 있는 이쁜 행동을 선택하면 고양이 속마음이 풀립니다!
        </span>
      </div>

      {/* 증거 카드 그리드 */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {currentList.map((item) => {
          const isObserved = !!observedList[item.id];
          const isExpanded = expandedId === item.id;

          const cardStyles = isObserved
            ? activeSubTab === "love"
              ? "bg-[#FFF9F9] border-[#FF7E67] shadow-sm transform hover:scale-[1.01]"
              : "bg-[#FFFDF6] border-[#6BCB77] shadow-sm transform hover:scale-[1.01]"
            : "bg-white border-[#FAF0D7] hover:border-[#FFD93D]";

          return (
            <div
              key={item.id}
              onClick={() => handleCardClick(item.id)}
              className={`rounded-[24px] border-3 p-4.5 transition-all duration-200 cursor-pointer text-left select-none relative ${cardStyles}`}
            >
              {/* 카드 상단 헤더 */}
              <div className="flex justify-between items-center">
                <div className="flex items-center gap-3">
                  <div className={`w-10 h-10 rounded-2xl flex items-center justify-center text-lg border-2 ${
                    isObserved 
                      ? activeSubTab === "love" ? "bg-rose-100/60 border-rose-200 text-rose-600 animate-pulse" : "bg-emerald-100/60 border-emerald-200 text-emerald-700 animate-pulse"
                      : "bg-[#FAF8F5] border-[#F0EBE0] text-gray-400"
                  }`}>
                    {item.icon}
                  </div>
                  <div>
                    <h4 className="text-xs sm:text-sm font-black text-[#4A4A4A] tracking-tight">{item.title}</h4>
                    <span className="text-[10px] text-[#A39485] font-bold">눌러서 속마음 해제</span>
                  </div>
                </div>

                {/* 둥근 체크버튼 */}
                <button
                  onClick={(e) => handleCheckClick(e, item.id)}
                  className={`w-7 h-7 rounded-full border-2 flex items-center justify-center transition-all cursor-pointer ${
                    isObserved
                      ? activeSubTab === "love"
                        ? "bg-[#FF7E67] border-[#FF7E67] text-white shadow-sm"
                        : "bg-[#6BCB77] border-[#6BCB77] text-white shadow-sm"
                      : "bg-transparent border-[#FAF0D7] hover:border-[#FFD93D] text-transparent"
                  }`}
                >
                  <Check className="w-4 h-4 stroke-[3px]" />
                </button>
              </div>

              {/* 기본 요약글 */}
              <p className="text-xs text-[#555] font-bold mt-3 leading-relaxed">
                {item.description}
              </p>

              {/* 디테일 해석부 (확장 모드) */}
              {isExpanded && (
                <div className={`mt-3.5 pt-3.5 border-t-2 border-dashed ${
                  activeSubTab === "love" ? "border-rose-100" : "border-emerald-100"
                } text-xs leading-relaxed animate-fade-in`}>
                  <strong className={`${activeSubTab === "love" ? "text-rose-600" : "text-[#6BCB77]"} font-black flex items-center gap-1 mb-1`}>
                    💡 감동 속보! 쥴지씨의 속마음 해몽:
                  </strong>
                  <p className="text-[#555] font-extrabold bg-[#FFFDF6] p-3 rounded-2xl border-2 border-dashed border-[#FFD93D] leading-normal">
                    {item.meaning}
                  </p>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* 완료 축하 메달 */}
      <div className="pt-2">
        {totalObserved === currentList.length && (
          <div className="bg-[#FFFDF6] border-4 border-[#FFD93D] rounded-[28px] p-5 text-center space-y-2 animate-bounce-soft shadow-md">
            <div className="inline-flex w-12 h-12 rounded-2xl bg-amber-100 flex items-center justify-center">
              <Award className="w-6 h-6 text-amber-600 animate-pulse" />
            </div>
            <h4 className="text-sm font-black text-[#4A4A4A]">
              🎉 완 전 등 극 ! {activeSubTab === "love" ? "우주 최강 집사 칭호!" : "영혼의 동반 칭호!"} 달성!
            </h4>
            <p className="text-xs font-bold text-[#8C7A6B] leading-relaxed">
              쥴지씨의 모든 행동과 마음을 100% 이해하는 일등 집사입니다! 이제 정식으로 가문의 칭호를 하사한다냥! 🐾
            </p>
          </div>
        )}
      </div>
    </div>
  );
};
