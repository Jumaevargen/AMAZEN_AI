import { img } from "./img";

export const navLinks = [
  { label: "New In", to: "/new-in" },
  { label: "Men", to: "/men" },
  { label: "Women", to: "/women" },
  { label: "Shoes", to: "/shoes" },
  { label: "Accessories", to: "/accessories" },
  { label: "Sale", to: "/sale", highlight: true },
];

export const shopByCategory = [
  { label: "Tops", to: "/women/tops", image: img("cat-tops", 200, 200) },
  { label: "Bottoms", to: "/women/bottoms", image: img("cat-bottoms", 200, 200) },
  { label: "Dresses", to: "/women/dresses", image: img("cat-dresses", 200, 200) },
  { label: "Shoes", to: "/shoes", image: img("cat-shoes", 200, 200) },
  { label: "Accessories", to: "/accessories", image: img("cat-accessories", 200, 200) },
  { label: "Men", to: "/men", image: img("cat-men", 200, 200) },
  { label: "Sale", to: "/sale", badge: "SALE" },
];

export const menCategories = [
  { label: "T-Shirts", to: "/men/t-shirts", image: img("men-tshirts", 200, 200) },
  { label: "Shirts", to: "/men/shirts", image: img("men-shirts", 200, 200) },
  { label: "Hoodies", to: "/men/hoodies", image: img("men-hoodies", 200, 200) },
  { label: "Jackets", to: "/men/jackets", image: img("men-jackets", 200, 200) },
  { label: "Pants", to: "/men/pants", image: img("men-pants", 200, 200) },
  { label: "Suits", to: "/men/suits", image: img("men-suits", 200, 200) },
  { label: "Sportswear", to: "/men/sportswear", image: img("men-sportswear", 200, 200) },
];

export const womenCategories = [
  { label: "Dresses", to: "/women/dresses", image: img("women-dresses", 200, 200) },
  { label: "Tops", to: "/women/tops", image: img("women-tops", 200, 200) },
  { label: "Blazers", to: "/women/blazers", image: img("women-blazers", 200, 200) },
  { label: "Skirts", to: "/women/skirts", image: img("women-skirts", 200, 200) },
  { label: "Jeans", to: "/women/jeans", image: img("women-jeans", 200, 200) },
  { label: "Activewear", to: "/women/activewear", image: img("women-activewear", 200, 200) },
  { label: "Handbags", to: "/women/handbags", image: img("women-handbags", 200, 200) },
];

export const shoesCategories = [
  { label: "Sneakers", to: "/shoes/sneakers", image: img("shoes-sneakers", 200, 200) },
  { label: "Running", to: "/shoes/running", image: img("shoes-running", 200, 200) },
  { label: "Casual", to: "/shoes/casual", image: img("shoes-casual", 200, 200) },
  { label: "Heels", to: "/shoes/heels", image: img("shoes-heels", 200, 200) },
  { label: "Boots", to: "/shoes/boots", image: img("shoes-boots", 200, 200) },
  { label: "Sandals", to: "/shoes/sandals", image: img("shoes-sandals", 200, 200) },
  { label: "Luxury", to: "/shoes/luxury", image: img("shoes-luxury", 200, 200) },
];

export const accessoriesCategories = [
  { label: "Watches", to: "/accessories/watches", image: img("acc-watches", 200, 200) },
  { label: "Sunglasses", to: "/accessories/sunglasses", image: img("acc-sunglasses", 200, 200) },
  { label: "Jewelry", to: "/accessories/jewelry", image: img("acc-jewelry", 200, 200) },
  { label: "Bags", to: "/accessories/bags", image: img("acc-bags", 200, 200) },
  { label: "Belts", to: "/accessories/belts", image: img("acc-belts", 200, 200) },
  { label: "Hats", to: "/accessories/hats", image: img("acc-hats", 200, 200) },
  { label: "Wallets", to: "/accessories/wallets", image: img("acc-wallets", 200, 200) },
];

export const sizeOptions = ["XS", "S", "M", "L", "XL"];

export const colorOptions = [
  { label: "Black", value: "#1a1a1a" },
  { label: "Blue", value: "#5b7a9d" },
  { label: "Red", value: "#a8423a" },
  { label: "Gold", value: "#c89a52" },
  { label: "White", value: "#ffffff" },
];

export const uspItems = [
  {
    title: "Free Shipping",
    subtitle: "On orders over $75",
    icon: "truck",
  },
  {
    title: "Easy Returns",
    subtitle: "30-day return policy",
    icon: "refresh",
  },
  {
    title: "Secure Payment",
    subtitle: "100% secure checkout",
    icon: "shield",
  },
  {
    title: "Stores Near You",
    subtitle: "Find a AMAZEN store",
    icon: "pin",
  },
];

export const footerLinks = {
  Shop: [
    { label: "New In", to: "/new-in" },
    { label: "Women", to: "/women" },
    { label: "Men", to: "/men" },
    { label: "Shoes", to: "/shoes" },
    { label: "Accessories", to: "/accessories" },
    { label: "Sale", to: "/sale" },
  ],
  "Customer Care": [
    { label: "Contact Us", to: "/contact" },
    { label: "Returns", to: "/faq" },
    { label: "Shipping Info", to: "/faq" },
    { label: "Size Guide", to: "/faq" },
    { label: "FAQ", to: "/faq" },
  ],
  "About Us": [
    { label: "Our Story", to: "/about" },
    { label: "Careers", to: "/about" },
    { label: "Sustainability", to: "/about" },
    { label: "Privacy Policy", to: "/about" },
    { label: "Terms & Conditions", to: "/about" },
  ],
};

export const faqItems = [
  {
    question: "How do I place an order?",
    answer:
      "Browse the catalogue, add the items you'd like to your cart, then follow the checkout steps to enter your shipping and payment details and confirm your order.",
  },
  {
    question: "What payment methods do you accept?",
    answer:
      "We accept Visa, Mastercard, American Express and PayPal. All payments are processed through an encrypted, secure checkout.",
  },
  {
    question: "How long does shipping take?",
    answer:
      "Standard shipping takes 3–5 business days. Express shipping, available at checkout, arrives in 1–2 business days.",
  },
  {
    question: "Can I return or exchange an item?",
    answer:
      "Yes, unworn items with tags attached can be returned or exchanged within 30 days of delivery. Visit the Returns page to start a request.",
  },
  {
    question: "How do I track my order?",
    answer:
      "Once your order ships, you'll receive an email with a tracking link. You can also view order status from your account.",
  },
  {
    question: "What is your return policy?",
    answer:
      "Items must be unworn, unwashed and have all original tags attached. Final sale items cannot be returned or exchanged.",
  },
  {
    question: "How do I contact customer support?",
    answer:
      "Reach our team anytime through the Contact page, by email at support@amazen.com, or by phone at +1 (800) 123-4567.",
  },
  {
    question: "Do you offer gift cards?",
    answer:
      "Yes, digital gift cards are available in denominations from $25 to $250 and are delivered by email within minutes.",
  },
  {
    question: "How do I use a discount code?",
    answer:
      "Enter your code in the promo field at checkout before completing payment. Discounts will be applied to eligible items automatically.",
  },
];
