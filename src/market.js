export function isSellerVerified(listing) {
  return listing.seller?.verified === true;
}

export function findListings(listings, filters, sort) {
  const words = filters.query.toLowerCase().trim().split(/\s+/).filter(Boolean);
  const matches = listings.filter((listing) => {
    const searchable = [
      listing.title,
      listing.city,
      listing.area,
      listing.category,
      listing.condition,
      listing.description
    ].join(' ').toLowerCase();

    const matchesQuery = words.every((word) => searchable.includes(word));

    const matchesCategory = !filters.category || (() => {
      const cat = filters.category.toLowerCase();
      const listCat = (listing.category || '').toLowerCase();
      const listSub = (listing.subCategory || '').toLowerCase();
      if (cat === listCat || cat === listSub) return true;
      if (cat === "men's bags" || cat === 'bags') {
        return (
          listCat === 'fashion' &&
          (searchable.includes('bag') || searchable.includes('backpack') || searchable.includes('duffle'))
        );
      }
      if (cat === 'apparel & accessories' || cat === 'fashion') {
        return listCat === 'fashion';
      }
      if (cat === 'mobile phones & tablets' || cat === 'phones & tablets') {
        return listCat === 'phones';
      }
      if (cat === 'home, furniture & appliances') {
        return listCat === 'home & furniture';
      }
      return false;
    })();

    const matchesCity = !filters.cities.length || filters.cities.includes(listing.city);
    const matchesExcludedCity = !(filters.excludedCities || []).includes(listing.city);
    const matchesPrice = filters.maximum === '' || listing.price <= Number(filters.maximum);
    const matchesMinimum = !filters.minimum || listing.price >= Number(filters.minimum);
    const discounted = Boolean(listing.discount) || Boolean(listing.oldPrice && listing.oldPrice > listing.price);
    const matchesDiscount =
      !filters.discount ||
      filters.discount === 'any' ||
      (filters.discount === 'with' ? discounted : !discounted);
    const matchesSeller = !filters.verifiedOnly || isSellerVerified(listing);

    return matchesQuery && matchesCategory && matchesCity && matchesExcludedCity &&
      matchesPrice && matchesMinimum && matchesDiscount && matchesSeller;
  });

  if (sort === 'low') matches.sort((a, b) => a.price - b.price);
  if (sort === 'high') matches.sort((a, b) => b.price - a.price);
  if (sort === 'recent') {
    matches.sort((a, b) => {
      const aDate = Date.parse(a.postedAt || a.createdAt || '');
      const bDate = Date.parse(b.postedAt || b.createdAt || '');
      const aHasDate = Number.isFinite(aDate);
      const bHasDate = Number.isFinite(bDate);

      if (aHasDate && bHasDate) return bDate - aDate;
      if (aHasDate !== bHasDate) return bHasDate ? 1 : -1;
      return 0;
    });
  }
  return matches;
}
