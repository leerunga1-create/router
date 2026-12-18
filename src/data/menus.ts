import type { Menu, Tab } from "../type";



// 카테고리 탭에 보여 줄 이름 ("전체"는 모든 메뉴)
export const categories: Tab[] = ["전체", "햄버거", "핫도그", "피자", "면류", "사이드", "음료"];

export const menus: Menu[] = [
    { id: 1, name: "오리지널 치즈버거", category: "햄버거", price: 4000, emoji: "🍔", color: "#FEF3C7", desc: "기본에 충실한 수제 치즈버거입니다." },
    { id: 2, name: "케이준 감자튀김", category: "사이드", price: 4500, emoji: "🍟", color: "#EDE9FE", desc: "오리지널과는 다른 매력의 감자튀김입니다." },
    { id: 3, name: "베이컨 마요 핫도그", category: "핫도그", price: 5500, emoji: "🌭", color: "#FCE7F3", desc: "베이컨과 마요네즈가 잘 어우러진 핫도그입니다." },
    { id: 4, name: "페퍼로니 피자", category: "피자", price: 5000, emoji: "🍕", color: "#ECFDF5", desc: "페퍼로니 가득한 피자 한 조각입니다" },
    { id: 5, name: "치즈 계란라면", category: "면류", price: 5000, emoji: "🍜", color: "#FDF2E9", desc: "치즈와 계란을 넣어 감칠맛을 살렸습니다." },
    { id: 6, name: "특제 비빔면", category: "면류", price: 5500, emoji: "🍝", color: "#FEF9C3", desc: "특제소스로 만든 시원한 비빔면입니다." },
    { id: 7, name: "크런치 닭다리", category: "사이드", price: 5000, emoji: "🍗", color: "#F1F5F9", desc: "크런치한 식감의 닭다리 한 조각입니다." },
    { id: 8, name: "콜라 1L", category: "음료", price: 3500, emoji: "🥤", color: "#FFEDD5", desc: "시원한 코카콜라입니다." },

    // 햄버거
    { id: 9, name: "더블 패티버거", category: "햄버거", price: 7500, emoji: "🥩", color: "#FEE2E2", desc: "두 장의 소고기 패티로 풍부한 육즙을 느낄 수 있습니다." },
    { id: 10, name: "베이컨 치즈버거", category: "햄버거", price: 6500, emoji: "🥓", color: "#FFE4E6", desc: "바삭한 베이컨과 고소한 치즈를 더했습니다." },
    { id: 11, name: "아보카도 버거", category: "햄버거", price: 7000, emoji: "🥑", color: "#DCFCE7", desc: "부드러운 아보카도와 신선한 채소가 어우러진 버거입니다." },

    // 핫도그
    { id: 12, name: "모짜렐라 핫도그", category: "핫도그", price: 4500, emoji: "🧀", color: "#FEF9C3", desc: "쭉 늘어나는 모짜렐라 치즈를 가득 넣었습니다." },
    { id: 13, name: "칠리 소시지 핫도그", category: "핫도그", price: 5500, emoji: "🌶️", color: "#FECACA", desc: "매콤한 칠리소스와 육즙 가득한 소시지를 담았습니다." },
    { id: 14, name: "콘치즈 핫도그", category: "핫도그", price: 5000, emoji: "🌽", color: "#FEF3C7", desc: "달콤한 옥수수와 고소한 치즈를 더했습니다." },

    // 피자
    { id: 15, name: "하와이안 피자", category: "피자", price: 5500, emoji: "🍍", color: "#FEF9C3", desc: "달콤한 파인애플과 짭조름한 햄이 어우러진 피자입니다." },
    { id: 16, name: "마르게리타 피자", category: "피자", price: 6000, emoji: "🍅", color: "#FEE2E2", desc: "신선한 토마토와 바질의 풍미를 살렸습니다." },
    { id: 17, name: "트러플 머쉬룸 피자", category: "피자", price: 7500, emoji: "🍄", color: "#F5E6D3", desc: "향긋한 트러플 오일과 버섯을 가득 올렸습니다." },

    // 면류
    { id: 18, name: "새우 크림파스타", category: "면류", price: 8500, emoji: "🍤", color: "#FFEDD5", desc: "탱글한 새우와 부드러운 크림소스가 어우러진 파스타입니다." },
    { id: 19, name: "매콤 해물우동", category: "면류", price: 7500, emoji: "🦐", color: "#FCE7F3", desc: "신선한 해산물과 얼큰한 국물의 조화가 매력적입니다." },

    // 사이드
    { id: 20, name: "버터 갈릭 브레드", category: "사이드", price: 3500, emoji: "🥖", color: "#FEF3C7", desc: "바삭한 빵에 향긋한 마늘과 버터를 더했습니다." },
    { id: 21, name: "프레시 가든 샐러드", category: "사이드", price: 4500, emoji: "🥗", color: "#DCFCE7", desc: "신선한 채소와 상큼한 드레싱을 곁들인 샐러드입니다." },

    // 음료
    { id: 22, name: "레몬 에이드", category: "음료", price: 4000, emoji: "🍋", color: "#FEF9C3", desc: "상큼한 레몬과 탄산이 어우러진 음료입니다." },
    { id: 23, name: "딸기 밀크셰이크", category: "음료", price: 5500, emoji: "🍓", color: "#FCE7F3", desc: "달콤한 딸기와 부드러운 우유를 함께 갈아 만들었습니다." },

];