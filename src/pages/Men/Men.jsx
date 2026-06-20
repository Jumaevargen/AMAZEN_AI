import CategoryLandingLayout from "../../components/CategoryLandingLayout/CategoryLandingLayout";
import { menCategories } from "../../data/catalogData";
import { getBestSellers } from "../../data/products";
import { img } from "../../data/img";

const promoBanners = [
  {
    title: "New Arrivals",
    subtitle: "Shop the latest gear",
    to: "/new-in",
    image: img("men-promo-new", 700, 400),
  },
  {
    title: "Casual Essentials",
    subtitle: "Everyday style, sorted",
    to: "/men/t-shirts",
    image: img("men-promo-casual", 700, 400),
  },
];

export default function Men() {
  return (
    <CategoryLandingLayout
      heroTitle="Men"
      heroSubtitle="Timeless style. Modern edge."
      heroImage={img("hero-men", 1400, 500)}
      primaryCta={{ label: "Shop Men", to: "/new-in" }}
      categories={menCategories}
      bestSellers={getBestSellers("men", 4)}
      bestSellersTo="/men/t-shirts"
      promoBanners={promoBanners}
    />
  );
}
