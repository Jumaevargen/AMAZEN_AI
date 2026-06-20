import ProductListingLayout from "../../components/ProductListingLayout/ProductListingLayout";
import { getSaleProducts } from "../../data/products";
import "./Sale.scss";

export default function Sale() {
  const products = getSaleProducts(40);
  const categories = [...new Set(products.map((p) => p.category))];

  const banner = (
    <div className="sale-banner">
      <div className="sale-banner__container">
        <h1>Sale</h1>
        <p>Up to 50% off on selected styles</p>
      </div>
    </div>
  );

  return (
    <ProductListingLayout
      bannerNode={banner}
      title=""
      products={products}
      categories={categories}
      showDiscountFilter
    />
  );
}
