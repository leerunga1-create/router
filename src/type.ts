export type Category =
    | "햄버거"
    | "핫도그"
    | "피자"
    | "면류"
    | "사이드"
    | "음료";
export type Tab = "전체" | Category

export type Menu = {
    id: number,
    name: string,
    category: string,
    price: number,
    emoji: string,
    color: string,
    desc: string
}

export type CartItem = Menu & { count: number }

export type OrderInfo = { count: number, total: number }