import { useMemo, useState } from "react";
import Breadcrumb from "../Breadcrumb/Breadcrumb";
import FilterSidebar from "../FilterSidebar/FilterSidebar";
import ProductCard from "../ProductCard/ProductCard";
import Pagination from "../Pagination/Pagination";
import { ChevronDownIcon } from "../icons";
import "./ProductListingLayout.scss";

const PAGE_SIZE = 8;

const SORT_FNS = {
  Popular: () => 0,
  Newest: (a, b) => (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0),
  "Price: Low to High": (a, b) => a.price - b.price,
  "Price: High to Low": (a, b) => b.price - a.price,
};

export default function ProductListingLayout({
  breadcrumbItems,
  title,
  subtitle,
  bannerNode,
  products,
  categories = [],
  showDiscountFilter = false,
}) {
  const [selectedCategories, setSelectedCategories] = useState([]);
  const [selectedSizes, setSelectedSizes] = useState([]);
  const [selectedColors, setSelectedColors] = useState([]);
  const [selectedDiscount, setSelectedDiscount] = useState([]);
  const [priceRange, setPriceRange] = useState([0, 500]);
  const [sort, setSort] = useState("Popular");
  const [page, setPage] = useState(1);

  function toggle(list, setList, value) {
    setPage(1);
    setList((prev) =>
      prev.includes(value) ? prev.filter((v) => v !== value) : [...prev, value]
    );
  }

  const filtered = useMemo(() => {
    let list = [...products];

    if (selectedCategories.length) {
      list = list.filter((p) => selectedCategories.includes(p.category));
    }
    if (selectedSizes.length) {
      list = list.filter((p) =>
        p.sizes?.some((s) => selectedSizes.includes(s))
      );
    }
    if (selectedColors.length) {
      list = list.filter((p) =>
        p.colors?.some((c) => selectedColors.includes(c))
      );
    }
    if (selectedDiscount.length) {
      list = list.filter((p) => p.oldPrice && p.oldPrice > p.price);
    }
    list = list.filter((p) => p.price <= priceRange[1]);
    list.sort(SORT_FNS[sort]);

    return list;
  }, [
    products,
    selectedCategories,
    selectedSizes,
    selectedColors,
    selectedDiscount,
    priceRange,
    sort,
  ]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const pageItems = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  return (
    <div className="listing-page">
      {bannerNode && <div className="listing-page__banner">{bannerNode}</div>}

      <div className="listing-page__container">
        {breadcrumbItems && <Breadcrumb items={breadcrumbItems} />}

        <div className="listing-page__head">
          <div>
            {title && <h1 className="listing-page__title">{title}</h1>}
            {subtitle && <p className="listing-page__subtitle">{subtitle}</p>}
          </div>

          <div className="listing-page__sort">
            <label htmlFor="sort">Sort by:</label>
            <div className="listing-page__select">
              <select
                id="sort"
                value={sort}
                onChange={(e) => setSort(e.target.value)}
              >
                {Object.keys(SORT_FNS).map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </select>
              <ChevronDownIcon />
            </div>
          </div>
        </div>

        <p className="listing-page__count">{filtered.length} items</p>

        <div className="listing-page__body">
          <FilterSidebar
            categories={categories}
            selectedCategories={selectedCategories}
            onToggleCategory={(c) => toggle(selectedCategories, setSelectedCategories, c)}
            selectedSizes={selectedSizes}
            onToggleSize={(s) => toggle(selectedSizes, setSelectedSizes, s)}
            selectedColors={selectedColors}
            onToggleColor={(c) => toggle(selectedColors, setSelectedColors, c)}
            priceRange={priceRange}
            onPriceChange={setPriceRange}
            showDiscount={showDiscountFilter}
            selectedDiscount={selectedDiscount}
            onToggleDiscount={(d) => toggle(selectedDiscount, setSelectedDiscount, d)}
            onApply={() => setPage(1)}
          />

          <div className="listing-page__results">
            {pageItems.length > 0 ? (
              <div className="listing-page__grid">
                {pageItems.map((p) => (
                  <ProductCard key={p.id} product={p} />
                ))}
              </div>
            ) : (
              <p className="listing-page__empty">
                No products match those filters yet. Try clearing a few and
                searching again.
              </p>
            )}

            <Pagination page={page} totalPages={totalPages} onChange={setPage} />
          </div>
        </div>
      </div>
    </div>
  );
}
