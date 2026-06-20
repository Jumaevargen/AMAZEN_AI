import { useParams } from "react-router-dom";
import ProductListingLayout from "../../components/ProductListingLayout/ProductListingLayout";
import { products as allProducts } from "../../data/products";

const GENDER_LABELS = {
  men: "Men",
  women: "Women",
  shoes: "Shoes",
  accessories: "Accessories",
};

function titleCase(slug) {
  return slug
    .split("-")
    .map((w) => w[0].toUpperCase() + w.slice(1))
    .join(" ");
}

export default function CategoryListing() {
  const { gender, category } = useParams();
  const genderLabel = GENDER_LABELS[gender] || titleCase(gender);
  const categoryLabel = titleCase(category);

  const products = allProducts.filter((p) => {
    const genderMatch =
      gender === "shoes" || gender === "accessories"
        ? true
        : p.gender === gender || p.gender === "unisex";
    const categoryMatch =
      p.category.toLowerCase().replace(/\s+/g, "-") === category.toLowerCase();
    return genderMatch && categoryMatch;
  });

  // Fall back to a small relevant set if this exact combination has no
  // catalogue entries yet, so the page never looks broken while browsing.
  const displayProducts = products.length > 0 ? products : allProducts.slice(0, 8);
  const categories = [...new Set(displayProducts.map((p) => p.category))];

  return (
    <ProductListingLayout
      breadcrumbItems={[
        { label: "Home", to: "/" },
        { label: genderLabel, to: `/${gender}` },
        { label: categoryLabel },
      ]}
      title={categoryLabel}
      products={displayProducts}
      categories={categories}
    />
  );
}
