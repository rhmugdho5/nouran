import { useMemo, useState } from "react";
import { categories, priceRanges } from "../data/categories.js";
import ProductGrid from "../components/ProductGrid.jsx";
import { countLabel } from "../utils/format.js";
import { SORT_OPTIONS, filterProducts, shopPath } from "../utils/products.js";
import { navigate, pageLabel } from "../utils/router.js";
import { usePageMeta } from "../utils/seo.js";

// The category comes from the address (#/shop?category=...), so collection
// links can open the shop already filtered.
export default function ShopPage({ category }) {
  const title = pageLabel("/shop", "Shop");
  usePageMeta(category || title);

  const [search, setSearch] = useState("");
  const [priceIndex, setPriceIndex] = useState("");
  const [availability, setAvailability] = useState("");
  const [sort, setSort] = useState("newest");

  const ranges = Array.isArray(priceRanges) ? priceRanges : [];
  const categoryOptions = categories.includes(category) || !category ? categories : [...categories, category];

  const results = useMemo(
    () =>
      filterProducts({
        search,
        category,
        priceRange: priceIndex === "" ? null : ranges[Number(priceIndex)],
        availability,
        sort,
      }),
    [search, category, priceIndex, availability, sort, ranges],
  );

  const changeCategory = (value) => navigate(shopPath(value), { replace: true });
  const filtersActive = search || category || priceIndex !== "" || availability;

  function clearFilters() {
    setSearch("");
    setPriceIndex("");
    setAvailability("");
    setSort("newest");
    if (category) changeCategory("");
  }

  return (
    <section className="section">
      <div className="wrap">
        <h1>{category || title}</h1>

        <form className="filters" role="search" onSubmit={(event) => event.preventDefault()}>
          <div className="field field-search">
            <label htmlFor="filter-search">Search</label>
            <input
              id="filter-search"
              type="search"
              placeholder="Search artwork"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
            />
          </div>
          <div className="field">
            <label htmlFor="filter-category">Category</label>
            <select id="filter-category" value={category} onChange={(event) => changeCategory(event.target.value)}>
              <option value="">All categories</option>
              {categoryOptions.map((name) => (
                <option key={name} value={name}>
                  {name}
                </option>
              ))}
            </select>
          </div>
          {ranges.length > 0 && (
            <div className="field">
              <label htmlFor="filter-price">Price</label>
              <select id="filter-price" value={priceIndex} onChange={(event) => setPriceIndex(event.target.value)}>
                <option value="">Any price</option>
                {ranges.map((range, index) => (
                  <option key={range.label} value={index}>
                    {range.label}
                  </option>
                ))}
              </select>
            </div>
          )}
          <div className="field">
            <label htmlFor="filter-availability">Availability</label>
            <select id="filter-availability" value={availability} onChange={(event) => setAvailability(event.target.value)}>
              <option value="">All</option>
              <option value="in-stock">In stock</option>
              <option value="sold-out">Sold out</option>
            </select>
          </div>
          <div className="field">
            <label htmlFor="filter-sort">Sort by</label>
            <select id="filter-sort" value={sort} onChange={(event) => setSort(event.target.value)}>
              {SORT_OPTIONS.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </div>
          {filtersActive && (
            <button type="button" className="btn btn-ghost btn-sm filters-clear" onClick={clearFilters}>
              Clear filters
            </button>
          )}
        </form>

        <p className="result-count" aria-live="polite">
          {countLabel(results.length)}
        </p>

        {results.length > 0 ? (
          <ProductGrid products={results} />
        ) : (
          <div className="empty-state">
            <h2>No artwork matches</h2>
            <p>Try a different search or clear the filters.</p>
            <button type="button" className="btn" onClick={clearFilters}>
              Clear filters
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
