/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { CAT_ACTIONS } from "../data";
import { playPop, playPurr, playScratch } from "../utils/audio";
import { Calendar, AlertCircle, PlayCircle } from "lucide-react";

interface ActionDeckProps {
  onTriggerAction: (
    actionId: string,
    statChanges: any,
    successMessage: string
  ) => void;
  catTrust: number;
  isMuted: boolean;
}

export const ActionDeck: React.FC<ActionDeckProps> = ({
  onTriggerAction,
  catTrust,
  isMuted
}) => {
  const handleActionClick = (actionId: string, statChanges: any, successMessage: string) => {
    // Game Rules: Nail Clipping requires Trust budget of 30+
    if (actionId === "nails" && catTrust < 30) {
      if (!isMuted) {
        // Play scratch twice to represent hesitation
        playScratch();
        setTimeout(() => playScratch(), 180);
      }
      onTriggerAction(
        "FAIL_NAILS",
        {},
        "하악..! 😿 쥴지씨가 발버둥치며 솜방망이를 휘둘렀습니다! 발톱을 깎으려면 집사와의 신뢰도가 최소 30% 이상이어야 합니다. 먼저 놀이나 그루밍, 물 주기 등으로 신뢰를 쌓고 해제해 주세옹."
      );
      return;
    }

    // Play tactile sound based on action
    if (!isMuted) {
      switch (actionId) {
        case "nails":
          playScratch();
          break;
        case "groom":
          playPurr();
          break;
        default:
          playPop();
          break;
      }
    }

    onTriggerAction(actionId, statChanges, successMessage);
  };

  // Color mapping matching the "Vibrant Palette" theme specification
  const getActionTheme = (id: string) => {
    switch (id) {
      case "play":
        return { border: "hover:border-[#4D96FF]", text: "text-[#4D96FF]", bg: "bg-[#4D96FF]/5", pill: "bg-[#4D96FF]/10 text-[#4D96FF]" };
      case "feed":
        return { border: "hover:border-[#FF7E67]", text: "text-[#FF7E67]", bg: "bg-[#FF7E67]/5", pill: "bg-[#FF7E67]/10 text-[#FF7E67]" };
      case "drink":
        return { border: "hover:border-[#4D96FF]", text: "text-[#4D96FF]", bg: "bg-[#4D96FF]/5", pill: "bg-[#4D96FF]/10 text-[#4D96FF]" };
      case "restroom":
        return { border: "hover:border-[#FFD93D]", text: "text-[#D4B12A]", bg: "bg-[#FFD93D]/5", pill: "bg-[#FFD93D]/10 text-[#D4B12A]" };
      case "nails":
        return { border: "hover:border-[#FF7E67]", text: "text-[#FF7E67]", bg: "bg-[#FF7E67]/5", pill: "bg-[#FF7E67]/10 text-[#FF7E67]" };
      case "groom":
        return { border: "hover:border-[#6BCB77]", text: "text-[#6BCB77]", bg: "bg-[#6BCB77]/5", pill: "bg-[#6BCB77]/10 text-[#6BCB77]" };
      default:
        return { border: "hover:border-gray-400", text: "text-gray-600", bg: "bg-gray-50", pill: "bg-gray-100 text-gray-600" };
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-2 pb-1">
        <Calendar className="w-5 h-5 text-[#FF7E67]" />
        <h3 className="text-base font-black text-[#4A4A4A] tracking-tight">집사의 특별한 하루 일과 🧶</h3>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {CAT_ACTIONS.map((action) => {
          const isNailLocked = action.id === "nails" && catTrust < 30;
          const theme = getActionTheme(action.id);

          return (
            <button
              key={action.id}
              onClick={() =>
                handleActionClick(action.id, action.statChanges, action.successMessage)
              }
              className={`text-left rounded-[26px] border-3 p-4 transition-all duration-200 outline-none flex flex-col justify-between h-40 group cursor-pointer active:scale-[0.98] ${
                isNailLocked
                  ? "bg-[#FFFDFC] border-dashed border-rose-200/80 hover:border-rose-400 opacity-90"
                  : `bg-white border-[#FAF0D7] ${theme.border} hover:shadow-md`
              }`}
            >
              <div className="space-y-2 w-full">
                <div className="flex justify-between items-center">
                  <div className={`w-10 h-10 text-xl rounded-xl border-2 border-transparent flex items-center justify-center transition-transform group-hover:scale-110 ${
                    isNailLocked ? "bg-rose-50 text-rose-300" : `${theme.bg} ${theme.text}`
                  }`}>
                    {action.icon}
                  </div>
                  {isNailLocked ? (
                    <span className="text-[10px] font-black text-rose-500 bg-rose-50 px-2 py-1 rounded-full flex items-center gap-1 border border-rose-100">
                      <AlertCircle className="w-3 h-3 shrink-0" />
                      신뢰도 30% 필요
                    </span>
                  ) : (
                    <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${theme.pill}`}>
                      준비 완료
                    </span>
                  )}
                </div>

                <div className="space-y-1">
                  <h4 className="text-sm font-black text-[#4A4A4A] flex items-center gap-1">
                    {action.label}
                    <span className="text-[10px] opacity-0 group-hover:opacity-100 transition-opacity text-gray-300">👉</span>
                  </h4>
                  <p className="text-[11px] font-bold text-gray-500 leading-snug line-clamp-2">
                    {action.description}
                  </p>
                </div>
              </div>

              <div className="text-[10px] font-mono mt-1 font-bold italic uppercase tracking-wider">
                {isNailLocked ? (
                  <span className="text-rose-400">🔒 신뢰를 좀 더 쌓고 오세용</span>
                ) : (
                  <span className={theme.text}>⚡ {action.effectText}</span>
                )}
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
};
