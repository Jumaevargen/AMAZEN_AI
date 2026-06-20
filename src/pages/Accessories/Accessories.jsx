import CategoryLandingLayout from "../../components/CategoryLandingLayout/CategoryLandingLayout";
import { accessoriesCategories } from "../../data/catalogData";
import { getProductsByCategory } from "../../data/products";
import { img } from "../../data/img";

const promoBanners = [
  {
    title: "Jewelry",
    subtitle: "Timeless pieces",
    to: "/accessories/jewelry",
    image: img("acc-promo-jewelry", 700, 400),
  },
  {
    title: "Bags",
    subtitle: "For every occasion",
    to: "/accessories/bags",
    image: img("acc-promo-bags", 700, 400),
  },
];

export default function Accessories() {
  const bestSellers = [
    ...getProductsByCategory("Watches"),
    ...getProductsByCategory("Sunglasses"),
    ...getProductsByCategory("Belts"),
    ...getProductsByCategory("Bags"),
  ].slice(0, 4);

  return (
    <CategoryLandingLayout
      heroTitle="Accessories"
      heroSubtitle="The perfect finishing touch."
      heroImage={img("hero-accessories", 1400, 500)}
      primaryCta={{ label: "Shop Accessories", to: "/accessories/watches" }}
      categories={accessoriesCategories}
      bestSellers={bestSellers}
      bestSellersTo="/accessories/watches"
      promoBanners={promoBanners}
    />
  );
}
