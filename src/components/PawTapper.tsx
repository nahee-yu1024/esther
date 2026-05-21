/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from "react";
import { Heart, Volume2, VolumeX, Sparkles } from "lucide-react";
import { playPop, playMeow } from "../utils/audio";

interface PawTapperProps {
  likes: number;
  pawTaps: number;
  onLike: () => void;
  onTapPaw: () => void;
  isMuted: boolean;
  onToggleMute: () => void;
}

interface FloatingItem {
  id: number;
  text: string;
  x: number;
  y: number;
  color: string;
  isHeart: boolean;
}

const TA_WORDS = [
  "꾹!",
  "말랑!",
  "냥!",
  "식빵!",
  "쭙쭙!",
  "골골골...",
  "꾹꾹이🐾",
  "왕크왕귀✨",
  "모찌모찌!",
  "부릉부릉💨",
  "젤리 촉촉!",
  "귀여워어!!"
];

export const PawTapper: React.FC<PawTapperProps> = ({
  likes,
  pawTaps,
  onLike,
  onTapPaw,
  isMuted,
  onToggleMute,
}) => {
  const [floaters, setFloaters] = useState<FloatingItem[]>([]);

  // Cleanup floaters
  useEffect(() => {
    if (floaters.length === 0) return;
    const timer = setTimeout(() => {
      setFloaters((prev) => prev.slice(1));
    }, 1200);
    return () => clearTimeout(timer);
  }, [floaters]);

  const triggerPawTap = (e: React.MouseEvent<HTMLButtonElement>) => {
    onTapPaw();
    if (!isMuted) {
      playPop();
    }

    // Get click coords relative to button bounds
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const randomWord = TA_WORDS[Math.floor(Math.random() * TA_WORDS.length)];
    const colors = [
      "text-[#FF7E67]",
      "text-[#FFD93D]",
      "text-rose-500",
      "text-[#4D96FF]",
      "text-[#6BCB77]",
      "text-purple-600"
    ];
    const randomColor = colors[Math.floor(Math.random() * colors.length)];

    const newItem: FloatingItem = {
      id: Date.now() + Math.random(),
      text: randomWord,
      x: x || 120,
      y: y || 100,
      color: randomColor,
      isHeart: false
    };

    setFloaters((prev) => [...prev, newItem]);
  };

  const triggerLike = (e: React.MouseEvent<HTMLButtonElement>) => {
    onLike();
    if (!isMuted) {
      playMeow();
    }

    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const hearts = ["❤️", "💖", "💘", "💌", "💝", "🐾"];
    const randomHeart = hearts[Math.floor(Math.random() * hearts.length)];

    const newItem: FloatingItem = {
      id: Date.now() + Math.random(),
      text: randomHeart,
      x: x || 100,
      y: y || 40,
      color: "text-rose-500 text-lg",
      isHeart: true
    };

    setFloaters((prev) => [...prev, newItem]);
  };

  return (
    <div className="bg-white rounded-[32px] border-4 border-[#FF7E67] p-6 shadow-lg space-y-5 flex flex-col items-center justify-between h-full">
      
      {/* 볼륨 컨트롤 헤더 */}
      <div className="w-full flex justify-between items-center pb-2 border-b-2 border-[#FEF9EF]">
        <div className="flex items-center gap-1.5 text-xs text-[#FF7E67] font-black">
          <Sparkles className="w-4 h-4 text-amber-500 animate-spin-slow animate-pulse" />
          <span>말랑 촉촉 사운드</span>
        </div>
        <button
          onClick={onToggleMute}
          className="text-xs font-bold flex items-center gap-1 text-[#555] hover:text-[#000] transition-colors p-1.5 rounded-full bg-[#FEF9EF] hover:bg-[#FFF2CC] cursor-pointer"
        >
          {isMuted ? (
            <>
              <VolumeX className="w-3.5 h-3.5 text-[#FF7E67]" />
              <span className="text-gray-500">소리 끔</span>
            </>
          ) : (
            <>
              <Volume2 className="w-3.5 h-3.5 text-[#6BCB77]" />
              <span className="text-[#6BCB77]">소리 켬</span>
            </>
          )}
        </button>
      </div>

      {/* 발바닥 탭퍼 컨테이너 */}
      <div className="w-full flex flex-col items-center justify-center py-2 relative">
        <span className="text-xs text-[#555] mb-4 font-black bg-[#FFF2CC]/80 border border-[#FFD93D] px-3 py-1 rounded-full flex items-center gap-1">
          🐾 핑크 젤리를 팡팡 눌러 힐링 충전하세옹!
        </span>
        
        {/* 거대 고양이 젤리 본체 (3D 눌림 피복 효과) */}
        <button
          onClick={triggerPawTap}
          className="relative w-48 h-48 bg-[#FFF9F2] rounded-full border-4 border-[#FFD93D] shadow-[0_8px_0_#D4B12A] hover:-translate-y-0.5 active:translate-y-1 active:shadow-[0_2px_0_#D4B12A] transition-all duration-150 flex flex-col items-center justify-center cursor-pointer group outline-none overflow-hidden"
          title="장난 아프지 않다냥! 눌러보라냥!"
        >
          {/* Paw Pads (4 Top Toes) */}
          <div className="absolute top-8 left-1/2 -translate-x-1/2 flex gap-3.5 z-10">
            {/* Toe 1 */}
            <div className="w-7 h-9 bg-rose-300 rounded-full shadow-inner group-hover:bg-[#FF7E67] group-active:scale-110 transition-transform duration-200" />
            {/* Toe 2 */}
            <div className="w-8 h-10 bg-rose-300 rounded-full shadow-inner group-hover:bg-[#FF7E67] group-active:scale-110 transition-transform duration-250 mt-[-4px]" />
            {/* Toe 3 */}
            <div className="w-8 h-10 bg-rose-300 rounded-full shadow-inner group-hover:bg-[#FF7E67] group-active:scale-110 transition-transform duration-250 mt-[-4px]" />
            {/* Toe 4 */}
            <div className="w-7 h-9 bg-rose-300 rounded-full shadow-inner group-hover:bg-[#FF7E67] group-active:scale-110 transition-transform duration-200" />
          </div>

          {/* Master Center Paw Pad (The big bean) */}
          <div className="w-20 h-16 bg-rose-300 rounded-[50%_50%_45%_45%/_55%_55%_45%_45%] shadow-sm mt-6 relative z-10 group-hover:bg-[#FF7E67] group-hover:scale-105 group-active:scale-110 transition-all duration-150 flex items-center justify-center">
            {/* Soft shine details */}
            <div className="absolute top-2 left-4 w-4 h-2 bg-white/40 rounded-full" />
          </div>

          {/* Drifting floaters absolute within button frame to look amazing */}
          {floaters.map((floater) => (
            <span
              key={floater.id}
              className={`absolute select-none pointer-events-none font-black text-xs animate-float-up ${floater.color}`}
              style={{
                left: `${floater.x}px`,
                top: `${floater.y}px`,
              }}
            >
              {floater.text}
            </span>
          ))}

          {/* Paw Taps Counter Badge */}
          <span className="absolute bottom-5 text-[11px] font-black text-[#FF7E67] bg-white border-2 border-[#FFD93D] rounded-full px-3 py-1 tracking-tight group-hover:bg-amber-50 shadow-3xs uppercase">
            터치 <span className="text-[#3E3830] font-mono font-black">{pawTaps}</span>번
          </span>
        </button>
      </div>

      {/* 좋아요 팡팡 버튼 (Vibrant Palette 3D Button) */}
      <div className="w-full pt-1">
        <button
          onClick={triggerLike}
          className="w-full py-3 px-5 rounded-2xl font-black text-xs md:text-sm bg-[#FF7E67] text-white shadow-[0_6px_0_#C34D3A] hover:-translate-y-0.5 active:translate-y-1 active:shadow-none transition-all flex items-center justify-center gap-2 relative overflow-hidden group/btn cursor-pointer"
        >
          <Heart className="w-5 h-5 fill-white text-white animate-pulse group-hover/btn:scale-120 transition-transform duration-250" />
          <span>쥴지씨 너무 살돋고 이쁘다냥! <span className="font-mono font-black ml-1 bg-[#FEF9EF] text-[#FF7E67] px-2.5 py-0.5 rounded-full shadow-2xs">{likes}</span></span>
        </button>
      </div>
    </div>
  );
};
