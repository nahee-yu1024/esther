/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { HEALTH_GUIDES } from "../data";
import { playPop } from "../utils/audio";
import { BookOpen, Check, Award, Flame, Compass, HeartPulse } from "lucide-react";

interface HealthGuidesSectionProps {
  isMuted: boolean;
  studiedList: Record<string, boolean>;
  onToggleStudied: (id: string) => void;
}

export const HealthGuidesSection: React.FC<HealthGuidesSectionProps> = ({
  isMuted,
  studiedList,
  onToggleStudied,
}) => {
  const [activeCategory, setActiveCategory] = useState<"all" | "diet" | "environment" | "medical" | "mental">("all");

  const categories = [
    { id: "all", label: "전체 백과", icon: "📚" },
    { id: "diet", label: "사료와 물 가꾸기", icon: "🥫" },
    { id: "environment", label: "쾌적한 영역설계", icon: "🏡" },
    { id: "mental", label: "방구석 사냥놀이", icon: "🪄" },
    { id: "medical", label: "예방과 이상신호", icon: "🩺" }
  ];

  const filteredGuides = activeCategory === "all"
    ? HEALTH_GUIDES
    : HEALTH_GUIDES.filter((guide) => guide.category === activeCategory);

  const totalStudied = HEALTH_GUIDES.filter((g) => studiedList[g.id]).length;
  const studyProgressPercent = Math.round((totalStudied / HEALTH_GUIDES.length) * 100);

  const getAcademicTitle = () => {
    if (studyProgressPercent === 100) return "👑 우주 대주권 고양이 박사 (학위 수료)";
    if (studyProgressPercent >= 60) return "🎓 숙련된 고참 프로 집사";
    if (studyProgressPercent >= 30) return "✏️ 책 읽는 예비 초보 집사";
    return "🌱 좌충우돌 신입 아기 집사";
  };

  const handleStudyToggle = (id: string) => {
    onToggleStudied(id);
    if (!isMuted) {
      playPop();
    }
  };

  const getCategoryTheme = (category: string) => {
    switch (category) {
      case "diet":
        return { bg: "bg-[#4D96FF]/10", border: "border-[#4D96FF]", text: "text-[#4D96FF]", label: "올바른 먹거리 식단" };
      case "environment":
        return { bg: "bg-[#FFD93D]/10", border: "border-[#FFD93D]", text: "text-[#D4B12A]", label: "생활 영역 환경" };
      case "mental":
        return { bg: "bg-[#9B5DE5]/10", border: "border-[#9B5DE5]", text: "text-[#9B5DE5]", label: "사냥 교감 소통" };
      default:
        return { bg: "bg-[#FF7E67]/10", border: "border-[#FF7E67]", text: "text-[#FF7E67]", label: "의료 질환 케어" };
    }
  };

  return (
    <div className="space-y-5">
      {/* 공부 진척도 분석 카드 */}
      <div className="bg-white border-4 border-[#FF7E67] rounded-[28px] p-5 shadow-md">
        <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-3">
          <div className="space-y-1">
            <span className="text-[10px] uppercase tracking-wider text-[#FF7E67] font-black block">
              CAT SCIENCE KNOWLEDGE ACADEMY
            </span>
            <h4 className="text-sm sm:text-base font-black text-[#4A4A4A]">
              배움 가득! 집사 건강 상식 스펙 점수 🎓
            </h4>
            <div className="text-xs text-gray-500 font-bold flex items-center gap-1.5 pt-0.5">
              <span>현재 집사 등급:</span>
              <span className="text-[#FF7E67] bg-[#FF7E67]/10 px-2.5 py-0.5 rounded-full font-black text-xs">
                {getAcademicTitle()}
              </span>
            </div>
          </div>
          
          <div className="flex items-center gap-3 self-end sm:self-center">
            <div className="text-right">
              <span className="text-xs font-black text-gray-400 block">백과 도달도</span>
              <span className="text-base font-black text-[#FF7E67] font-mono">{studyProgressPercent}%</span>
            </div>
            {/* Progress circle representation */}
            <div className="w-12 h-12 rounded-2xl border-3 border-[#FFD93D] bg-[#FEF9EF] flex items-center justify-center relative overflow-hidden shrink-0">
              <div 
                className="absolute inset-x-0 bottom-0 bg-[#FFD93D]/50 transition-all duration-500" 
                style={{ height: `${studyProgressPercent}%` }}
              />
              <span className="text-xs font-black text-[#4A4A4A] z-10">{totalStudied}/{HEALTH_GUIDES.length}</span>
            </div>
          </div>
        </div>

        {/* ProgressBar */}
        <div className="w-full bg-[#FEF9EF] rounded-full h-3.5 mt-4 border border-[#FFE8B5] overflow-hidden">
          <div 
            className="bg-[#FFD93D] h-full rounded-full transition-all duration-500"
            style={{ width: `${studyProgressPercent}%` }}
          />
        </div>
      </div>

      {/* 카테고리 필터링 탭 */}
      <div className="flex gap-2 overflow-x-auto pb-2.5 scrollbar-thin">
        {categories.map((cat) => (
          <button
            key={cat.id}
            onClick={() => setActiveCategory(cat.id as any)}
            className={`whitespace-nowrap px-4 py-2 rounded-full text-xs font-black border-2 transition-all cursor-pointer ${
              activeCategory === cat.id
                ? "bg-[#FFD93D] border-[#FFD93D] text-[#4A4A4A] shadow-[0_3px_0_#D4B12A] -translate-y-0.5"
                : "bg-white border-[#FAF0D7] text-gray-500 hover:border-[#FFD93D] hover:text-[#4A4A4A]"
            }`}
          >
            <span className="mr-1">{cat.icon}</span>
            {cat.label}
          </button>
        ))}
      </div>

      {/* 백과 글 리스트 */}
      <div className="space-y-4">
        {filteredGuides.map((guide) => {
          const isStudied = !!studiedList[guide.id];
          const theme = getCategoryTheme(guide.category);

          return (
            <div
              key={guide.id}
              className={`rounded-[26px] border-3 p-5 transition-all duration-200 relative ${
                isStudied
                  ? "bg-[#FFFDFC] border-[#ECE7E0] opacity-95"
                  : "bg-white border-[#FAF0D7] hover:border-[#4D96FF] shadow-sm"
              }`}
            >
              {/* 상단 뱃지 라인 */}
              <div className="flex justify-between items-start gap-4">
                <div className="space-y-1.5">
                  <span className={`inline-block text-[10px] font-black px-2 py-0.5 rounded-lg uppercase tracking-wider ${theme.bg} ${theme.text}`}>
                    {theme.label}
                  </span>
                  <h4 className="text-sm sm:text-base font-black text-[#4A4A4A] leading-snug">
                    {guide.title}
                  </h4>
                  <p className="text-xs font-bold text-[#FF7E67]">
                    {guide.subtitle}
                  </p>
                </div>

                {/* 공부완료 체크 */}
                <button
                  onClick={() => handleStudyToggle(guide.id)}
                  className={`px-3.5 py-1.5 rounded-full border-2 text-xs font-black transition-all flex items-center gap-1 shrink-0 select-none cursor-pointer ${
                    isStudied
                      ? "bg-[#6BCB77] border-[#6BCB77] text-white shadow-[0_2px_0_#53A35C] active:translate-y-0.5"
                      : "bg-white border-[#FAF0D7] text-gray-500 hover:border-[#FF7E67] hover:text-[#FF7E67] shadow-[0_2px_0_#FAF0D7]"
                  }`}
                >
                  <Check className="w-4 h-4 stroke-[3px]" />
                  <span>{isStudied ? "이해 완료!" : "공부할래용"}</span>
                </button>
              </div>

              {/* 디테일 내용 본문 */}
              <p className="text-xs text-[#555] font-semibold leading-relaxed mt-4 pt-4 border-t-2 border-dashed border-[#FEF9EF]">
                {guide.description}
              </p>

              {/* 집사 처방 꿀팁 박스 */}
              <div className="bg-[#FEF9EF] border-2 border-[#FFF2CC] rounded-2xl p-4 mt-4 flex items-start gap-3">
                <span className="text-lg p-1.5 rounded-xl bg-white shadow-3xs outline-none">💡</span>
                <div className="space-y-1">
                  <span className="text-[10px] text-[#D4B12A] font-black uppercase tracking-wider block">집사 수첩 핵심 요약 실천비법</span>
                  <p className="text-xs text-[#555] leading-relaxed font-extrabold">
                    {guide.actionTip}
                  </p>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
