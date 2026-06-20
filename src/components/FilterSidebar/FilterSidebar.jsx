import { sizeOptions, colorOptions } from "../../data/catalogData";
import "./FilterSidebar.scss";

const discountOptions = [
  "Up to 10% Off",
  "30% - 50% Off",
  "50% - 70% Off",
  "70% & More",
];

export default function FilterSidebar({
  categories,
  selectedCategories,
  onToggleCategory,
  selectedSizes,
  onToggleSize,
  selectedColors,
  onToggleColor,
  priceRange,
  onPriceChange,
  maxPrice = 500,
  showDiscount = false,
  selectedDiscount,
  onToggleDiscount,
  onApply,
}) {
  return (
    <aside className="filter-sidebar">
      <h2 className="filter-sidebar__title">Filter</h2>

      {showDiscount && (
        <div className="filter-sidebar__group">
          <h3>Discount</h3>
          <ul>
            {discountOptions.map((d) => (
              <li key={d}>
                <label>
                  <input
                    type="checkbox"
                    checked={selectedDiscount?.includes(d) ?? false}
                    onChange={() => onToggleDiscount?.(d)}
                  />
                  {d}
                </label>
              </li>
            ))}
          </ul>
        </div>
      )}

      {categories && categories.length > 0 && (
        <div className="filter-sidebar__group">
          <h3>Category</h3>
          <ul>
            {categories.map((cat) => (
              <li key={cat}>
                <label>
                  <input
                    type="checkbox"
                    checked={selectedCategories?.includes(cat) ?? false}
                    onChange={() => onToggleCategory?.(cat)}
                  />
                  {cat}
                </label>
              </li>
            ))}
          </ul>
        </div>
      )}

      <div className="filter-sidebar__group">
        <h3>Size</h3>
        <ul className="filter-sidebar__sizes">
          {sizeOptions.map((size) => (
            <li key={size}>
              <button
                type="button"
                className={selectedSizes?.includes(size) ? "is-active" : ""}
                onClick={() => onToggleSize?.(size)}
              >
                {size}
              </button>
            </li>
          ))}
        </ul>
      </div>

      <div className="filter-sidebar__group">
        <h3>Color</h3>
        <ul className="filter-sidebar__colors">
          {colorOptions.map((color) => (
            <li key={color.value}>
              <button
                type="button"
                className={
                  selectedColors?.includes(color.value) ? "is-active" : ""
                }
                style={{ backgroundColor: color.value }}
                aria-label={color.label}
                onClick={() => onToggleColor?.(color.value)}
              />
            </li>
          ))}
        </ul>
      </div>

      <div className="filter-sidebar__group">
        <h3>Price</h3>
        <input
          type="range"
          min="0"
          max={maxPrice}
          value={priceRange?.[1] ?? maxPrice}
          onChange={(e) => onPriceChange?.([0, Number(e.target.value)])}
        />
        <div className="filter-sidebar__price-labels">
          <span>$0</span>
          <span>${priceRange?.[1] ?? maxPrice}</span>
        </div>
      </div>

      <button type="button" className="filter-sidebar__apply" onClick={onApply}>
        Apply Filters
      </button>
    </aside>
  );
}
