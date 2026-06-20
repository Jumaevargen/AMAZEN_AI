import CategoryLandingLayout from "../../components/CategoryLandingLayout/CategoryLandingLayout";
import { womenCategories } from "../../data/catalogData";
import { getBestSellers } from "../../data/products";
import { img } from "../../data/img";

const promoBanners = [
  {
    title: "Dresses",
    subtitle: "Shop the collection",
    to: "/women/dresses",
    image: img("women-promo-dresses", 700, 400),
  },
  {
    title: "New Season",
    subtitle: "Fresh styles are here",
    to: "/new-in",
    image: img("women-promo-newseason", 700, 400),
  },
];

export default function Women() {
  return (
    <CategoryLandingLayout
      heroTitle="Women"
      heroSubtitle="Elevated style for every moment."
      heroImage={img("hero-women", 1400, 500)}
      primaryCta={{ label: "Shop Women", to: "/new-in" }}
      categories={womenCategories}
      bestSellers={getBestSellers("women", 4)}
      bestSellersTo="/women/tops"
      promoBanners={promoBanners}
    />
  );
}
