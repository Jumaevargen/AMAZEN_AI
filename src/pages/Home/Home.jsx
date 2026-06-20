import Hero from "../../components/Hero/Hero";
import USPStrip from "../../components/USPStrip/USPStrip";
import CategoryCircle from "../../components/CategoryCircle/CategoryCircle";
import SectionHeader from "../../components/SectionHeader/SectionHeader";
import ProductCard from "../../components/ProductCard/ProductCard";
import PromoBannerDuo from "../../components/PromoBannerDuo/PromoBannerDuo";
import Newsletter from "../../components/Newsletter/Newsletter";
import { shopByCategory } from "../../data/catalogData";
import { getNewArrivals } from "../../data/products";
import { img } from "../../data/img";
import "./Home.scss";

const promoBanners = [
  {
    title: "Summer Collection",
    subtitle: "Up to 40% off",
    to: "/sale",
    image: img("promo-summer", 700, 400),
  },
  {
    title: "New Season, New You",
    subtitle: "Discover the latest trends",
    to: "/new-in",
    image: img("promo-newseason", 700, 400),
  },
];

export default function Home() {
  const newArrivals = getNewArrivals(5);

  return (
    <div className="home">
      <section className="home__section">
        <Hero
          title="Wear Your Confidence"
          subtitle="Trendy pieces, timeless style. AMAZEN has everything you need to look and feel your best."
          image={img("hero-home", 1400, 700)}
          primaryCta={{ label: "Shop New In", to: "/new-in" }}
          secondaryCta={{ label: "Explore Collections", to: "/women" }}
        />
      </section>

      <section className="home__section">
        <USPStrip />
      </section>

      <section className="home__section">
        <SectionHeader title="Shop by Category" viewAllTo="/new-in" />
        <CategoryCircle items={shopByCategory} />
      </section>

      <section className="home__section">
        <SectionHeader title="New Arrivals" viewAllTo="/new-in" />
        <div className="home__grid">
          {newArrivals.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </section>

      <section className="home__section">
        <PromoBannerDuo banners={promoBanners} />
      </section>

      <section className="home__section home__section--newsletter">
        <Newsletter />
      </section>
    </div>
  );
}
