import { Link } from "react-router-dom";
import Hero from "../Hero/Hero";
import CategoryCircle from "../CategoryCircle/CategoryCircle";
import SectionHeader from "../SectionHeader/SectionHeader";
import ProductCard from "../ProductCard/ProductCard";
import PromoBannerDuo from "../PromoBannerDuo/PromoBannerDuo";
import "./CategoryLandingLayout.scss";

export default function CategoryLandingLayout({
  heroTitle,
  heroSubtitle,
  heroImage,
  primaryCta,
  categories,
  bestSellers,
  bestSellersTo,
  promoBanners,
}) {
  return (
    <div className="category-landing">
      <section className="category-landing__section">
        <Hero
          title={heroTitle}
          subtitle={heroSubtitle}
          image={heroImage}
          size="md"
          primaryCta={primaryCta}
        />
      </section>

      <section className="category-landing__section">
        <CategoryCircle items={categories} />
      </section>

      <section className="category-landing__section">
        <SectionHeader title="Best Sellers" viewAllTo={bestSellersTo} />
        <div className="category-landing__grid">
          {bestSellers.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </section>

      <section className="category-landing__section">
        <PromoBannerDuo banners={promoBanners} />
      </section>
    </div>
  );
}
