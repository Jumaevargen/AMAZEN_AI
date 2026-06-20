import ProductListingLayout from "../../components/ProductListingLayout/ProductListingLayout";
import { getNewArrivals } from "../../data/products";

export default function NewIn() {
  const products = getNewArrivals(40);
  const categories = [...new Set(products.map((p) => p.category))];

  return (
    <ProductListingLayout
      breadcrumbItems={[{ label: "Home", to: "/" }, { label: "New In" }]}
      title="New In"
      subtitle="Discover the latest arrivals and new season styles."
      products={products}
      categories={categories}
    />
  );
}
