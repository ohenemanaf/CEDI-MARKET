import { useEffect, useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import listings from './listings.json';
import { findListings, isSellerVerified } from './market.js';
import {
  JijiSvgLogo,
  CarIcon,
  PropertyIcon,
  PhoneIcon,
  ElectronicsIcon,
  FurnitureIcon,
  FashionIcon,
  BeautyIcon,
  ServicesIcon,
  ConstructionIcon,
  CommercialIcon,
  LeisureIcon,
  BabiesIcon,
  AgricultureIcon,
  AllCategoriesIcon,
  CompassIcon,
  ShirtIcon,
  HandbagIcon,
  BackpackIcon,
  LaptopIcon,
  SmartphoneIcon,
  HeadphonesIcon,
  FlagCircle,
  FacebookLogo,
  InstagramLogo,
  YoutubeLogo,
  TwitterXLogo
} from './icons.jsx';
import './styles.css';
import './recording.css';

const improved = !location.pathname.startsWith(`${import.meta.env.BASE_URL}baseline`);
const cities = ['Accra', 'Kumasi', 'Tamale', 'Tema'];

const sidebarCategoriesWithSubs = [
  {
    name: 'Vehicles',
    icon: <CarIcon size={20} color="#2563eb" />,
    count: '147,220 ads',
    subs: [
      { name: 'Cars', count: '94,320 ads' },
      { name: 'Vehicle Parts & Accessories', count: '38,450 ads' },
      { name: 'Motorcycles & Scooters', count: '8,210 ads' },
      { name: 'Trucks & Trailers', count: '4,120 ads' },
      { name: 'Buses & Microbuses', count: '2,120 ads' }
    ]
  },
  {
    name: 'Property',
    icon: <PropertyIcon size={20} color="#059669" />,
    count: '28,674 ads',
    subs: [
      { name: 'Houses & Apartments for Rent', count: '14,210 ads' },
      { name: 'Houses & Apartments for Sale', count: '8,340 ads' },
      { name: 'Land & Plots for Sale', count: '4,110 ads' },
      { name: 'Commercial Property', count: '2,014 ads' }
    ]
  },
  {
    name: 'Phones & Tablets',
    icon: <PhoneIcon size={20} color="#0284c7" />,
    count: '53,618 ads',
    subs: [
      { name: 'Mobile Phones', count: '38,210 ads' },
      { name: 'Tablets', count: '6,420 ads' },
      { name: 'Accessories', count: '7,430 ads' },
      { name: 'Smart Watches', count: '1,558 ads' }
    ]
  },
  {
    name: 'Electronics',
    icon: <ElectronicsIcon size={20} color="#7c3aed" />,
    count: '217,460 ads',
    subs: [
      { name: 'Laptops & Computers', count: '84,120 ads' },
      { name: 'TV & Video Equipment', count: '48,320 ads' },
      { name: 'Audio & Music Equipment', count: '36,110 ads' },
      { name: 'Cameras & Optics', count: '18,420 ads' },
      { name: 'Video Games & Consoles', count: '30,490 ads' }
    ]
  },
  {
    name: 'Home, Furniture & Appliances',
    icon: <FurnitureIcon size={20} color="#d97706" />,
    count: '330,963 ads',
    subs: [
      { name: 'Furniture', count: '33,623 ads' },
      { name: 'Lighting', count: '7,263 ads' },
      { name: 'Storage & Organization', count: '2,109 ads' },
      { name: 'Home Accessories', count: '14,240 ads' },
      { name: 'Home Appliances', count: '132,385 ads' },
      { name: 'Kitchen Appliances', count: '128,084 ads' },
      { name: 'Kitchenware & Cookware', count: '8,536 ads' },
      { name: 'Household Chemicals', count: '1,796 ads' },
      { name: 'Garden Supplies', count: '2,927 ads' }
    ]
  },
  {
    name: 'Fashion',
    icon: <FashionIcon size={20} color="#e11d48" />,
    count: '54,455 ads',
    subs: [
      { name: "Men's Fashion", count: '283 ads' },
      { name: "Women's Fashion", count: '94 ads' },
      { name: "Baby&Kids' Fashion", count: '76 ads' },
      { name: "Men's Shoes", count: '224 ads' },
      { name: "Women's Shoes", count: '49 ads' },
      { name: 'Bags', count: '184 ads' }
    ]
  },
  {
    name: 'Beauty & Personal Care',
    icon: <BeautyIcon size={20} color="#db2777" />,
    count: '40,928 ads',
    subs: [
      { name: 'Fragrances & Perfumes', count: '14,210 ads' },
      { name: 'Hair Care & Extensions', count: '12,410 ads' },
      { name: 'Skin Care', count: '9,430 ads' },
      { name: 'Makeup', count: '4,878 ads' }
    ]
  },
  {
    name: 'Services',
    icon: <ServicesIcon size={20} color="#4b5563" />,
    count: '27,078 ads',
    subs: [
      { name: 'Building & Trade Services', count: '9,210 ads' },
      { name: 'Chauffeur & Airport Transfer', count: '6,430 ads' },
      { name: 'Cleaning Services', count: '4,120 ads' },
      { name: 'Classes & Courses', count: '3,810 ads' }
    ]
  },
  {
    name: 'Repair & Construction',
    icon: <ConstructionIcon size={20} color="#ea580c" />,
    count: '93,985 ads',
    subs: [
      { name: 'Building Materials', count: '42,110 ads' },
      { name: 'Plumbing & Water Supply', count: '21,340 ads' },
      { name: 'Electrical Equipment', count: '18,420 ads' },
      { name: 'Hand Tools', count: '12,115 ads' }
    ]
  },
  {
    name: 'Commercial Equipment & Tools',
    icon: <CommercialIcon size={20} color="#ca8a04" />,
    count: '34,757 ads',
    subs: [
      { name: 'Industrial Equipment', count: '14,210 ads' },
      { name: 'Restaurant & Catering', count: '8,430 ads' },
      { name: 'Medical Equipment', count: '5,210 ads' },
      { name: 'Generators', count: '6,907 ads' }
    ]
  },
  {
    name: 'Leisure & Activities',
    icon: <LeisureIcon size={20} color="#16a34a" />,
    count: '22,761 ads',
    subs: [
      { name: 'Sports & Fitness Equipment', count: '10,210 ads' },
      { name: 'Musical Instruments', count: '6,430 ads' },
      { name: 'Books & Magazines', count: '4,120 ads' },
      { name: 'Camping & Hiking', count: '2,001 ads' }
    ]
  },
  {
    name: 'Babies & Kids',
    icon: <BabiesIcon size={20} color="#f43f5e" />,
    count: '13,714 ads',
    subs: [
      { name: 'Baby Toys & Gear', count: '5,420 ads' },
      { name: 'Care & Feeding', count: '87 ads' },
      { name: "Baby&Kids' Fashion", count: '76 ads' },
      { name: "Children's Furniture", count: '3,120 ads' }
    ]
  },
  {
    name: 'Food, Agriculture & Farming',
    icon: <AgricultureIcon size={20} color="#65a30d" />,
    count: '16,649 ads',
    subs: [
      { name: 'Food & Beverages', count: '9,610 ads' },
      { name: 'Farm Animals', count: '1,231 ads' },
      { name: 'Seeds & Fertilizers', count: '1,039 ads' },
      { name: 'Farm Machinery & Equipment', count: '4,430 ads' },
      { name: 'Farm Animal Feed & Supplements', count: '339 ads' }
    ]
  }
];

const homeQuickPills = [
  { label: 'Niche Intelligence', view: 'intelligence', icon: '🔍', color: '#6b21a8', bg: '#ede7f6', border: '#d8b4fe' },
  { label: 'Apply for job', view: 'jobs', icon: '💼', color: '#15803d', bg: '#f0fdf4', border: '#bbf7d0' },
  { label: 'How to sell', view: 'sell-guide', icon: '💰', color: '#2e7d32', bg: '#e8f5e9', border: '#a7f3d0' },
  { label: 'How to buy', view: 'buy-guide', icon: '🛒', color: '#3730a3', bg: '#e0e7ff', border: '#c7d2fe' }
];

const number = new Intl.NumberFormat('en-GH');
const price = ({ price, period }) => 'GH₵ ' + number.format(price) + (period ? ' / ' + period : '');

const imagePath = (image) => {
  if (typeof image === 'string') {
    if (image.startsWith('data:') || image.startsWith('blob:') || image.startsWith('http')) {
      return image;
    }
    const path = image.replace(/^\/+/, '');
    return `${import.meta.env.BASE_URL}${path.startsWith('images/') ? path : `images/${path}`}`;
  }
  return `${import.meta.env.BASE_URL}images/${image}.webp`;
};

const photo = (listing) => imagePath(listing.image);

function renderDescriptionInline(text) {
  return text.split(/(\*\*[^*]+\*\*|\*[^*]+\*)/g).map((part, index) => {
    if (part.startsWith('**') && part.endsWith('**')) {
      return <strong key={index}>{part.slice(2, -2)}</strong>;
    }
    if (part.startsWith('*') && part.endsWith('*')) {
      return <em key={index}>{part.slice(1, -1)}</em>;
    }
    return part;
  });
}

function RichDescription({ text }) {
  const blocks = [];
  let listItems = [];
  let listIndex = 0;

  function flushList() {
    if (!listItems.length) return;
    blocks.push(<ul key={`list-${listIndex++}`}>{listItems}</ul>);
    listItems = [];
  }

  text.split(/\r?\n/).forEach((line, index) => {
    const bullet = line.match(/^\s*[-*]\s+(.*)$/);
    if (bullet) {
      listItems.push(<li key={index}>{renderDescriptionInline(bullet[1])}</li>);
      return;
    }

    flushList();
    if (line.trim()) {
      blocks.push(<p key={`paragraph-${index}`}>{renderDescriptionInline(line)}</p>);
    }
  });
  flushList();

  return <div className="rich-description-content">{blocks}</div>;
}

function RichDescriptionEditor({ value, onChange }) {
  const textareaRef = useRef(null);

  function replaceSelection(replacement, selectionStart, selectionEnd) {
    const textarea = textareaRef.current;
    if (!textarea) return;

    const before = value.slice(0, selectionStart);
    const after = value.slice(selectionEnd);
    onChange(`${before}${replacement}${after}`);
    requestAnimationFrame(() => {
      textarea.focus();
      const cursor = selectionStart + replacement.length;
      textarea.setSelectionRange(cursor, cursor);
    });
  }

  function wrapSelection(marker, placeholder) {
    const textarea = textareaRef.current;
    if (!textarea) return;

    const { selectionStart, selectionEnd } = textarea;
    const selected = value.slice(selectionStart, selectionEnd) || placeholder;
    const replacement = `${marker}${selected}${marker}`;
    const before = value.slice(0, selectionStart);
    const after = value.slice(selectionEnd);
    onChange(`${before}${replacement}${after}`);
    requestAnimationFrame(() => {
      textarea.focus();
      const start = selectionStart + marker.length;
      textarea.setSelectionRange(start, start + selected.length);
    });
  }

  function makeBullets() {
    const textarea = textareaRef.current;
    if (!textarea) return;

    const { selectionStart, selectionEnd } = textarea;
    const selected = value.slice(selectionStart, selectionEnd);
    const replacement = selected
      ? selected.split(/\r?\n/).map((line) => `- ${line}`).join('\n')
      : '- ';
    replaceSelection(replacement, selectionStart, selectionEnd);
  }

  return (
    <div className="rich-description-editor">
      <div className="rich-description-toolbar" role="group" aria-label="Description formatting">
        <button type="button" aria-label="Bold" title="Bold" onClick={() => wrapSelection('**', 'bold text')}>
          <strong>B</strong>
        </button>
        <button type="button" aria-label="Italic" title="Italic" onClick={() => wrapSelection('*', 'italic text')}>
          <em>I</em>
        </button>
        <button type="button" aria-label="Bulleted list" title="Bulleted list" onClick={makeBullets}>
          • List
        </button>
      </div>
      <textarea
        id="post-ad-description"
        ref={textareaRef}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        maxLength={1200}
        rows={5}
        placeholder="Describe the item, its condition, and how buyers can collect it."
        required
      />
      <small>Formatting: **bold**, *italic*, and lines beginning with - for a bulleted list.</small>
    </div>
  );
}

function StarRating({ count = 5, size = 12 }) {
  return (
    <span className="rating-stars-svg" aria-label={`${count} stars`}>
      {Array.from({ length: count }).map((_, i) => (
        <svg key={i} width={size} height={size} viewBox="0 0 24 24" fill="#f59e0b" stroke="#f59e0b" strokeWidth="1">
          <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
        </svg>
      ))}
    </span>
  );
}

function GreenHeader({
  query,
  setQuery,
  onSearch,
  onOpenProfile,
  onOpenMessages,
  onOpenNotifications,
  onOpenSignIn,
  onOpenPostAd,
  currentView,
  isCatalogDefault
}) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header
      className={`jiji-green-topbar ${isCatalogDefault ? 'catalog-default-header' : ''}`}
      data-view={currentView}
    >
      <div className="wrap green-topbar-inner">
        <div className="topbar-left">
          <button
            type="button"
            className="hamburger-btn"
            aria-label="Menu"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen(!menuOpen)}
          >
            <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2.5">
              <line x1="3" y1="6" x2="21" y2="6" />
              <line x1="3" y1="12" x2="21" y2="12" />
              <line x1="3" y1="18" x2="21" y2="18" />
            </svg>
          </button>
          <a className="green-jiji-logo" href={import.meta.env.BASE_URL} aria-label="Jiji Ghana Home">
            <JijiSvgLogo width={74} height={32} />
          </a>
          <form
            className="green-search-form"
            onSubmit={(e) => {
              e.preventDefault();
              onSearch();
            }}
          >
            <input
              type="search"
              placeholder="Type your search here"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
            <button type="submit" className="green-search-btn" aria-label="Search">
              <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="#6b7280" strokeWidth="2.5">
                <circle cx="11" cy="11" r="8" />
                <line x1="21" y1="21" x2="16.65" y2="16.65" />
              </svg>
            </button>
          </form>
        </div>

        <div className="topbar-center">
          <span className="jiji-tagline-text">SELL FASTER, BUY SMARTER</span>
        </div>

        <div className="topbar-right">
          <nav className="study-nav-green" aria-label="Study versions">
            <a href={`${import.meta.env.BASE_URL}baseline/`} aria-current={!improved ? 'page' : undefined}>
              Baseline
            </a>
            <a href={`${import.meta.env.BASE_URL}improved/`} aria-current={improved ? 'page' : undefined}>
              Improved
            </a>
          </nav>

          <div className="header-account-links">
            <button type="button" onClick={onOpenSignIn}>Sign in</button>
            <span>|</span>
            <button type="button" onClick={onOpenSignIn}>Registration</button>
          </div>

          <button type="button" className="icon-circle-btn" title="Saved ads">
            <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z" />
            </svg>
          </button>

          <button type="button" className="icon-circle-btn" title="Messages" onClick={onOpenMessages}>
            <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
            </svg>
          </button>

          <button type="button" className="icon-circle-btn" title="Notifications" onClick={onOpenNotifications}>
            <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
              <path d="M13.73 21a2 2 0 0 1-3.46 0" />
            </svg>
          </button>

          <button type="button" className="icon-circle-btn" title="My adverts" onClick={onOpenProfile}>
            <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2">
              <rect x="3" y="3" width="18" height="18" rx="2" />
              <line x1="9" y1="9" x2="15" y2="9" />
              <line x1="9" y1="13" x2="15" y2="13" />
              <line x1="9" y1="17" x2="13" y2="17" />
            </svg>
          </button>

          <button type="button" className="user-avatar-btn" title="Ohene Manaf" onClick={onOpenProfile}>
            <img src={imagePath('25.jpg')} alt="Ohene Manaf" />
          </button>

          <button type="button" className="sell-button-orange" onClick={onOpenPostAd}>
            SELL
          </button>
          {menuOpen && (
            <div className="header-actions-menu">
              <button type="button" onClick={() => { setMenuOpen(false); onOpenProfile(); }}>My adverts</button>
              <button type="button" onClick={() => { setMenuOpen(false); onOpenMessages(); }}>My messages</button>
              <button type="button" onClick={() => { setMenuOpen(false); onOpenNotifications(); }}>Notifications</button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}

function SidebarWithFlyout({ activeCategory, onSelectCategory, draft, setDraft, apply, reset, categoryRef }) {
  const [hoveredCat, setHoveredCat] = useState(null);

  function toggleCity(city, checked) {
    setDraft((current) => ({
      ...current,
      cities: checked
        ? [...new Set([...current.cities, city])]
        : current.cities.filter((selectedCity) => selectedCity !== city),
      excludedCities: checked
        ? current.excludedCities.filter((excludedCity) => excludedCity !== city)
        : current.excludedCities
    }));
  }

  return (
    <aside className="jiji-sidebar-wrap" onMouseLeave={() => setHoveredCat(null)}>
      <div className="sidebar-card categories-card-relative">
        <ul className="sidebar-cat-list">
          {sidebarCategoriesWithSubs.map((cat) => {
            const isSelected = activeCategory.toLowerCase() === cat.name.toLowerCase();
            return (
              <li
                key={cat.name}
                className="cat-list-item"
                onMouseEnter={() => setHoveredCat(cat)}
              >
                <button
                  type="button"
                  className={`cat-btn ${isSelected ? 'active' : ''}`}
                  onClick={() => onSelectCategory(cat.name)}
                >
                  <span className="cat-icon-wrap">{cat.icon}</span>
                  <div className="cat-text-wrap">
                    <span className="cat-main-title">{cat.name}</span>
                    <span className="cat-ad-count">{cat.count}</span>
                  </div>
                  <span className="cat-chevron">›</span>
                </button>
              </li>
            );
          })}
        </ul>

        {/* Flyout Subcategory Menu (Matching Recording Frames 2 & 3!) */}
        {hoveredCat && hoveredCat.subs && (
          <div className="subcat-flyout-panel" onMouseEnter={() => setHoveredCat(hoveredCat)}>
            <div className="flyout-header">
              <h4>{hoveredCat.name}</h4>
              <span className="flyout-total">{hoveredCat.count}</span>
            </div>
            <ul className="flyout-list">
              {hoveredCat.subs.map((sub) => (
                <li key={sub.name}>
                  <button
                    type="button"
                    className="flyout-sub-btn"
                    onClick={() => {
                      onSelectCategory(sub.name);
                      setHoveredCat(null);
                    }}
                  >
                    <span className="sub-title">{sub.name}</span>
                    <span className="sub-count">{sub.count}</span>
                  </button>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>

      {/* Filter Card for HCI usability test */}
      <div className="sidebar-card filter-box-card">
        <div className="filter-head-row">
          <h3>Filter Results</h3>
          <button type="button" className="text-reset-btn" onClick={reset}>
            Reset
          </button>
        </div>

        <form
          id="filters"
          onSubmit={(e) => {
            e.preventDefault();
            apply();
          }}
        >
          <label htmlFor="category">Category</label>
          <select
            id="category"
            ref={categoryRef}
            value={draft.category}
            onChange={(e) => setDraft({ ...draft, category: e.target.value })}
          >
            <option value="">All Categories</option>
            <option value="Fashion">Fashion &amp; Shoes</option>
            <option value="Vehicles">Vehicles</option>
            <option value="Laptops">Laptops</option>
            <option value="Phones">Phones &amp; Tablets</option>
            <option value="Electronics">Electronics</option>
            <option value="Home & furniture">Home &amp; Furniture</option>
            <option value="Babies & Kids">Babies &amp; Kids</option>
          </select>

          <fieldset>
            <legend>Location</legend>
            <div id="locations">
              {cities.map((city) => (
                <label key={city} className="loc-checkbox-label">
                  <input
                    type="checkbox"
                    checked={draft.cities.includes(city)}
                    onChange={(e) => toggleCity(city, e.target.checked)}
                  />
                  <span>{city}</span>
                </label>
              ))}
            </div>
          </fieldset>

          <fieldset>
            <legend>Seller</legend>
            <label className="loc-checkbox-label">
              <input
                type="checkbox"
                checked={Boolean(draft.verifiedOnly)}
                onChange={(e) => setDraft({ ...draft, verifiedOnly: e.target.checked })}
              />
              <span>Demo-verified sellers only</span>
            </label>
            <small className="verification-demo-note">Sample status only; this is not a real identity check.</small>
          </fieldset>

          <label htmlFor="maximum">Max Price (GH₵)</label>
          <input
            id="maximum"
            type="number"
            min="0"
            step="any"
            placeholder="e.g. 3000"
            value={draft.maximum}
            onChange={(e) => setDraft({ ...draft, maximum: e.target.value })}
          />

          <button id="apply" type="submit" className="green-apply-btn">
            Apply Filters
          </button>
        </form>
      </div>
    </aside>
  );
}

function ProductCard({ listing, onOpen }) {
  const [bookmarked, setBookmarked] = useState(false);
  const sellerVerified = isSellerVerified(listing);

  return (
    <article className="jiji-recording-card">
      <div className="card-image-box" onClick={onOpen} role="button" tabIndex={0}>
        <img src={photo(listing)} alt={listing.title} loading="lazy" />

        {/* Vertical ribbon on left edge (Enterprise, Diamond, VIP) */}
        {listing.ribbon && (
          <span className={`vertical-ribbon ${listing.ribbon.toLowerCase()}`}>
            {listing.ribbon.toUpperCase()}
          </span>
        )}

        {/* Top Badges */}
        <div className="card-top-badges">
          {listing.tag && <span className="pill-badge-tag">{listing.tag}</span>}
          {sellerVerified && (
            <span className="pill-verified-tag">
              <svg viewBox="0 0 24 24" width="12" height="12" fill="currentColor">
                <path d="M12 1L3 5v6c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V5l-9-4zm-2 16l-4-4 1.41-1.41L10 14.17l6.59-6.59L18 9l-8 8z" />
              </svg>
              <span>Demo verified</span>
            </span>
          )}
        </div>

        <button
          type="button"
          className={`card-bookmark-btn ${bookmarked ? 'saved' : ''}`}
          aria-label="Save"
          onClick={(e) => {
            e.stopPropagation();
            setBookmarked(!bookmarked);
          }}
        >
          <svg viewBox="0 0 24 24" width="16" height="16" fill={bookmarked ? '#008751' : 'none'} stroke={bookmarked ? '#008751' : '#6b7280'} strokeWidth="2">
            <path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z" />
          </svg>
        </button>
      </div>

      <div className="card-meta-content" onClick={onOpen} role="button" tabIndex={0}>
        <div className="price-discount-line">
          <span className="card-green-price">{price(listing)}</span>
          {listing.discount && <span className="discount-tag">{listing.discount}</span>}
          {listing.oldPrice && <span className="card-old-price">GH₵ {number.format(listing.oldPrice)}</span>}
          {listing.stars && <StarRating count={listing.stars} size={11} />}
        </div>

        <h3 className="card-product-title" title={listing.title}>
          {listing.title}
        </h3>

        <p className="card-product-desc">{listing.description
          .replace(/^\s*[-*]\s+/gm, '')
          .replace(/\*\*(.*?)\*\*/g, '$1')
          .replace(/\*(.*?)\*/g, '$1')
          .replace(/\s+/g, ' ')
          .trim()}</p>

        <div className="card-bottom-row">
          <span className="card-loc-text">
            <svg viewBox="0 0 24 24" width="12" height="12" fill="currentColor" className="pin-icon">
              <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z" />
            </svg>
            Greater Accra, {listing.city}
          </span>
          <span className="crown-badge" title="Featured">👑</span>
        </div>
      </div>
    </article>
  );
}

function MasonryProductGrid({ items, onOpen }) {
  const gridRef = useRef(null);
  const itemSignature = items.map((item) => item.id || item.title).join('\n');

  useEffect(() => {
    const grid = gridRef.current;
    if (!grid) return undefined;

    const cards = Array.from(grid.children);
    let frameId = 0;
    const layout = () => {
      const columnCount = Number.parseInt(getComputedStyle(grid).getPropertyValue('--masonry-columns'), 10) || 1;
      const columnGap = Number.parseFloat(getComputedStyle(grid).columnGap) || 0;
      const rowGap = Number.parseFloat(getComputedStyle(grid).rowGap) || 0;
      const columnWidth = Math.max(0, (grid.clientWidth - columnGap * (columnCount - 1)) / columnCount);
      const columnHeights = Array(columnCount).fill(0);

      cards.forEach((card) => {
        card.style.width = `${columnWidth}px`;
      });
      const cardHeights = cards.map((card) => card.offsetHeight);

      cards.forEach((card, index) => {
        const shortestColumn = columnHeights.indexOf(Math.min(...columnHeights));
        card.style.left = `${shortestColumn * (columnWidth + columnGap)}px`;
        card.style.top = `${columnHeights[shortestColumn]}px`;
        columnHeights[shortestColumn] += cardHeights[index] + rowGap;
      });

      grid.style.height = `${Math.max(0, ...columnHeights) - (cards.length ? rowGap : 0)}px`;
    };
    const scheduleLayout = () => {
      window.cancelAnimationFrame(frameId);
      frameId = window.requestAnimationFrame(layout);
    };
    const resizeObserver = new ResizeObserver(scheduleLayout);
    window.addEventListener('resize', layout);

    resizeObserver.observe(grid);
    cards.forEach((card) => resizeObserver.observe(card));
    scheduleLayout();

    return () => {
      resizeObserver.disconnect();
      window.removeEventListener('resize', layout);
      window.cancelAnimationFrame(frameId);
    };
  }, [itemSignature]);

  return (
    <div ref={gridRef} className="jiji-masonry-grid" aria-label="Marketplace listings">
      {items.map((item) => (
        <ProductCard
          key={item.id || item.title}
          listing={item}
          onOpen={() => onOpen(item)}
        />
      ))}
    </div>
  );
}

function ProductDetailView({ listing, onBack, onOpenSellerStore, onStartChat, onPostLikeThis }) {
  const [activeImgIndex, setActiveImgIndex] = useState(0);
  const [showPhone, setShowPhone] = useState(false);
  const [bookmarked, setBookmarked] = useState(false);
  const [productDialog, setProductDialog] = useState(null);
  const [markedUnavailable, setMarkedUnavailable] = useState(false);
  const [reportSubmitted, setReportSubmitted] = useState(false);

  const images = listing.thumbs && listing.thumbs.length > 0
    ? listing.thumbs
    : [listing.image];

  const seller = listing.seller || {
    name: 'Cedi Market demo seller',
    years: 'New seller',
    verified: false,
    reply: 'Seller details unavailable in this demo',
    phone: 'Not available in this demo',
    avatar: '20.jpg',
    location: 'Store in Greater Accra • Ablekuma',
    feedback: 21
  };
  const postedDate = Date.parse(listing.postedAt || listing.createdAt || '');
  const postedLabel = Number.isFinite(postedDate)
    ? `Posted ${new Date(postedDate).toLocaleDateString('en-GH', { day: 'numeric', month: 'short', year: 'numeric' })}`
    : 'Posted recently';

  useEffect(() => {
    if (!productDialog) return undefined;
    const closeOnEscape = (event) => {
      if (event.key === 'Escape') setProductDialog(null);
    };
    window.addEventListener('keydown', closeOnEscape);
    return () => window.removeEventListener('keydown', closeOnEscape);
  }, [productDialog]);

  function nextImg() {
    setActiveImgIndex((prev) => (prev + 1) % images.length);
  }

  function prevImg() {
    setActiveImgIndex((prev) => (prev - 1 + images.length) % images.length);
  }

  function openProductDialog(dialog) {
    if (dialog === 'report') setReportSubmitted(false);
    setProductDialog(dialog);
  }

  return (
    <div className="wrap product-exact-page">
      {/* Breadcrumb line from Frame 11/12 */}
      <nav className="exact-breadcrumbs">
        <button type="button" className="btn-back-crumb" onClick={onBack}>
          ‹ All ads
        </button>
        <span className="crumb-slash">/</span>
        <span>Fashion</span>
        <span className="crumb-slash">/</span>
        <span>Men's Fashion</span>
        <span className="crumb-slash">/</span>
        <span>Men's Shoes</span>
        <span className="crumb-slash">/</span>
        <span>Nike Air Men's Shoes</span>
        <span className="crumb-slash">/</span>
        <span className="current-crumb">{listing.title}</span>
      </nav>

      <div className="exact-product-grid">
        {/* Left Column: Image with Green border, carousel, thumbnails, specs, description */}
        <div className="exact-gallery-column">
          <div className="exact-main-photo-card">
            <span className="exact-enterprise-tag">Enterprise</span>
            <span className="exact-bookmark-counter">6 🔖</span>
            <span className="exact-camera-counter">📷 {activeImgIndex + 1}/{images.length}</span>

            <button type="button" className="carousel-arrow left-arrow" onClick={prevImg} aria-label="Previous image">
              ‹
            </button>
            <div className="photo-display-container">
              <img src={imagePath(images[activeImgIndex])} alt={listing.title} />
            </div>
            <button type="button" className="carousel-arrow right-arrow" onClick={nextImg} aria-label="Next image">
              ›
            </button>
          </div>

          {/* Thumbnails row */}
          {images.length > 1 && (
            <div className="exact-thumbnails-strip">
              {images.map((img, idx) => (
                <button
                  type="button"
                  key={img}
                  className={`exact-thumb-box ${idx === activeImgIndex ? 'selected-thumb' : ''}`}
                  onClick={() => setActiveImgIndex(idx)}
                >
                  <img src={imagePath(img)} alt="Thumbnail" />
                </button>
              ))}
            </div>
          )}

          <div className="exact-details-card">
            <h1 className="exact-title">{listing.title}</h1>
            <div className="exact-sub-meta">
              <span>📍 Greater Accra, {listing.area || listing.city}</span>
              <span>·</span>
              <span>{postedLabel}</span>
              <span>·</span>
              <span>320 views</span>
            </div>

            <div className="exact-specs-grid">
              <div className="exact-spec-item">
                <span className="exact-spec-name">Condition</span>
                <span className="exact-spec-value">{listing.condition}</span>
              </div>
              <div className="exact-spec-item">
                <span className="exact-spec-name">Brand</span>
                <span className="exact-spec-value">Nike</span>
              </div>
              <div className="exact-spec-item">
                <span className="exact-spec-name">Size</span>
                <span className="exact-spec-value">40, 41, 42, 43, 44, 45</span>
              </div>
              <div className="exact-spec-item">
                <span className="exact-spec-name">Color</span>
                <span className="exact-spec-value">Grey</span>
              </div>
            </div>

            <div className="exact-description-text">
              <h3>Description</h3>
              <RichDescription text={listing.description} />
            </div>
          </div>
        </div>

        {/* Right Column: Exact cards from Frame 11 & 18 */}
        <div className="exact-side-cards-column">
          {/* Card 1: Price and Call Back / WhatsApp */}
          <div className="side-box price-box">
            <div className="exact-price-number">{price(listing)}</div>
            <button type="button" className="btn-price-history" onClick={() => openProductDialog('price-history')}>
              Price History
            </button>
            <a
              href="https://wa.me/233559633179"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-chat-whatsapp"
            >
              <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor">
                <path d="M17.472 14.382c-.301-.15-1.78-.879-2.056-.98-.276-.1-.476-.15-.677.15-.2.301-.777.98-.952 1.18-.175.201-.351.226-.652.075-.301-.15-1.27-.468-2.42-1.493-.895-.798-1.5-1.784-1.676-2.085-.175-.301-.019-.464.132-.614.136-.135.301-.351.451-.527.15-.175.2-.301.3-.501.1-.2.05-.376-.025-.526-.075-.15-.677-1.63-.928-2.235-.244-.59-.492-.51-.677-.52l-.577-.01c-.2 0-.526.075-.802.376-.276.301-1.053 1.028-1.053 2.508s1.078 2.909 1.229 3.11c.15.2 2.122 3.24 5.14 4.545.719.31 1.28.496 1.718.635.722.23 1.378.197 1.9.12.581-.087 1.78-.727 2.031-1.429.251-.702.251-1.304.175-1.429-.075-.125-.276-.201-.577-.351z" />
              </svg>
              <span>Chat on WhatsApp</span>
            </a>
          </div>

          {/* Card 2: Seller Profile with in-page chat (Frame 18) */}
          <div className="side-box seller-box">
            <div className="seller-box-header" onClick={onOpenSellerStore} role="button" tabIndex={0}>
              <div className="seller-hex-avatar">
                <img src={imagePath(seller.avatar)} alt={seller.name} />
              </div>
              <div className="seller-name-meta">
                <h4>{seller.name}</h4>
                <div className="seller-status-row">
                  <span>👤 {seller.years}</span>
                  {isSellerVerified(listing)
                    ? <span className="verified-blue">🛡️ Demo verified</span>
                    : <span className="seller-unverified">Not verified</span>}
                </div>
                <small className="verification-demo-note">
                  Verification labels in this prototype are sample data, not an identity check.
                </small>
                <div className="seller-reply-time">📧 {seller.reply}</div>
              </div>
            </div>

            <button
              type="button"
              className="btn-show-contact-green"
              onClick={() => setShowPhone(!showPhone)}
            >
              <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor">
                <path d="M6.62 10.79a15.05 15.05 0 0 0 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z" />
              </svg>
              <span>{showPhone ? seller.phone : 'Show contact'}</span>
            </button>

            <button type="button" className="btn-start-chat-green" onClick={onStartChat}>
              <span aria-hidden="true">▤</span>
              Start chat
            </button>
          </div>

          {/* Card 3: Feedback (Frame 11) */}
          <button type="button" className="side-box feedback-box" onClick={() => openProductDialog('feedback')}>
            <div className="feedback-line">
              <span className="feedback-smile">😊 {seller.feedback || 21} Feedback</span>
              <span className="view-all-link">view all ›</span>
            </div>
          </button>

          {/* Card 4: Actions */}
          <div className="side-box action-links-box">
            <button
              type="button"
              className="btn-link-action"
              onClick={() => openProductDialog('unavailable')}
              disabled={markedUnavailable}
            >
              {markedUnavailable ? 'Unavailable (demo)' : 'Mark unavailable'}
            </button>
            <button type="button" className="btn-link-action report-action" onClick={() => openProductDialog('report')}>
              🚩 Report Abuse
            </button>
          </div>
          {markedUnavailable && (
            <p className="listing-unavailable-notice" role="status">
              This listing is marked unavailable in this demo.
            </p>
          )}

          {/* Card 5: Safety Tips (5 exact bullet points from video!) */}
          <div className="side-box safety-box">
            <h4>Safety tips</h4>
            <ul>
              <li>Avoid paying in advance, even for delivery</li>
              <li>Meet with the seller at a safe public place</li>
              <li>Inspect the item and ensure it's exactly what you want</li>
              <li>Make sure that the packed item is the one you've inspected</li>
              <li>Only pay if you're satisfied</li>
            </ul>
          </div>

          {/* Card 6: Post Ad Like This */}
          <button type="button" className="btn-post-ad-like-this" onClick={() => onPostLikeThis(listing)}>
            Post Ad Like This
          </button>
        </div>
      </div>

      {productDialog && (
        <div
          className="product-action-overlay"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) setProductDialog(null);
          }}
        >
          <section
            className="product-action-dialog"
            role="dialog"
            aria-modal="true"
            aria-labelledby="product-action-title"
          >
            <div className="product-action-dialog-header">
              <h2 id="product-action-title">
                {productDialog === 'feedback' && 'Seller feedback'}
                {productDialog === 'price-history' && 'Price history'}
                {productDialog === 'unavailable' && 'Mark listing unavailable'}
                {productDialog === 'report' && 'Report this listing'}
              </h2>
              <button
                type="button"
                className="product-action-close"
                aria-label="Close dialog"
                onClick={() => setProductDialog(null)}
              >
                ×
              </button>
            </div>

            {productDialog === 'feedback' && (
              <div className="product-action-content">
                <p className="product-dialog-summary">
                  {seller.name} has {seller.feedback || 21} feedback entries in this demo.
                </p>
                <p className="product-dialog-muted">
                  Individual review text is not available for this sample listing.
                </p>
                <button type="button" className="product-dialog-primary" onClick={() => setProductDialog(null)}>
                  Done
                </button>
              </div>
            )}

            {productDialog === 'price-history' && (
              <div className="product-action-content">
                <p className="product-dialog-current-price">Current asking price: {price(listing)}</p>
                <p className="product-dialog-muted">No earlier price changes are recorded for this demo listing.</p>
                <button type="button" className="product-dialog-primary" onClick={() => setProductDialog(null)}>
                  Close
                </button>
              </div>
            )}

            {productDialog === 'unavailable' && (
              <div className="product-action-content">
                <p className="product-dialog-summary">
                  Mark “{listing.title}” as unavailable? This changes the status on this page only.
                </p>
                <div className="product-dialog-actions">
                  <button type="button" className="product-dialog-secondary" onClick={() => setProductDialog(null)}>
                    Cancel
                  </button>
                  <button
                    type="button"
                    className="product-dialog-primary"
                    onClick={() => {
                      setMarkedUnavailable(true);
                      setProductDialog(null);
                    }}
                  >
                    Mark unavailable
                  </button>
                </div>
              </div>
            )}

            {productDialog === 'report' && (
              <div className="product-action-content">
                {reportSubmitted ? (
                  <>
                    <p className="product-dialog-summary" role="status">
                      Thanks for letting us know. This report was not sent or saved.
                    </p>
                    <button type="button" className="product-dialog-primary" onClick={() => setProductDialog(null)}>
                      Done
                    </button>
                  </>
                ) : (
                  <form
                    className="product-report-form"
                    onSubmit={(event) => {
                      event.preventDefault();
                      setReportSubmitted(true);
                    }}
                  >
                    <label>
                      Why are you reporting this listing?
                      <select name="reason" required defaultValue="">
                        <option value="" disabled>Select a reason</option>
                        <option value="misleading">Misleading or inaccurate information</option>
                        <option value="suspicious">Suspicious activity</option>
                        <option value="prohibited">Prohibited or inappropriate item</option>
                        <option value="other">Something else</option>
                      </select>
                    </label>
                    <label>
                      Additional details (optional)
                      <textarea name="details" rows={3} maxLength={500} />
                    </label>
                    <p className="product-dialog-muted">
                      Demo only: this form does not send or store a report.
                    </p>
                    <div className="product-dialog-actions">
                      <button type="button" className="product-dialog-secondary" onClick={() => setProductDialog(null)}>
                        Cancel
                      </button>
                      <button type="submit" className="product-dialog-primary">Submit report</button>
                    </div>
                  </form>
                )}
              </div>
            )}
          </section>
        </div>
      )}
    </div>
  );
}

function SellerStoreView({ onBack, onOpenProduct }) {
  const storeItems = listings.filter((l) => l.category === 'Fashion' || l.seller).slice(0, 8);

  return (
    <div className="wrap seller-store-page">
      <nav className="exact-breadcrumbs">
        <button type="button" className="btn-back-crumb" onClick={onBack}>
          ‹ Back to listings
        </button>
        <span className="crumb-slash">/</span>
        <span>Sellers</span>
        <span className="crumb-slash">/</span>
        <span className="current-crumb">OSAGYEFO PRESTIGE VENTURES</span>
      </nav>

      <div className="store-layout-grid">
        <div className="store-left-profile">
          <div className="store-profile-card">
            <div className="store-hex-avatar">
              <img src={imagePath('20.jpg')} alt="Osagyefo Prestige" />
            </div>
            <h2 className="store-name">OSAGYEFO PRESTIGE VENTURES</h2>
            <div className="store-badge-row">
              <span>👤 1+ years on Jiji</span>
              <span className="verified-blue">🛡️ Demo verified</span>
            </div>
            <p className="verification-demo-note">Sample verification status; not a real identity check.</p>
            <div className="last-seen-text">Last seen 17 min ago</div>

            <button type="button" className="btn-show-contact-green">
              📞 Show contact
            </button>
            <a href="https://wa.me/233559633179" target="_blank" rel="noopener noreferrer" className="btn-chat-whatsapp">
              Chat on WhatsApp
            </a>

            <div className="store-feedback-bar">
              <span>😊 Feedback (21)</span>
              <span>›</span>
            </div>

            <div className="store-location-info">
              <div className="store-loc-head">Store in Greater Accra • Ablekuma</div>
              <div className="store-loc-sub">Ablekuma borkorborkor block factory</div>
            </div>
          </div>
        </div>

        <div className="store-right-products">
          <div className="store-cat-bubbles">
            <div className="store-bubble active">
              <strong>553 ads</strong>
              <span>All categories</span>
            </div>
            <div className="store-bubble">
              <strong>283 ads</strong>
              <span>Men's Fashion</span>
            </div>
            <div className="store-bubble">
              <strong>224 ads</strong>
              <span>Men's Shoes</span>
            </div>
          </div>

          <div className="jiji-cards-grid">
            {storeItems.map((item) => (
              <ProductCard
                key={item.title}
                listing={item}
                onOpen={() => onOpenProduct(item)}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function UserProfileView({ onBack, section = 'adverts' }) {
  return (
    <div className="wrap user-profile-page">
      <nav className="exact-breadcrumbs">
        <button type="button" className="btn-back-crumb" onClick={onBack}>
          ‹ Back to marketplace
        </button>
      </nav>

      <div className="user-profile-layout">
        <div className="user-left-card">
          <div className="settings-cog-row">
            <span>SETTINGS</span>
            <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="12" cy="12" r="3" />
              <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z" />
            </svg>
          </div>

          <div className="profile-user-img">
            <img src={imagePath('25.jpg')} alt="Ohene Manaf" />
          </div>

          <h2 className="profile-user-name">Ohene Manaf</h2>
          <div className="profile-user-phone">0539499354</div>

          <ul className="profile-menu-nav">
            <li><span>💰</span> Make money</li>
            <li><span>👥</span> Followers</li>
            <li className={section === 'adverts' ? 'active-item' : ''}><span>📋</span> My adverts</li>
            <li><span>😊</span> Feedback</li>
            <li><span>❓</span> Frequently Asked Questions</li>
          </ul>
        </div>

        <div className="user-right-card">
          {section === 'notifications' ? (
            <>
              <div className="notifications-heading-row">
                <h2 className="my-adverts-heading">Notifications</h2>
                <button type="button">Mark all as read</button>
              </div>
              <div className="empty-notifications">
                <svg viewBox="0 0 240 130" width="190" height="105" fill="none" aria-hidden="true">
                  <path d="M28 66c14-18 25-16 36-8 9-21 26-21 39-9 10-13 30-10 34 8l61 20H39z" fill="#d9f3f0" />
                  <path d="M69 79l102-34-39 49-18-20z" fill="#b9e8e1" stroke="#54b5a7" strokeWidth="2" />
                  <path d="M171 45l-45 29 22 3z" fill="#78c9bb" />
                  <path d="M104 85c-14 3-24 13-27 28m27-28l-9 2m9-2-2 9" stroke="#48a99d" strokeWidth="2" strokeLinecap="round" />
                </svg>
                <p>You don't have any notifications right now</p>
              </div>
            </>
          ) : (
            <>
              <h2 className="my-adverts-heading">My adverts</h2>
              <div className="empty-adverts-canvas">
                <svg viewBox="0 0 200 120" width="160" height="96" fill="none">
                  <path d="M40 80 Q90 60 160 40 L110 90 L80 80 Z" fill="#bbf7d0" stroke="#008751" strokeWidth="2" />
                  <path d="M160 40 L40 80 L80 80 Z" fill="#86efac" />
                  <path d="M40 80 Q20 100 40 110 Q60 100 80 80" stroke="#008751" strokeWidth="2" strokeDasharray="3 3" />
                </svg>
                <p className="no-adverts-text">There are no adverts yet. Create new one now!</p>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

function SignInModal({ isOpen, onClose }) {
  if (!isOpen) return null;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="signin-dialog-card" onClick={(e) => e.stopPropagation()}>
        <button type="button" className="dialog-close-x" onClick={onClose}>
          ×
        </button>
        <h3>Sign in to reply</h3>

        <button type="button" className="btn-social-oauth google-btn">
          <svg viewBox="0 0 24 24" width="18" height="18">
            <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
            <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
            <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z" />
            <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z" />
          </svg>
          <span>Google</span>
        </button>

        <button type="button" className="btn-social-oauth facebook-btn">
          <FacebookLogo size={18} />
          <span>Facebook</span>
        </button>

        <button type="button" className="btn-email-phone">
          E-mail or phone
        </button>

        <div className="signin-footer-text">
          Don't have an account? <a href="#reg">Registration</a>
        </div>
        <div className="signin-rules-text">
          By continuing you agree to the <strong>Policy and Rules</strong>
        </div>
      </div>
    </div>
  );
}

function MessagesDrawer({ isOpen, onClose }) {
  if (!isOpen) return null;

  return (
    <div className="messages-overlay" onClick={onClose}>
      <div className="messages-page" onClick={(e) => e.stopPropagation()}>
        <aside className="messages-inbox">
          <h2>My messages</h2>
          <label className="messages-search">
            <input type="search" placeholder="Search" aria-label="Search messages" />
            <span aria-hidden="true">⌕</span>
          </label>
          <nav className="messages-tabs" aria-label="Message filters">
            <button type="button" className="tab-pill active">All</button>
            <button type="button" className="tab-pill">Unread</button>
            <button type="button" className="tab-pill">Unanswered</button>
          </nav>
          <button type="button" className="message-thread-preview">
            <span className="message-product-thumb" aria-hidden="true">🎮</span>
            <span className="message-preview-copy">
              <strong>Leslie Baidoo</strong>
              <b>Sony Dualshock 4 Wireless Controller</b>
              <span>Adey call u Eno dey go through</span>
            </span>
            <time>4 Sep</time>
          </button>
        </aside>

        <section className="message-conversation" aria-label="Conversation with Leslie Baidoo">
          <header className="conversation-header">
            <strong>Leslie Baidoo</strong>
            <button type="button" aria-label="Conversation options">⋮</button>
          </header>
          <div className="conversation-product">
            <span className="message-product-thumb" aria-hidden="true">🎮</span>
            <span><strong>Sony Dualshock 4 Wireless Controller</strong><b>GH₵ 120</b></span>
            <button type="button">Show contact</button>
          </div>
          <div className="conversation-messages">
            <time className="conversation-date">September, 4 2026</time>
            <p className="conversation-safety">📣 &nbsp;Avoid paying in advance! Even for delivery</p>
            <p className="outgoing-message">What is the last price? <time>14:26 ✓✓</time></p>
            <p className="incoming-message">Hello <time>14:53</time></p>
            <p className="incoming-message">100ghc boss <time>14:53</time></p>
            <p className="outgoing-message">Adey call u Eno dey go through <time>16:38 ✓✓</time></p>
          </div>
          <form className="message-composer" onSubmit={(e) => e.preventDefault()}>
            <button type="button" aria-label="Emoji">☺</button>
            <button type="button" aria-label="Attach file">♧</button>
            <input type="text" placeholder="Type a message" aria-label="Type a message" />
            <button type="button" aria-label="Voice message">♩</button>
          </form>
        </section>
      </div>
    </div>
  );
}

function PostAdView({ onCancel, onPublish, initialListing }) {
  const [form, setForm] = useState({
    category: initialListing?.category || 'Fashion',
    title: initialListing?.title || '',
    price: initialListing?.price?.toString() || '',
    city: initialListing?.city || 'Accra',
    condition: initialListing?.condition || 'New',
    description: initialListing?.description || ''
  });
  const [image, setImage] = useState('');
  const [imageError, setImageError] = useState('');

  function updateField(event) {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
  }

  function selectImage(event) {
    const file = event.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      setImageError('Choose an image file to continue.');
      return;
    }
    if (file.size > 5 * 1024 * 1024) {
      setImageError('Choose an image smaller than 5 MB.');
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setImage(reader.result);
        setImageError('');
      } else {
        setImageError('This image could not be read. Try another file.');
      }
    };
    reader.onerror = () => setImageError('This image could not be read. Try another file.');
    reader.readAsDataURL(file);
  }

  function submitAd(event) {
    event.preventDefault();
    if (!image) {
      setImageError('Add one clear photo of your item.');
      return;
    }

    onPublish({
      title: form.title.trim(),
      price: Number(form.price),
      city: form.city,
      area: form.city,
      category: form.category,
      condition: form.condition,
      description: form.description.trim(),
      image,
      top: false,
      stars: 0
    });
  }

  return (
    <main className="wrap marketplace-page post-ad-page">
      <button type="button" className="marketplace-back-button" onClick={onCancel}>
        ‹ Back to marketplace
      </button>
      <div className="marketplace-page-intro">
        <span className="marketplace-eyebrow">SELL SOMETHING</span>
        <h1>Create an ad</h1>
        <p>Share a few details so nearby shoppers can find your item.</p>
      </div>

      <div className="post-ad-layout">
        <form className="post-ad-form" onSubmit={submitAd}>
          <div className="post-ad-fields">
            <label>
              Category
              <select name="category" value={form.category} onChange={updateField}>
                <option value="Vehicles">Vehicles</option>
                <option value="Property">Property</option>
                <option value="Fashion">Fashion</option>
                <option value="Laptops">Laptops</option>
                <option value="Phones">Phones</option>
                <option value="Electronics">Electronics</option>
                <option value="Home & furniture">Home &amp; furniture</option>
                <option value="Babies & Kids">Babies &amp; Kids</option>
                <option value="Sports">Sports</option>
              </select>
            </label>

            <label>
              Ad title
              <input
                name="title"
                value={form.title}
                onChange={updateField}
                maxLength={90}
                placeholder="What are you selling?"
                required
              />
            </label>

            <div className="post-ad-field-row">
              <label>
                Price (GH₵)
                <input
                  name="price"
                  type="number"
                  min="1"
                  step="1"
                  value={form.price}
                  onChange={updateField}
                  placeholder="e.g. 250"
                  required
                />
              </label>
              <label>
                Location
                <select name="city" value={form.city} onChange={updateField}>
                  {cities.map((city) => <option key={city} value={city}>{city}</option>)}
                </select>
              </label>
            </div>

            <label>
              Condition
              <select name="condition" value={form.condition} onChange={updateField}>
                <option value="New">New</option>
                <option value="Used">Used</option>
              </select>
            </label>

            <div className="post-ad-description-field">
              <label htmlFor="post-ad-description">Description</label>
              <RichDescriptionEditor
                value={form.description}
                onChange={(description) => setForm((current) => ({ ...current, description }))}
              />
            </div>

            <label className="post-ad-photo-picker">
              <span>Item photo</span>
              <input type="file" accept="image/*" onChange={selectImage} required={!image} />
              <small>Use a clear photo. Maximum file size: 5 MB.</small>
            </label>
            {imageError && <p className="post-ad-error" role="alert">{imageError}</p>}
            {image && (
              <div className="post-ad-image-preview">
                <img src={image} alt={form.title || 'Ad image preview'} />
                <button type="button" onClick={() => { setImage(''); setImageError(''); }}>
                  Remove photo
                </button>
              </div>
            )}

            <div className="post-ad-form-actions">
              <button type="button" className="post-ad-cancel" onClick={onCancel}>Cancel</button>
              <button type="submit" className="post-ad-submit">Add demo listing</button>
            </div>
            <p className="post-ad-demo-note">
              This prototype keeps your ad in this browser session; it is not published to a live marketplace.
            </p>
            <p className="post-ad-demo-note">
              New demo listings are unverified. Cedi Market does not perform identity checks in this prototype.
            </p>
          </div>
        </form>

        <aside className="post-ad-tips">
          <h2>Make a helpful listing</h2>
          <ul>
            <li>Use a title that clearly names the item.</li>
            <li>Choose a recent photo that you own.</li>
            <li>Be accurate about condition and price.</li>
            <li>Arrange collection in a safe public place.</li>
          </ul>
        </aside>
      </div>
    </main>
  );
}

function MarketplaceInfoView({ page, items, onBack, onBrowse, onPostAd }) {
  const [interestSent, setInterestSent] = useState(false);
  const categoryCounts = items.reduce((counts, item) => {
    counts[item.category] = (counts[item.category] || 0) + 1;
    return counts;
  }, {});
  const popularCategories = Object.entries(categoryCounts)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 5);
  const cityCounts = items.reduce((counts, item) => {
    counts[item.city] = (counts[item.city] || 0) + 1;
    return counts;
  }, {});
  const topCity = Object.entries(cityCounts).sort((a, b) => b[1] - a[1])[0];

  if (page === 'intelligence') {
    return (
      <main className="wrap marketplace-page info-page">
        <button type="button" className="marketplace-back-button" onClick={onBack}>‹ Back to marketplace</button>
        <div className="marketplace-page-intro">
          <span className="marketplace-eyebrow">MARKETPLACE SNAPSHOT</span>
          <h1>Local market insights</h1>
          <p>Explore the listings currently available in this Cedi Market demo.</p>
        </div>
        <div className="insight-metrics">
          <article><span>Listings available</span><strong>{items.length}</strong></article>
          <article><span>Categories represented</span><strong>{Object.keys(categoryCounts).length}</strong></article>
          <article><span>Most active location</span><strong>{topCity ? topCity[0] : '—'}</strong></article>
        </div>
        <section className="insight-category-section">
          <h2>Browse popular categories</h2>
          <div className="insight-category-grid">
            {popularCategories.map(([category, count]) => (
              <button key={category} type="button" onClick={() => onBrowse(category)}>
                <span>{category}</span>
                <strong>{count} {count === 1 ? 'listing' : 'listings'}</strong>
                <span className="insight-link">Explore listings ›</span>
              </button>
            ))}
          </div>
        </section>
      </main>
    );
  }

  if (page === 'jobs') {
    return (
      <main className="wrap marketplace-page info-page">
        <button type="button" className="marketplace-back-button" onClick={onBack}>‹ Back to marketplace</button>
        <div className="marketplace-page-intro">
          <span className="marketplace-eyebrow">COMMUNITY OPPORTUNITIES</span>
          <h1>Work with local sellers</h1>
          <p>Explore a sample opportunity and register your interest in this prototype.</p>
        </div>
        <article className="community-role-card">
          <div>
            <span className="marketplace-eyebrow">DEMO OPPORTUNITY · ACCRA</span>
            <h2>Seller Support Associate</h2>
            <p>Help local merchants create clear listings and connect with nearby buyers.</p>
          </div>
          {interestSent ? (
            <p className="interest-success" role="status">Thanks — your interest has been recorded in this demo.</p>
          ) : (
            <form onSubmit={(event) => { event.preventDefault(); setInterestSent(true); }}>
              <label>
                Your name
                <input name="name" autoComplete="name" required />
              </label>
              <label>
                E-mail
                <input name="email" type="email" autoComplete="email" required />
              </label>
              <button type="submit" className="post-ad-submit">Register interest</button>
              <small>Your details stay in this browser and are not sent anywhere.</small>
            </form>
          )}
        </article>
      </main>
    );
  }

  const guide = page === 'sell-guide'
    ? {
      eyebrow: 'SELLER GUIDE',
      title: 'Make your next listing clear and useful',
      intro: 'A few thoughtful details help buyers understand what you are offering.',
      steps: [
        ['Describe it clearly', 'Choose a specific title and include the important details.'],
        ['Show the real item', 'Add a well-lit photo that you took and that represents its current condition.'],
        ['Set a fair price', 'Check similar listings and be clear about whether the price is negotiable.'],
        ['Meet safely', 'Agree on a public place and let someone know where you are going.']
      ],
      action: 'Create a listing',
      actionType: 'post'
    }
    : {
      eyebrow: 'BUYER GUIDE',
      title: 'Shop thoughtfully and meet safely',
      intro: 'Use these simple steps to make a more confident local purchase.',
      steps: [
        ['Compare listings', 'Review photos, condition, location, and price before contacting a seller.'],
        ['Ask clear questions', 'Confirm availability and details that matter to you.'],
        ['Inspect before paying', 'Meet in a public place and check the item in person.'],
        ['Use your judgment', 'Do not send advance payments to someone you have not verified.']
      ],
      action: 'Browse listings',
      actionType: 'browse'
    };

  return (
    <main className="wrap marketplace-page info-page">
      <button type="button" className="marketplace-back-button" onClick={onBack}>‹ Back to marketplace</button>
      <div className="marketplace-page-intro">
        <span className="marketplace-eyebrow">{guide.eyebrow}</span>
        <h1>{guide.title}</h1>
        <p>{guide.intro}</p>
      </div>
      <ol className="marketplace-guide-steps">
        {guide.steps.map(([title, description], index) => (
          <li key={title}>
            <span>{index + 1}</span>
            <div><h2>{title}</h2><p>{description}</p></div>
          </li>
        ))}
      </ol>
      <div className="marketplace-guide-action">
        <div>
          <h2>Ready to get started?</h2>
          <p>Use Cedi Market to connect with people in your area.</p>
        </div>
        <button
          type="button"
          className="post-ad-submit"
          onClick={guide.actionType === 'post' ? onPostAd : () => onBrowse('')}
        >
          {guide.action}
        </button>
      </div>
    </main>
  );
}

function Footer() {
  const flags = [
    'Ghana', 'Nigeria', 'Kenya', 'Uganda', 'Tanzania', 'Ethiopia',
    'Senegal', 'Ivory Coast', 'South Africa', 'Cameroon', 'Rwanda'
  ];

  return (
    <footer className="jiji-footer">
      <div className="skyline-wrapper" aria-hidden="true">
        <svg className="skyline-svg" viewBox="0 0 1440 120" preserveAspectRatio="none">
          <path
            fill="currentColor"
            d="M0 120V91h34V68h8V53h9v15h10v52h22V78h16V52h34v68h18V86h20V61h15V34h8V18h8v16h8v27h16v59h18V74h27v46h22V92h18V52h20v68h22V73h22V49h13V23h8V8h8v15h8v26h17v71h20V82h28V58h17V36h7V13h8V0h8v13h8v23h13v22h23v62h21V72h30V49h20v71h18V90h25V63h12V37h8V17h8V5h8v12h7v20h13v26h18v57h23V74h27v46h19V91h20V61h17v59h20V78h25v42h22V66h24v54h22V88h16V59h25v61h22V80h25v40h19V65h28V42h12V24h8V9h8v15h8v18h17v78h28V82h22V56h30v64h22V92h22V69h26v51h22V81h26v39h26V97h32v23H0Z"
          />
          <path
            fill="currentColor"
            d="M120 120V92a29 29 0 0 1 58 0v28h-9V92a20 20 0 0 0-40 0v28Zm1040 0V94a37 37 0 0 1 74 0v26h-10V94a27 27 0 0 0-54 0v26Zm-452 0V52h7V32h7V20h7V7h8v13h7v12h7v20h8v68Z"
          />
        </svg>
      </div>
      <div className="footer-main">
        <div className="wrap footer-columns">
          <div className="footer-col">
            <h4>About us</h4>
            <ul>
              <li><a href="#about" onClick={(e) => e.preventDefault()}>About us</a></li>
              <li><a href="#hiring" onClick={(e) => e.preventDefault()}>We are hiring!</a></li>
              <li><a href="#terms" onClick={(e) => e.preventDefault()}>Terms &amp; Conditions</a></li>
              <li><a href="#privacy" onClick={(e) => e.preventDefault()}>Privacy Policy</a></li>
              <li><a href="#billing" onClick={(e) => e.preventDefault()}>Billing Policy</a></li>
              <li><a href="#cookie" onClick={(e) => e.preventDefault()}>Cookie Policy</a></li>
              <li><a href="#candidate-privacy" onClick={(e) => e.preventDefault()}>Candidate Privacy Policy</a></li>
              <li><a href="#copyright" onClick={(e) => e.preventDefault()}>Copyright Infringement Policy</a></li>
            </ul>
          </div>

          <div className="footer-col">
            <h4>Support</h4>
            <ul>
              <li><a href="mailto:support@jiji.com.gh">support@jiji.com.gh</a></li>
              <li><a href="#safety" onClick={(e) => e.preventDefault()}>Safety tips</a></li>
              <li><a href="#contact" onClick={(e) => e.preventDefault()}>Contact Us</a></li>
              <li><a href="#faq" onClick={(e) => e.preventDefault()}>FAQ</a></li>
            </ul>
          </div>

          <div className="footer-col">
            <h4>Our apps</h4>
            <div className="app-badges">
              <a href="#app-store" onClick={(e) => e.preventDefault()} className="store-badge">
                <span className="store-badge-mark" aria-hidden="true">●</span>
                <span className="store-badge-text">
                  <span>Download on the</span>
                  <strong>App Store</strong>
                </span>
              </a>
              <a href="#google-play" onClick={(e) => e.preventDefault()} className="store-badge">
                <span className="store-badge-mark play" aria-hidden="true">▶</span>
                <span className="store-badge-text">
                  <span>GET IT ON</span>
                  <strong>Google Play</strong>
                </span>
              </a>
            </div>
          </div>

          <div className="footer-col">
            <h4>Our resources</h4>
            <ul className="social-links-list">
              <li>
                <a href="#facebook" onClick={(e) => e.preventDefault()} className="social-link-item">
                  <FacebookLogo size={15} />
                  <span>Jiji on FB</span>
                </a>
              </li>
              <li>
                <a href="#instagram" onClick={(e) => e.preventDefault()} className="social-link-item">
                  <InstagramLogo size={15} />
                  <span>Our Instagram</span>
                </a>
              </li>
              <li>
                <a href="#youtube" onClick={(e) => e.preventDefault()} className="social-link-item">
                  <YoutubeLogo size={15} />
                  <span>Our Youtube</span>
                </a>
              </li>
              <li>
                <a href="#twitter" onClick={(e) => e.preventDefault()} className="social-link-item">
                  <TwitterXLogo size={14} />
                  <span>Our Twitter</span>
                </a>
              </li>
            </ul>
          </div>

          <div className="footer-col">
            <h4>Hot links</h4>
            <ul>
              <li><a href="#jiji-africa" onClick={(e) => e.preventDefault()}>Jiji Africa</a></li>
            </ul>
          </div>
        </div>

        <div className="footer-countries">
          <div className="flags-row">
            {flags.map((countryName) => (
              <span key={countryName} className="flag-item-wrap" title={countryName}>
                <FlagCircle country={countryName} size={28} />
              </span>
            ))}
          </div>
          <div className="copyright-text">
            © 2026 Jiji.com.gh
          </div>
        </div>
      </div>
    </footer>
  );
}

function App() {
  const [query, setQuery] = useState('');
  const [catalogMode, setCatalogMode] = useState('vehicles');
  const [draft, setDraft] = useState({
    category: 'Vehicles',
    cities: [],
    excludedCities: [],
    maximum: '',
    verifiedOnly: false
  });
  const [filters, setFilters] = useState({
    category: 'Vehicles',
    cities: [],
    excludedCities: [],
    maximum: '',
    verifiedOnly: false,
    query: ''
  });
  const [sort, setSort] = useState('recent');
  const [viewState, setViewState] = useState({ view: 'home', item: null }); // 'home' | 'product' | 'store' | 'profile'
  const [userListings, setUserListings] = useState([]);
  const [signInOpen, setSignInOpen] = useState(false);
  const [messagesOpen, setMessagesOpen] = useState(false);
  const categoryRef = useRef(null);

  // Sync browser back/forward
  useEffect(() => {
    const onPop = () => {
      setViewState({ view: 'home', item: null });
    };
    window.addEventListener('popstate', onPop);
    return () => window.removeEventListener('popstate', onPop);
  }, []);

  function handleOpenProduct(listing) {
    setViewState({ view: 'product', item: listing });
    window.history.pushState({ item: listing.title }, '', '#product');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function handleBackToHome() {
    setViewState({ view: 'home', item: null });
    if (window.location.hash) window.history.back();
  }

  function handleReturnToMarketplace() {
    setViewState({ view: 'home', item: null });
    window.history.replaceState({}, '', window.location.pathname + window.location.search);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function handleOpenPostAd(initialListing = null) {
    setMessagesOpen(false);
    setViewState({ view: 'post-ad', item: initialListing });
    window.history.replaceState({ view: 'post-ad' }, '', '#post-ad');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function handleOpenInfo(page) {
    setMessagesOpen(false);
    setViewState({ view: page, item: null });
    window.history.replaceState({ view: page }, '', `#${page}`);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function handlePublishAd(ad) {
    const listing = {
      ...ad,
      id: Date.now(),
      createdAt: new Date().toISOString(),
      image: ad.image,
      thumbs: [ad.image],
      feed: 'user',
      seller: {
        name: 'Cedi Market demo seller',
        years: 'New seller',
        verified: false,
        reply: 'Seller details unavailable in this demo',
        phone: 'Not available in this demo',
        avatar: '20.jpg',
        location: `Greater Accra, ${ad.city}`,
        feedback: 0
      }
    };
    setUserListings((current) => [...current, listing]);
    setCatalogMode('all');
    setQuery('');
    setDraft({
      category: ad.category,
      cities: [],
      excludedCities: [],
      maximum: '',
      verifiedOnly: false
    });
    setFilters({
      category: ad.category,
      cities: [],
      excludedCities: [],
      maximum: '',
      verifiedOnly: false,
      query: ''
    });
    setViewState({ view: 'home', item: null });
    window.history.replaceState({}, '', window.location.pathname + window.location.search);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function resetFilters() {
    setQuery('');
    setCatalogMode('all');
    setDraft({ category: '', cities: [], excludedCities: [], maximum: '', verifiedOnly: false });
    setFilters({ category: '', cities: [], excludedCities: [], maximum: '', verifiedOnly: false, query: '' });
  }

  function selectCatalogMode(mode) {
    setCatalogMode(mode);
    setQuery('');
    const category = mode === 'vehicles' ? 'Vehicles' : '';
    setDraft({ category, cities: [], excludedCities: [], maximum: '', verifiedOnly: false });
    setFilters({ category, cities: [], excludedCities: [], maximum: '', verifiedOnly: false, query: '' });
  }

  function submitSearch() {
    const nextQuery = query.trim();
    setFilters((current) => ({
      ...current,
      category: nextQuery ? '' : current.category,
      cities: draft.cities,
      excludedCities: draft.excludedCities,
      verifiedOnly: draft.verifiedOnly,
      query: nextQuery
    }));
    if (nextQuery) setDraft((current) => ({ ...current, category: '' }));
  }

  function updateExcludedCity(city, excluded) {
    const updateLocations = (current) => {
      const excludedCities = excluded
        ? [...new Set([...current.excludedCities, city])]
        : current.excludedCities.filter((excludedCity) => excludedCity !== city);
      return {
        ...current,
        excludedCities,
        cities: excluded ? current.cities.filter((selectedCity) => selectedCity !== city) : current.cities
      };
    };
    setDraft(updateLocations);
    setFilters(updateLocations);
  }

  function updateVerifiedOnly(verifiedOnly) {
    setDraft((current) => ({ ...current, verifiedOnly }));
    setFilters((current) => ({ ...current, verifiedOnly }));
  }

  const allListings = [...listings, ...userListings];
  const catalogListings = catalogMode === 'fashion'
    ? allListings
      .filter((listing) => listing.feed === 'fashion')
      .sort((a, b) => a.feedOrder - b.feedOrder)
    : allListings;
  const matches = findListings(catalogListings, filters, sort);

  return (
    <div className="jiji-app-container">
      {/* Signature Green Top Header across the app */}
      <GreenHeader
        query={query}
        setQuery={setQuery}
        onSearch={submitSearch}
        onOpenProfile={() => {
          setMessagesOpen(false);
          setViewState({ view: 'profile', item: null });
        }}
        onOpenMessages={() => setMessagesOpen(true)}
        onOpenNotifications={() => {
          setMessagesOpen(false);
          setViewState({ view: 'notifications', item: null });
        }}
        onOpenSignIn={() => setSignInOpen(true)}
        onOpenPostAd={() => handleOpenPostAd()}
        currentView={messagesOpen ? 'messages' : viewState.view}
        isCatalogDefault={viewState.view === 'home' && (
          catalogMode === 'fashion' || filters.category === 'Vehicles'
        )}
      />

      {/* View 1: Product Detail View (Exact from Frame 11/12/18) */}
      {viewState.view === 'product' && viewState.item && (
        <ProductDetailView
          listing={viewState.item}
          onBack={handleBackToHome}
          onOpenSellerStore={() => setViewState({ view: 'store', item: null })}
          onStartChat={() => setSignInOpen(true)}
          onPostLikeThis={(listing) => handleOpenPostAd(listing)}
        />
      )}

      {/* View 2: Seller Store View (Exact from Frame 13) */}
      {viewState.view === 'store' && (
        <SellerStoreView
          onBack={handleBackToHome}
          onOpenProduct={(item) => handleOpenProduct(item)}
        />
      )}

      {/* View 3: User Profile & Adverts View (Exact from Frame 20 for Ohene Manaf) */}
      {(viewState.view === 'profile' || viewState.view === 'notifications') && (
        <UserProfileView
          onBack={handleBackToHome}
          section={viewState.view === 'notifications' ? 'notifications' : 'adverts'}
        />
      )}

      {viewState.view === 'post-ad' && (
        <PostAdView
          initialListing={viewState.item}
          onCancel={handleReturnToMarketplace}
          onPublish={handlePublishAd}
        />
      )}

      {['intelligence', 'jobs', 'sell-guide', 'buy-guide'].includes(viewState.view) && (
        <MarketplaceInfoView
          page={viewState.view}
          items={allListings}
          onBack={handleReturnToMarketplace}
          onBrowse={(category) => {
            setCatalogMode('all');
            setDraft({ category, cities: [], excludedCities: [], maximum: '', verifiedOnly: false });
            setFilters({ category, cities: [], excludedCities: [], maximum: '', verifiedOnly: false, query: '' });
            handleReturnToMarketplace();
          }}
          onPostAd={() => handleOpenPostAd()}
        />
      )}

      {/* View 4: Home & Search Results View (Exact from Frame 1, 6 & 8) */}
      {viewState.view === 'home' && (
        <>
          {/* Black Friday Promo Banner with Search (Frame 6) */}
          {(catalogMode === 'vehicles' || catalogMode === 'fashion') && <section className="jiji-blackfriday-hero">
            <div className="wrap">
              <h1 className="hero-bf-title">Save big this Black Friday! Up to 70% off</h1>
              <div className="hero-search-inline">
                <select
                  value={draft.cities.length > 1 ? 'multiple' : draft.cities[0] || ''}
                  onChange={(e) => setDraft((current) => ({
                    ...current,
                    cities: e.target.value ? [e.target.value] : [],
                    excludedCities: e.target.value
                      ? current.excludedCities.filter((city) => city !== e.target.value)
                      : current.excludedCities
                  }))}
                >
                  <option value="">All Ghana</option>
                  {cities.map((c) => (
                    <option key={c} value={c}>{c}</option>
                  ))}
                </select>
                <input
                  type="search"
                  placeholder="I am looking for..."
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') {
                      submitSearch();
                    }
                  }}
                />
                <button
                  type="button"
                  className="btn-hero-search"
                  onClick={submitSearch}
                >
                  <svg viewBox="0 0 24 24" width="20" height="20" stroke="currentColor" strokeWidth="2.5" fill="none">
                    <circle cx="11" cy="11" r="8" />
                    <line x1="21" y1="21" x2="16.65" y2="16.65" />
                  </svg>
                </button>
              </div>
            </div>
          </section>}

          <main className="wrap jiji-main-layout">
            {/* Left Sidebar with Subcategories Flyout */}
            <SidebarWithFlyout
              activeCategory={catalogMode === 'fashion' ? 'Fashion' : filters.category}
              onSelectCategory={(val) => {
                setCatalogMode('all');
                setDraft({ ...draft, category: val });
                setFilters({ ...filters, category: val });
              }}
              draft={draft}
              setDraft={setDraft}
              apply={() => {
                setCatalogMode('all');
                setFilters({ ...filters, ...draft });
              }}
              reset={resetFilters}
              categoryRef={categoryRef}
            />

            <section className="jiji-results-section">
              {(catalogMode === 'vehicles' || catalogMode === 'fashion') && (
                <div className="home-action-pills-row">
                  {homeQuickPills.map((pill) => (
                    <button
                      key={pill.label}
                      type="button"
                      className="action-pill-btn"
                      style={{ backgroundColor: pill.bg, borderColor: pill.border, color: pill.color }}
                      onClick={() => handleOpenInfo(pill.view)}
                    >
                      <span className="action-pill-icon">{pill.icon}</span>
                      <span className="action-pill-label">{pill.label}</span>
                    </button>
                  ))}
                </div>
              )}

              {/* Optional Black Friday banner shown in Frame 8 */}
              {catalogMode === 'all' && filters.category === 'Fashion' && (
                <div className="save-big-banner-strip">
                  <img src={imagePath('18.jpg')} alt="Fashion collection" />
                </div>
              )}

              <div className="results-control-row">
                <div className="results-title-group">
                  <h2>{catalogMode !== 'all' || !filters.category || filters.category === 'Vehicles' ? 'Trending ads' : filters.category}</h2>
                  {improved && <span className="results-badge-count">{matches.length} ads</span>}
                  <div className="catalog-feed-switch" role="group" aria-label="Featured catalog">
                    <button
                      type="button"
                      className={catalogMode === 'vehicles' ? 'active' : ''}
                      aria-pressed={catalogMode === 'vehicles'}
                      onClick={() => selectCatalogMode('vehicles')}
                    >
                      Vehicles
                    </button>
                    <button
                      type="button"
                      className={catalogMode === 'fashion' ? 'active' : ''}
                      aria-pressed={catalogMode === 'fashion'}
                      onClick={() => selectCatalogMode('fashion')}
                    >
                      Fashion
                    </button>
                  </div>
                </div>

                <div className="results-filter-controls">
                  <details className="listing-filter-menu">
                    <summary>
                      More filters{filters.excludedCities.length ? ` (${filters.excludedCities.length})` : ''}
                    </summary>
                    <div className="listing-filter-popover">
                      <fieldset>
                        <legend>Exclude locations</legend>
                        <div className="toolbar-location-options">
                          {cities.map((city) => (
                            <label key={city} className="loc-checkbox-label">
                              <input
                                type="checkbox"
                                checked={filters.excludedCities.includes(city)}
                                onChange={(event) => updateExcludedCity(city, event.target.checked)}
                              />
                              <span>{city}</span>
                            </label>
                          ))}
                        </div>
                      </fieldset>
                      <label className="loc-checkbox-label toolbar-verified-filter">
                        <input
                          type="checkbox"
                          checked={filters.verifiedOnly}
                          onChange={(event) => updateVerifiedOnly(event.target.checked)}
                        />
                        <span>Demo-verified sellers only</span>
                      </label>
                      <p>Verification statuses are sample data, not identity checks.</p>
                    </div>
                  </details>
                  <label className="sort-dropdown-label">
                    <span>Sort:</span>
                    <select value={sort} onChange={(e) => setSort(e.target.value)}>
                      <option value="recent">Newest</option>
                      <option value="low">Lowest price</option>
                      <option value="high">Highest price</option>
                    </select>
                  </label>
                  <button type="button" className="btn-view-toggle active" title="Grid view">
                    ▦
                  </button>
                </div>
              </div>

              {/* Product Cards Grid */}
              <MasonryProductGrid items={matches} onOpen={handleOpenProduct} />
            </section>
          </main>
        </>
      )}

      {/* Modals from recording */}
      <SignInModal isOpen={signInOpen} onClose={() => setSignInOpen(false)} />
      <MessagesDrawer isOpen={messagesOpen} onClose={() => setMessagesOpen(false)} />

      <Footer />
    </div>
  );
}

createRoot(document.getElementById('root')).render(<App />);
