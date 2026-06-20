import CategoryLandingLayout from "../../components/CategoryLandingLayout/CategoryLandingLayout";
import { shoesCategories } from "../../data/catalogData";
import { getProductsByCategory } from "../../data/products";
import { img } from "../../data/img";

const promoBanners = [
  {
    title: "Top Picks",
    subtitle: "Editor-approved styles",
    to: "/shoes/sneakers",
    image: img("shoes-promo-top", 700, 400),
  },
  {
    title: "Heels Collection",
    subtitle: "Elevate your look",
    to: "/shoes/heels",
    image: img("shoes-promo-heels", 700, 400),
  },
];

export default function Shoes() {
  const bestSellers = [
    ...getProductsByCategory("Sneakers"),
    ...getProductsByCategory("Running"),
    ...getProductsByCategory("Casual"),
    ...getProductsByCategory("Heels"),
  ].slice(0, 4);

  return (
    <CategoryLandingLayout
      heroTitle="Shoes"
      heroSubtitle="Step into style and comfort."
      heroImage={img("hero-shoes", 1400, 500)}
      primaryCta={{ label: "Shop Shoes", to: "/shoes/sneakers" }}
      categories={shoesCategories}
      bestSellers={bestSellers}
      bestSellersTo="/shoes/sneakers"
      promoBanners={promoBanners}
    />
  );
}
