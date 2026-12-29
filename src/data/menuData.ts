export type MenuDivision = "beverages" | "food";

export interface MenuItem {
  id: string;
  name: string;
  price: number; // in thousands (e.g., 24 = 24K, 7.5 = 7.5K)
  category: string;
  subCategory?: string;
  division: MenuDivision;
  signature?: boolean;
  popular?: boolean;
  note?: string;
}

export interface MenuCategoryMeta {
  id: string;
  label: string;
  division: MenuDivision;
  subtitle: string;
  pageCode: string;
}

export const MENU_CATEGORIES: MenuCategoryMeta[] = [
  // Beverages
  {
    id: "Lunnar Signature",
    label: "Lunnar Signature",
    division: "beverages",
    subtitle: "Racikan kopi khas racikan bar Lunnar yang tidak ditemukan di tempat lain",
    pageCode: "01",
  },
  {
    id: "Coffee",
    label: "Coffee",
    division: "beverages",
    subtitle: "Black coffee, milk-based classics, affogato dessert & manual brew V60",
    pageCode: "02–04",
  },
  {
    id: "Mocktail",
    label: "Mocktail",
    division: "beverages",
    subtitle: "Minuman segar berkarakter untuk menemani sore hingga larut malam",
    pageCode: "05",
  },
  {
    id: "Milk-Based",
    label: "Milk-Based",
    division: "beverages",
    subtitle: "Pilihan creamy non-coffee dari matcha, cokelat, taro hingga milkshake",
    pageCode: "06",
  },
  {
    id: "Tea & Lainnya",
    label: "Tea & Lainnya",
    division: "beverages",
    subtitle: "Teh buah menyegarkan dan air mineral",
    pageCode: "07",
  },
  // Food
  {
    id: "Main Course",
    label: "Main Course",
    division: "food",
    subtitle: "Hidangan utama mengenyangkan dari nasi goreng signature hingga sop iga",
    pageCode: "08",
  },
  {
    id: "Rice Bowl",
    label: "Rice Bowl",
    division: "food",
    subtitle: "Praktis untuk teman WFC dan makan siang santai",
    pageCode: "09",
  },
  {
    id: "Pasta & Noodle",
    label: "Pasta & Noodle",
    division: "food",
    subtitle: "Comfort food klasik hangat, dari mie hingga spaghetti & mac n cheese",
    pageCode: "10",
  },
  {
    id: "Snack Appetizer",
    label: "Snack Appetizer",
    division: "food",
    subtitle: "Teman wajib saat main billiard, nobar, dan nongkrong bareng geng",
    pageCode: "11–12",
  },
  {
    id: "Dessert",
    label: "Dessert",
    division: "food",
    subtitle: "Penutup manis dari waffle, pancake, tiramisu hingga panna cotta",
    pageCode: "13",
  },
];

export const MENU_ITEMS: MenuItem[] = [
  // ===================== BEVERAGES (39 ITEMS) =====================
  // 01 - Lunnar Signature
  {
    id: "bev-sig-1",
    name: "Lunnar Coffee",
    price: 24,
    category: "Lunnar Signature",
    division: "beverages",
    signature: true,
    popular: true,
    note: "House signature espresso blend",
  },
  {
    id: "bev-sig-2",
    name: "Lunnar Coffee Cream",
    price: 25,
    category: "Lunnar Signature",
    division: "beverages",
    signature: true,
    note: "Velvety cream-topped house coffee",
  },
  {
    id: "bev-sig-3",
    name: "Hazelwood Elixir",
    price: 27,
    category: "Lunnar Signature",
    division: "beverages",
    signature: true,
    popular: true,
    note: "Nutty roasted hazelnut infusion",
  },
  {
    id: "bev-sig-4",
    name: "Beer Butter",
    price: 27,
    category: "Lunnar Signature",
    division: "beverages",
    signature: true,
    note: "Non-alcoholic buttery caramel fizz",
  },
  {
    id: "bev-sig-5",
    name: "Mont Blanc Orange",
    price: 30,
    category: "Lunnar Signature",
    division: "beverages",
    signature: true,
    popular: true,
    note: "Bright citrus zest over cold brew & cream",
  },

  // 02 - Coffee: Black Coffee
  {
    id: "bev-blk-1",
    name: "Americano",
    price: 20,
    category: "Coffee",
    subCategory: "Black Coffee",
    division: "beverages",
  },
  {
    id: "bev-blk-2",
    name: "Americano Honey",
    price: 23,
    category: "Coffee",
    subCategory: "Black Coffee",
    division: "beverages",
  },
  {
    id: "bev-blk-3",
    name: "Americano Lychee",
    price: 23,
    category: "Coffee",
    subCategory: "Black Coffee",
    division: "beverages",
  },
  {
    id: "bev-blk-4",
    name: "Americano Peach",
    price: 23,
    category: "Coffee",
    subCategory: "Black Coffee",
    division: "beverages",
  },
  {
    id: "bev-blk-5",
    name: "Americano Strawberry",
    price: 23,
    category: "Coffee",
    subCategory: "Black Coffee",
    division: "beverages",
  },

  // 03 - Coffee: Coffee Milk-Based
  {
    id: "bev-cmk-1",
    name: "Caramel Macchiato",
    price: 23,
    category: "Coffee",
    subCategory: "Coffee Milk-Based",
    division: "beverages",
  },
  {
    id: "bev-cmk-2",
    name: "Caffe Latte",
    price: 25,
    category: "Coffee",
    subCategory: "Coffee Milk-Based",
    division: "beverages",
  },
  {
    id: "bev-cmk-3",
    name: "Cappuccino",
    price: 25,
    category: "Coffee",
    subCategory: "Coffee Milk-Based",
    division: "beverages",
  },
  {
    id: "bev-cmk-4",
    name: "Butterscotch Latte",
    price: 25,
    category: "Coffee",
    subCategory: "Coffee Milk-Based",
    division: "beverages",
  },
  {
    id: "bev-cmk-5",
    name: "Caramel Latte",
    price: 25,
    category: "Coffee",
    subCategory: "Coffee Milk-Based",
    division: "beverages",
  },
  {
    id: "bev-cmk-6",
    name: "Vanilla Latte",
    price: 25,
    category: "Coffee",
    subCategory: "Coffee Milk-Based",
    division: "beverages",
  },
  {
    id: "bev-cmk-7",
    name: "Dirty Latte",
    price: 26,
    category: "Coffee",
    subCategory: "Coffee Milk-Based",
    division: "beverages",
  },
  {
    id: "bev-cmk-8",
    name: "Hazelnut Latte",
    price: 27,
    category: "Coffee",
    subCategory: "Coffee Milk-Based",
    division: "beverages",
  },
  {
    id: "bev-cmk-9",
    name: "Dirty Matcha",
    price: 28,
    category: "Coffee",
    subCategory: "Coffee Milk-Based",
    division: "beverages",
    popular: true,
  },
  {
    id: "bev-cmk-10",
    name: "Butterscotch Sea Salt",
    price: 30,
    category: "Coffee",
    subCategory: "Coffee Milk-Based",
    division: "beverages",
    popular: true,
  },

  // 04 - Coffee: Coffee Dessert & Manual Brew
  {
    id: "bev-cds-1",
    name: "Affogato Chocolate",
    price: 22,
    category: "Coffee",
    subCategory: "Coffee Dessert",
    division: "beverages",
  },
  {
    id: "bev-cds-2",
    name: "Affogato Vanilla",
    price: 22,
    category: "Coffee",
    subCategory: "Coffee Dessert",
    division: "beverages",
  },
  {
    id: "bev-mbr-1",
    name: "V60",
    price: 40,
    category: "Coffee",
    subCategory: "Manual Brew",
    division: "beverages",
    note: "Hand-poured single origin filter coffee",
  },

  // 05 - Mocktail
  {
    id: "bev-mck-1",
    name: "Kiwi Splash",
    price: 25,
    category: "Mocktail",
    division: "beverages",
  },
  {
    id: "bev-mck-2",
    name: "Lunnar Eclipse",
    price: 25,
    category: "Mocktail",
    division: "beverages",
    signature: true,
  },
  {
    id: "bev-mck-3",
    name: "Virgin Mojito",
    price: 25,
    category: "Mocktail",
    division: "beverages",
  },
  {
    id: "bev-mck-4",
    name: "Strawberry Cloud",
    price: 27,
    category: "Mocktail",
    division: "beverages",
  },

  // 06 - Milk-Based
  {
    id: "bev-mlk-1",
    name: "Chocolate Latte",
    price: 23,
    category: "Milk-Based",
    division: "beverages",
  },
  {
    id: "bev-mlk-2",
    name: "Matcha Latte",
    price: 23,
    category: "Milk-Based",
    division: "beverages",
  },
  {
    id: "bev-mlk-3",
    name: "Red Velvet Latte",
    price: 23,
    category: "Milk-Based",
    division: "beverages",
  },
  {
    id: "bev-mlk-4",
    name: "Taro Latte",
    price: 23,
    category: "Milk-Based",
    division: "beverages",
  },
  {
    id: "bev-mlk-5",
    name: "Oreo Milkshake",
    price: 24,
    category: "Milk-Based",
    division: "beverages",
  },
  {
    id: "bev-mlk-6",
    name: "Cocoa Taro Milk",
    price: 25,
    category: "Milk-Based",
    division: "beverages",
  },
  {
    id: "bev-mlk-7",
    name: "Matcha Strawberry Milk",
    price: 30,
    category: "Milk-Based",
    division: "beverages",
    popular: true,
  },

  // 07 - Tea & Lainnya
  {
    id: "bev-tea-1",
    name: "Lemon Tea",
    price: 17,
    category: "Tea & Lainnya",
    subCategory: "Tea",
    division: "beverages",
  },
  {
    id: "bev-tea-2",
    name: "Lychee Tea",
    price: 17,
    category: "Tea & Lainnya",
    subCategory: "Tea",
    division: "beverages",
  },
  {
    id: "bev-tea-3",
    name: "Peach Tea",
    price: 17,
    category: "Tea & Lainnya",
    subCategory: "Tea",
    division: "beverages",
  },
  {
    id: "bev-tea-4",
    name: "Strawberry Tea",
    price: 17,
    category: "Tea & Lainnya",
    subCategory: "Tea",
    division: "beverages",
  },
  {
    id: "bev-oth-1",
    name: "Mineral Water",
    price: 7.5,
    category: "Tea & Lainnya",
    subCategory: "Lainnya",
    division: "beverages",
  },

  // ===================== FOOD (42 ITEMS) =====================
  // 08 - Main Course
  {
    id: "fd-mc-1",
    name: "Nasi Goreng Original",
    price: 25,
    category: "Main Course",
    division: "food",
  },
  {
    id: "fd-mc-2",
    name: "Nasi Goreng Seafood",
    price: 25,
    category: "Main Course",
    division: "food",
  },
  {
    id: "fd-mc-3",
    name: "Nasi Ayam Geprek",
    price: 25,
    category: "Main Course",
    division: "food",
  },
  {
    id: "fd-mc-4",
    name: "Nasi Ayam Bakar Madu",
    price: 25,
    category: "Main Course",
    division: "food",
  },
  {
    id: "fd-mc-5",
    name: "Nasi Ayam Goreng Kremes",
    price: 25,
    category: "Main Course",
    division: "food",
  },
  {
    id: "fd-mc-6",
    name: "Nasi Ayam Sambal Matah",
    price: 27,
    category: "Main Course",
    division: "food",
  },
  {
    id: "fd-mc-7",
    name: "Nasi Goreng Lunnar",
    price: 27,
    category: "Main Course",
    division: "food",
    signature: true,
    popular: true,
  },
  {
    id: "fd-mc-8",
    name: "Nasi Saikoro Lada Hitam",
    price: 45,
    category: "Main Course",
    division: "food",
    popular: true,
  },
  {
    id: "fd-mc-9",
    name: "Sop Iga",
    price: 53,
    category: "Main Course",
    division: "food",
    signature: true,
  },

  // 09 - Rice Bowl
  {
    id: "fd-rb-1",
    name: "Ayam Asam Manis",
    price: 25,
    category: "Rice Bowl",
    division: "food",
  },
  {
    id: "fd-rb-2",
    name: "Ayam Salted Egg",
    price: 25,
    category: "Rice Bowl",
    division: "food",
    popular: true,
  },

  // 10 - Pasta & Noodle
  {
    id: "fd-pn-1",
    name: "Mie Goreng",
    price: 25,
    category: "Pasta & Noodle",
    division: "food",
  },
  {
    id: "fd-pn-2",
    name: "Mie Rebus",
    price: 25,
    category: "Pasta & Noodle",
    division: "food",
  },
  {
    id: "fd-pn-3",
    name: "Spaghetti Bolognese",
    price: 35,
    category: "Pasta & Noodle",
    division: "food",
  },
  {
    id: "fd-pn-4",
    name: "Spaghetti Carbonara",
    price: 35,
    category: "Pasta & Noodle",
    division: "food",
    popular: true,
  },
  {
    id: "fd-pn-5",
    name: "Mac n Cheese",
    price: 35,
    category: "Pasta & Noodle",
    division: "food",
  },

  // 11-12 - Snack Appetizer
  {
    id: "fd-sn-1",
    name: "Cireng Ayam",
    price: 20,
    category: "Snack Appetizer",
    division: "food",
  },
  {
    id: "fd-sn-2",
    name: "Churros Original",
    price: 20,
    category: "Snack Appetizer",
    division: "food",
    popular: true,
  },
  {
    id: "fd-sn-3",
    name: "Churros Cokelat",
    price: 20,
    category: "Snack Appetizer",
    division: "food",
  },
  {
    id: "fd-sn-4",
    name: "Churros Strawberry",
    price: 20,
    category: "Snack Appetizer",
    division: "food",
  },
  {
    id: "fd-sn-5",
    name: "Enoki Roll",
    price: 20,
    category: "Snack Appetizer",
    division: "food",
  },
  {
    id: "fd-sn-6",
    name: "Tahu Cabe Garam",
    price: 22,
    category: "Snack Appetizer",
    division: "food",
  },
  {
    id: "fd-sn-7",
    name: "French Fries",
    price: 23,
    category: "Snack Appetizer",
    division: "food",
  },
  {
    id: "fd-sn-8",
    name: "French Fries Spicy",
    price: 24,
    category: "Snack Appetizer",
    division: "food",
  },
  {
    id: "fd-sn-9",
    name: "Rujak Cireng",
    price: 25,
    category: "Snack Appetizer",
    division: "food",
  },
  {
    id: "fd-sn-10",
    name: "Chicken Drumstick",
    price: 25,
    category: "Snack Appetizer",
    division: "food",
  },
  {
    id: "fd-sn-11",
    name: "Chicken Karaage",
    price: 26,
    category: "Snack Appetizer",
    division: "food",
  },
  {
    id: "fd-sn-12",
    name: "Chicken Wings Buffalo",
    price: 26,
    category: "Snack Appetizer",
    division: "food",
  },
  {
    id: "fd-sn-13",
    name: "Chicken Wings Parmesan",
    price: 26,
    category: "Snack Appetizer",
    division: "food",
  },
  {
    id: "fd-sn-14",
    name: "Dimsum Mentai",
    price: 28,
    category: "Snack Appetizer",
    division: "food",
    popular: true,
  },
  {
    id: "fd-sn-15",
    name: "Dimsum Original",
    price: 28,
    category: "Snack Appetizer",
    division: "food",
  },
  {
    id: "fd-sn-16",
    name: "Chicken Cordon Bleu",
    price: 33,
    category: "Snack Appetizer",
    division: "food",
  },
  {
    id: "fd-sn-17",
    name: "Mix Platter",
    price: 53,
    category: "Snack Appetizer",
    division: "food",
    signature: true,
    note: "Best for sharing at the billiard & hangout table",
  },

  // 13 - Dessert
  {
    id: "fd-ds-1",
    name: "Waffle Caramel",
    price: 22,
    category: "Dessert",
    division: "food",
  },
  {
    id: "fd-ds-2",
    name: "Waffle Cokelat",
    price: 22,
    category: "Dessert",
    division: "food",
  },
  {
    id: "fd-ds-3",
    name: "Waffle Strawberry",
    price: 22,
    category: "Dessert",
    division: "food",
  },
  {
    id: "fd-ds-4",
    name: "Pancake Blueberry",
    price: 25,
    category: "Dessert",
    division: "food",
  },
  {
    id: "fd-ds-5",
    name: "Pancake Cokelat",
    price: 25,
    category: "Dessert",
    division: "food",
  },
  {
    id: "fd-ds-6",
    name: "Pancake Strawberry",
    price: 25,
    category: "Dessert",
    division: "food",
  },
  {
    id: "fd-ds-7",
    name: "Tiramisu",
    price: 32,
    category: "Dessert",
    division: "food",
    popular: true,
  },
  {
    id: "fd-ds-8",
    name: "Panna Cotta Caramel",
    price: 35,
    category: "Dessert",
    division: "food",
  },
  {
    id: "fd-ds-9",
    name: "Panna Cotta Strawberry",
    price: 35,
    category: "Dessert",
    division: "food",
  },
];

export function formatMenuPrice(price: number): string {
  return Number.isInteger(price) ? `${price}K` : `${price.toFixed(1)}K`;
}
