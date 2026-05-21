/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { CatState } from "../types";
import { Heart, Activity, ShieldCheck, RefreshCw } from "lucide-react";

interface StatusMetersProps {
  stats: CatState;
  onResetStats: () => void;
}

export const StatusMeters: React.FC<StatusMetersProps> = ({ stats, onResetStats }) => {
  // Map specific vibrant color per status for that gorgeous rich palette
  const getStatTheme = (label: string) => {
    switch (label) {
      case "행복도":
        return { color: "bg-[#FF7E67]", text: "text-[#FF7E67]" };
      case "포만감":
        return { color: "bg-[#FFD93D]", text: "text-[#D4B12A]" };
      case "음수량":
        return { color: "bg-[#4D96FF]", text: "text-[#4D96FF]" };
      case "청결도":
        return { color: "bg-[#6BCB77]", text: "text-[#6BCB77]" };
      case "체력":
        return { color: "bg-[#FF8B94]", text: "text-[#FF8B94]" };
      case "신뢰도":
        return { color: "bg-[#9B5DE5]", text: "text-[#9B5DE5]" };
      default:
        return { color: "bg-gray-400", text: "text-gray-500" };
    }
  };

  const getJuljiMessage = () => {
    const { happiness, fullness, hydration, cleanliness, energy, trust } = stats;

    if (fullness <= 30) {
      return "배가 고파서 웅크려 있어용.. 캔 하나만 주세용! 🥫";
    }
    if (hydration <= 30) {
      return "목이 말라서 카랑카랑 골골거려요. 신선한 물 한 모금 어때요? ⛲";
    }
    if (cleanliness <= 30) {
      return "엉덩이랑 젤리에 모래가 잔뜩 묻어 꼬지질해용.. 🧹";
    }
    if (energy <= 20) {
      return "지쳐서 꿈틀거릴 힘도 없어용. 빗질로 릴렉스 시켜줄 시간! 💤";
    }
    if (happiness > 80 && trust > 80) {
      return "집사님을 가장 사랑하는 쥴지씨! 온 세상을 다 품은 듯 행복해요 💖";
    }
    if (happiness > 75) {
      return "왕크니까 왕귀여운 쥴지씨! 꼬리를 살랑이며 기분이 짱 좋아요! ✨";
    }
    return "집사님과 포근한 하루를 보내는 중... 골골골 🐾";
  };

  const meterItems = [
    { label: "행복도", value: stats.happiness, icon: "🥰" },
    { label: "포만감", value: stats.fullness, icon: "🥫" },
    { label: "음수량", value: stats.hydration, icon: "⛲" },
    { label: "청결도", value: stats.cleanliness, icon: "🧹" },
    { label: "체력", value: stats.energy, icon: "⚡" },
    { label: "신뢰도", value: stats.trust, icon: "🤝" },
  ];

  return (
    <div className="bg-white rounded-[32px] border-4 border-[#FFD93D] p-6 shadow-lg space-y-4">
      <div className="flex justify-between items-center pb-2 border-b-2 border-[#FEF9EF]">
        <div className="flex items-center gap-2">
          <Activity className="w-5 h-5 text-[#FF7E67]" />
          <h2 className="text-base font-black text-[#4A4A4A] tracking-tight">쥴지씨 실시간 컨디션 상태</h2>
        </div>
        <button
          onClick={onResetStats}
          className="text-xs font-bold text-[#FF7E67] hover:text-[#d3553e] flex items-center gap-1 transition-all px-3 py-1.5 rounded-full bg-[#FEF9EF] border-2 border-transparent hover:border-[#FF7E67]/20 active:scale-95"
          title="처음 상태로 되돌리기"
        >
          <RefreshCw className="w-3.5 h-3.5" />
          초기화
        </button>
      </div>

      {/* 실시간 율지 생각 말뭉치 */}
      <div className="bg-[#FEF9EF] border-2 border-[#FFF2CC] rounded-2xl p-4 text-center text-xs md:text-sm text-[#4A4A4A] font-extrabold leading-relaxed relative">
        <span className="text-[#FFD93D] font-serif absolute -top-1 left-2 text-2xl">“</span>
        {getJuljiMessage()}
        <span className="text-[#FFD93D] font-serif absolute -bottom-4 right-2 text-2xl">”</span>
      </div>

      {/* 상태 메터 목록 */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-4 pt-1">
        {meterItems.map((item) => {
          const theme = getStatTheme(item.label);
          return (
            <div key={item.label} className="space-y-1.5 group relative">
              <div className="flex justify-between text-xs font-bold">
                <span className="text-[#555] flex items-center gap-1">
                  <span>{item.icon}</span>
                  {item.label}
                </span>
                <span className={`${theme.text} font-black text-xs font-mono`}>{item.value}%</span>
              </div>
              
              <div className="w-full bg-[#F5F5F5] rounded-full h-3 border border-[#E9E9E9] overflow-hidden">
                <div
                  className={`h-full rounded-full transition-all duration-700 ease-out ${theme.color}`}
                  style={{ width: `${item.value}%` }}
                />
              </div>
            </div>
          );
        })}
      </div>

      <div className="flex items-center gap-1.5 justify-center text-[10px] sm:text-xs text-[#8C7A6B] font-bold bg-[#FEF9EF] p-2.5 rounded-xl border border-[#FAEDCD]">
        <ShieldCheck className="w-4 h-4 text-[#6BCB77]" />
        <span>컨디션 수치가 30% 이하로 처지면 쥴지씨가 기운이 없어집니다! 🍼</span>
      </div>
    </div>
  );
};
