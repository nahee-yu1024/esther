/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { CatAction, EvidenceItem, HealthGuideItem } from "./types";

export const CAT_ACTIONS: CatAction[] = [
  {
    id: "play",
    label: "놀아주기",
    icon: "🪄",
    description: "흔들리는 깃털 장난감과 레이저 요정으로 사냥 놀이하기!",
    successMessage: "쥴지씨가 동공을 왕따시만하게 넓히고 점프하며 엉덩이를 씰룩거립니다!",
    effectText: "행복 +15 • 체력 -12 • 신뢰 +5 • 포만 -5",
    statChanges: { happiness: 15, energy: -12, trust: 5, fullness: -5 }
  },
  {
    id: "feed",
    label: "밥먹기",
    icon: "🥫",
    description: "육즙이 가득한 프리미엄 연어 캔과 소고기 동결건조 트릿 냠냠!",
    successMessage: "촵촵촵 소리를 내며 그릇을 깨끗이 비워낸 뒤 챱챱 입맛을 다십니다.",
    effectText: "포만 +20 • 체력 +10 • 행복 +5 • 청결 -5",
    statChanges: { fullness: 20, energy: 10, happiness: 5, cleanliness: -5 }
  },
  {
    id: "drink",
    label: "물먹기",
    icon: "⛲",
    description: "솟아오르는 정수기에서 신선하고 깨끗한 물 촉촉하게 마시기",
    successMessage: "할짝할짝 핑크색 혓바닥으로 졸졸 흐르는 정수기 물을 오랫동안 음미힙니다.",
    effectText: "음수 +20 • 신뢰 +3",
    statChanges: { hydration: 20, trust: 3 }
  },
  {
    id: "restroom",
    label: "볼일 보기",
    icon: "⏳",
    description: "쾌적하고 폭신폭신한 화장실에서 볼일 보고 꼼꼼히 모래 덮기",
    successMessage: "감자와 맛동산을 수확했습니다! 안락하고 시원해진 표정으로 화장실을 뛰쳐나옵니다.",
    effectText: "청결 +15 • 포만 -8 • 행복 +5",
    statChanges: { cleanliness: 15, fullness: -8, happiness: 5 }
  },
  {
    id: "nails",
    label: "발톱 깎기",
    icon: "✂️",
    description: "집사의 안전과 가구 보호를 위해 날카로운 네일 조심조심 다듬기",
    successMessage: "말랑말랑 분홍 젤리를 꾹 쥐어 정밀 조준 성공! 얌전히 참아준 대가로 상상초월 트릿을 대령합니다.",
    effectText: "청결 +10 • 신뢰 +10 • 체력 -8",
    statChanges: { cleanliness: 10, trust: 10, energy: -8 }
  },
  {
    id: "groom",
    label: "그루밍",
    icon: "🪮",
    description: "마치 엄마 고양이의 혀처럼 시원하고 따뜻한 실리콘 브러시 빗질!",
    successMessage: "부르릉... 온몸의 긴장이 풀린 채 모터 소리를 내며 완벽하게 식빵으로 변신합니다.",
    effectText: "청결 +15 • 행복 +10 • 신뢰 +8 • 체력 -5",
    statChanges: { cleanliness: 15, happiness: 10, trust: 8, energy: -5 }
  }
];

export const LOVE_EVIDENCE: EvidenceItem[] = [
  {
    id: "love_purr",
    title: "부릉부릉 ‘골골송’",
    description: "집사 곁에만 다가오면 모터 소리를 내며 온몸으로 진동을 표현합니다.",
    meaning: "고양이가 완벽한 안전함을 느끼고 매우 편안하여 극도의 기쁨과 애정을 쏟아내는 아름다운 주파수 메커니즘입니다.",
    icon: "🎶"
  },
  {
    id: "love_kneading",
    title: "말랑한 ‘꾹꾹이’",
    description: "앞발을 교차하여 집사의 배나 이불을 사정없이 꾹꾹 누릅니다.",
    meaning: "아기 시절 엄마 품에서 젖을 먹던 극상의 포근한 무의식 상태가 소환된 것입니다. 집사를 완전한 엄마로 사랑한다는 수줍은 고백이죠.",
    icon: "👣"
  },
  {
    id: "love_bunting",
    title: "뺨 치기 ‘번팅(Bunting)’",
    description: "머리와 이마, 뺨을 집사의 얼굴이나 손끝, 종아리에 툭툭 비벼옵니다.",
    meaning: "자신만의 천연 페로몬 향기를 집사의 몸에 가득 묻혀 '너는 내 영역이자 내 완전체 가족이야!'라고 도장을 꾸욱 찍는 확실한 소유욕의 표현입니다.",
    icon: "🪙"
  },
  {
    id: "love_meow",
    title: "눈을 맞추는 다정한 ‘미야오’",
    description: "불렀을 때 눈을 예쁘게 지긋이 응시하며 높은 음으로 ‘냐아앙-’하고 답합니다.",
    meaning: "야생 상태에서 다 큰 성묘 고양이는 울음소리로 소통하지 않습니다. 유일하게 신뢰하고 의사소통하기로 약속한 집사에게만 허락하는 스페셜 메일러입니다.",
    icon: "💖"
  },
  {
    id: "love_belly",
    title: "발라당 배 뒤집기",
    description: "갑자기 바닥에 발라당 누워 복슬복슬하고 동그란 배를 보여주며 뒹굽니다.",
    meaning: "동물에게 있어 가장 약점인 부위를 통째로 노출시킨다는 것은 ‘우리는 결코 싸울 일이 없고, 넌 나를 소중히 대해준다’는 강인한 믿음입니다.",
    icon: "🌈"
  },
  {
    id: "love_blink",
    title: "스르륵 우아한 ‘눈키스’",
    description: "눈이 딱 마주쳤을 때 2~3초 간 아주 평온하고 우아하게 지그시 감았다 뜹니다.",
    meaning: "‘난 눈을 감아도 괜찮을 만큼 널 믿어. 그리고 널 경계하지 않고 무척 사랑해’ 라는 전세계 고양이 공용 평화 훈장과 같은 키스입니다.",
    icon: "👀"
  }
];

export const TRUST_EVIDENCE: EvidenceItem[] = [
  {
    id: "trust_shadow",
    title: "집사 스토커 (졸졸 졸)",
    description: "화장실, 서재, 부엌 등 싱크대 위까지 가는 길 모두를 졸졸 쫓아다닙니다.",
    meaning: "단지 간식을 유도하는 것이 아니라, 당신 곁에 속해 있을 때 무한한 소속감과 안정 충전이 되므로 한순간도 놓치기 싫다는 마음의 발로입니다.",
    icon: "🚶"
  },
  {
    id: "trust_tail",
    title: "물음표 모양의 꼿꼿한 꼬리",
    description: "집사를 보고 다가올 때 하늘을 향해 안테나처럼 꼿꼿이 곧추세운 채 꼬리 끝만 살짝 굽힙니다.",
    meaning: "경계가 완전히 풀어진 무적의 긍정적인 기대 상태입니다. '안녕 내 단짝! 반갑고 심장 뛰어!'라는 온몸의 시각 신호입니다.",
    icon: "🐈"
  },
  {
    id: "trust_butt",
    title: "뒤통수와 엉덩이 내주기",
    description: "식빵이나 낮잠을 청할 때 집사를 정면으로 보지 않고 등을 완전히 뒤돌려 앉습니다.",
    meaning: "혹독한 야생의 등 뒤 시야 공격을 집사인 당신이 철옹성처럼 수호하고 방어해 줄 테니 걱정 없다는, 엄청나게 든든한 조력자 임명장입니다.",
    icon: "🍑"
  },
  {
    id: "trust_sensitive",
    title: "극비 취약 존 터치 허용",
    description: "턱밑, 귀 뒤뿐만 아니라 가장 삼가야 할 앞발, 뒷발, 꼬리 끝을 만져도 솜방망이를 꺼내지 않습니다.",
    meaning: "몸의 반사 신경이 극도로 집중되는 신경 말단을 건드려도 온화할 수 있다는 것은 타인에 대한 절대복종과 평생의 파트너십을 인정하는 상태입니다.",
    icon: "🐾"
  },
  {
    id: "trust_chest_sleep",
    title: "무릎 및 가슴 위 무단 주차",
    description: "소파나 침대에 누우면 야금야금 걸어와 배 위에 올라와 육중하게 식빵을 구우며 잡니다.",
    meaning: "가장 규칙적이고 편안한 주인의 잔잔한 심장 박동과 따뜻한 허파의 온도를 자신의 둥지로 삼으려는 안락한 신앙의 증거입니다.",
    icon: "🍞"
  },
  {
    id: "trust_bed_pillow",
    title: "베개 나눠 베기",
    description: "한 침대에서 무조건 함께 잠을 자되, 은근히 집사의 얼굴 바로 옆이나 머리맡을 파고듭니다.",
    meaning: "자신과 동등하고 기품 있는 무리의 우두머리 동반자로 당신을 대우하는 아주 대견한 사회적 동지 선언입니다.",
    icon: "🛌"
  }
];

export const HEALTH_GUIDES: HealthGuideItem[] = [
  {
    id: "guide_protein",
    category: "diet",
    title: "고품질 단백질과 균형 잡힌 식단",
    subtitle: "동물성 아미노산(타우린) 필수 섭취의 원칙",
    description: "고양이는 완벽한 육식 동물입니다. 특히 타우린이나 아르기닌 등이 무조건 사료에 포함되어 고품질 가금류/어류 단백질로 가득 채워져야 맹목적인 심장 질환이나 시력 감퇴를 완벽히 차단할 수 있습니다.",
    actionTip: "주식 사료를 고를 때 첫 원료명이 뼈를 발라낸 신선한 육류인지 확인하고 영양성분의 높은 배율을 가늠하세요."
  },
  {
    id: "guide_hydration",
    category: "diet",
    title: "신선한 정수 순환과 수분 공급 규칙",
    subtitle: "고양이 최대의 적 요로 및 신장 예방",
    description: "고양이 조상은 건조한 사막 출신으로 목마름을 아주 느리게 인지하여 만성적인 탈수를 겪기 쉽고, 이는 곧 치명적인 신부전증으로 이어집니다. 몸무게 1kg당 약 50~60ml의 풍부한 수분이 필요합니다.",
    actionTip: "주기적으로 흐르는 순환식 자동 분수 정수기를 배치해주고, 사막 모래밭에서 최대한 먼 곳에 식수대를 마련하면 물먹는 기쁨이 치솟아 올라갑니다."
  },
  {
    id: "guide_restroom",
    category: "environment",
    title: "‘N+1’ 안락한 모래 화장실 세팅",
    subtitle: "스트레스 없는 위생적인 배변 본능 수호",
    description: "화장실 환경이 취약하면 배변을 꾹 참다가 고양이 하부요로계 질환(FLUTD)을 유발하거나 소파에 실수하게 됩니다. 조용하고 사방이 탁 트여 포식자에게 숨을 수 있는 공간이 최고의 화장실 요지입니다.",
    actionTip: "고양이 마리 수보다 1개 더 많은 화장실을 집안 각 권역에 배치하고, 매일 2회 배설물을 치우며 월 1회 완전 세척을 생활화합니다."
  },
  {
    id: "guide_playtime",
    category: "mental",
    title: "하루 최소 3회 ‘사냥 놀이’ 루틴",
    subtitle: "지루함 퇴치와 비만 억제 및 사냥감 사수",
    description: "사냥 본능이 거세되면 우울감과 과한 야간 우두두 질주(우다다)로 에너지가 왜곡됩니다. 놀이를 통해 잡는 근육을 풀고 에너지를 완전히 소진하는 것이 최선의 스트레스 해소책입니다.",
    actionTip: "깃털을 단순하게 돌리기보다 날아가는 참새, 기어가는 바퀴벌레의 주사 경로를 사정없이 시뮬레이션하고 반드시 마지막엔 간식 보상으로 잡은 쾌감을 만끽시켜야 합니다."
  },
  {
    id: "guide_cleaning",
    category: "environment",
    title: "매일 한 번의 세심한 ‘눈/귀/빗질’ 브러싱",
    subtitle: "모구 배출(헤어볼) 완화와 완벽한 외투 관리",
    description: "매일 그루밍으로 수많은 털을 스스로 집어 삼키다보면 위장에 털 뭉치가 굳어 헤어볼 구토를 심하게 유발합니다. 죽은 털을 정기적으로 수거해 주면 삼키는 털양이 80% 줄어들며 털빠짐도 평화로워집니다.",
    actionTip: "모근에 상처가 가지 않는 보들보들한 빗으로 머리에서 꼬리 방향으로 자연스러운 브러싱 마사지를 매일 5분씩 안겨 드립니다."
  },
  {
    id: "guide_vet",
    category: "medical",
    title: "연 1회 세심한 정기 건강검진 및 예방접종",
    subtitle: "아픔을 극도로 티내지 않는 영리한 습성",
    description: "고양이는 자연에서 약한 모습을 보이면 곧 죽음이었기 때문에 뼈마디가 쑤시거나 치아가 썩어도 평소와 동일하게 골골송을 부르며 아픔을 강인하게 숨깁니다. 정기 피검사는 보이지 않는 고통의 신호판입니다.",
    actionTip: "매 정기 예방접종 시즌을 활용하여 기본 요검사와 피검사 수치를 체크해 두고 정상 시절의 지표를 보관해주어야 비교 분석이 용이합니다."
  }
];
