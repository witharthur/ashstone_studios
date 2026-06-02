import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import logoImage from "../Logotype.png";

const postsUrl = new URL("../data.json", import.meta.url).href;
const desktopBreakpointQuery = "(min-width: 1024px)";
const hideDistance = 200;
const scrollNoiseThreshold = 4;

const menuItems = [
  {
    label: "Demos",
    children: [
      { label: "Homepage" },
      { label: "Classic Blog" },
      { label: "Featured Posts" },
    ],
  },
  {
    label: "Post",
    children: [
      {
        label: "Post Header",
        children: [{ label: "Standard" }, { label: "Full Width" }],
      },
      {
        label: "Post Layout",
        children: [{ label: "Sidebar" }, { label: "No Sidebar" }],
      },
      {
        label: "Share Buttons",
        children: [{ label: "Fixed" }, { label: "Inline" }],
      },
      {
        label: "Gallery Post",
        children: [{ label: "Slider" }, { label: "Grid" }],
      },
      {
        label: "Video Post",
        children: [{ label: "YouTube" }, { label: "Vimeo" }],
      },
    ],
  },
  {
    label: "Features",
    children: [
      { label: "Typography" },
      { label: "Author Box" },
      { label: "Related Posts" },
    ],
  },
  {
    label: "Categories",
    children: [
      { label: "Lifestyle" },
      { label: "Style" },
      { label: "Travel" },
      { label: "Music" },
    ],
  },
  {
    label: "Shop",
    children: [
      { label: "Products" },
      { label: "Cart" },
      { label: "Checkout" },
    ],
  },
  { label: "Buy Now" },
];

function SvgIcon({
  children,
  size = 24,
  strokeWidth = 2,
  className = "",
  ...props
}) {
  return (
    <svg
      className={className}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      {...props}
    >
      {children}
    </svg>
  );
}

function ChevronDown({ size }) {
  return (
    <SvgIcon size={size}>
      <path d="m6 9 6 6 6-6" />
    </SvgIcon>
  );
}

function ChevronRight({ size }) {
  return (
    <SvgIcon size={size}>
      <path d="m9 18 6-6-6-6" />
    </SvgIcon>
  );
}

function MenuIcon({ size }) {
  return (
    <SvgIcon size={size}>
      <path d="M4 6h16" />
      <path d="M4 12h16" />
      <path d="M4 18h16" />
    </SvgIcon>
  );
}

function SearchIcon({ size }) {
  return (
    <SvgIcon size={size}>
      <circle cx="11" cy="11" r="7" />
      <path d="m20 20-4.35-4.35" />
    </SvgIcon>
  );
}

function XIcon({ size }) {
  return (
    <SvgIcon size={size}>
      <path d="M18 6 6 18" />
      <path d="m6 6 12 12" />
    </SvgIcon>
  );
}

function sanitizeText(value) {
  return String(value ?? "")
    .replace(/\u00e2\u20ac\u00a6/g, "...")
    .replace(/\u00e2\u20ac\u2122/g, "'");
}

function createPostId(title, index) {
  return `${index}-${String(title)
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "")}`;
}

function normalizePost(post, index) {
  return {
    id: createPostId(post.title, index),
    title: sanitizeText(post.title),
    description: sanitizeText(post.text),
    category: sanitizeText(post.tags),
    author: sanitizeText(post.autor || post.author),
    image: post.img,
    image2x: post.img_2x,
    date: sanitizeText(post.date),
    views: sanitizeText(post.views),
  };
}

function DesktopMenu({ menuRef, isHidden }) {
  return (
    <nav
      ref={menuRef}
      className={`desktop-menu${isHidden ? " is-hidden" : ""}`}
      aria-label="Primary navigation"
    >
      <div className="desktop-menu__inner">
        <ul className="desktop-menu__list">
          {menuItems.map((item) => (
            <DesktopMenuItem item={item} key={item.label} />
          ))}
        </ul>
      </div>
    </nav>
  );
}

function LogoLink({ className = "", onClick }) {
  return (
    <a
      className={`logo${className ? ` ${className}` : ""}`}
      href="#top"
      aria-label="Logotype home"
      onClick={onClick}
    >
      <img src={logoImage} alt="LOGOTYPE" />
    </a>
  );
}

function DesktopMenuItem({ item }) {
  const hasChildren = Boolean(item.children?.length);

  return (
    <li className={`desktop-menu__item${hasChildren ? " has-submenu" : ""}`}>
      <a className="desktop-menu__link" href="#posts">
        <span>{item.label}</span>
        {hasChildren && <ChevronDown aria-hidden="true" size={14} />}
      </a>
      {hasChildren && (
        <ul className="submenu" aria-label={`${item.label} submenu`}>
          {item.children.map((child) => (
            <li
              className={`submenu__item${
                child.children?.length ? " has-submenu" : ""
              }`}
              key={child.label}
            >
              <a className="submenu__link" href="#posts">
                <span>{child.label}</span>
                {child.children?.length && (
                  <ChevronRight aria-hidden="true" size={14} />
                )}
              </a>
              {child.children?.length && (
                <ul className="submenu submenu--nested">
                  {child.children.map((nestedItem) => (
                    <li className="submenu__item" key={nestedItem.label}>
                      <a className="submenu__link" href="#posts">
                        {nestedItem.label}
                      </a>
                    </li>
                  ))}
                </ul>
              )}
            </li>
          ))}
        </ul>
      )}
    </li>
  );
}

function MobileMenu({ isOpen, onClose }) {
  return (
    <div
      className={`mobile-menu${isOpen ? " is-open" : ""}`}
      aria-hidden={!isOpen}
    >
      <button
        className="mobile-menu__overlay"
        type="button"
        aria-label="Close mobile menu"
        onClick={onClose}
      />
      <aside
        id="mobile-menu"
        className="mobile-menu__drawer"
        role="dialog"
        aria-modal="true"
        aria-label="Mobile navigation"
      >
        <div className="mobile-menu__top">
          <LogoLink className="logo--drawer" onClick={onClose} />
          <button
            className="icon-button"
            type="button"
            aria-label="Close menu"
            onClick={onClose}
          >
            <XIcon size={22} />
          </button>
        </div>
        <nav aria-label="Mobile primary navigation">
          <ul className="mobile-menu__list">
            {menuItems.map((item) => (
              <MobileMenuItem item={item} key={item.label} onClose={onClose} />
            ))}
          </ul>
        </nav>
      </aside>
    </div>
  );
}

function MobileMenuItem({ item, onClose }) {
  if (!item.children?.length) {
    return (
      <li className="mobile-menu__item">
        <a href="#posts" onClick={onClose}>
          {item.label}
        </a>
      </li>
    );
  }

  return (
    <li className="mobile-menu__item">
      <details>
        <summary>
          <span>{item.label}</span>
          <ChevronDown aria-hidden="true" size={16} />
        </summary>
        <ul className="mobile-submenu">
          {item.children.map((child) => (
            <li key={child.label}>
              <a href="#posts" onClick={onClose}>
                {child.label}
              </a>
              {child.children?.length && (
                <ul className="mobile-submenu mobile-submenu--nested">
                  {child.children.map((nestedItem) => (
                    <li key={nestedItem.label}>
                      <a href="#posts" onClick={onClose}>
                        {nestedItem.label}
                      </a>
                    </li>
                  ))}
                </ul>
              )}
            </li>
          ))}
        </ul>
      </details>
    </li>
  );
}

function Header({
  menuRef,
  isDesktopMenuHidden,
  isMobileMenuOpen,
  isSearchOpen,
  searchInputRef,
  searchQuery,
  onOpenMobileMenu,
  onOpenSearch,
  onCloseSearch,
  onSearchChange,
}) {
  return (
    <header className="site-header" id="top">
      <div
        className={`site-header__top${isSearchOpen ? " is-search-open" : ""}`}
      >
        <button
          className="icon-button site-header__hamburger"
          type="button"
          aria-label="Open menu"
          aria-controls="mobile-menu"
          aria-expanded={isMobileMenuOpen}
          onClick={onOpenMobileMenu}
        >
          <MenuIcon size={24} />
        </button>
        <LogoLink />
        <div className={`header-search${isSearchOpen ? " is-open" : ""}`}>
          <form
            className="header-search__form"
            role="search"
            onSubmit={(event) => event.preventDefault()}
          >
            <label className="sr-only" htmlFor="header-post-search">
              Search posts
            </label>
            <input
              ref={searchInputRef}
              id="header-post-search"
              type="search"
              value={searchQuery}
              placeholder="Search posts"
              tabIndex={isSearchOpen ? 0 : -1}
              onChange={(event) => onSearchChange(event.target.value)}
            />
          </form>
          <button
            className="icon-button header-search__open"
            type="button"
            aria-label="Open search"
            aria-controls="header-post-search"
            aria-expanded={isSearchOpen}
            onClick={onOpenSearch}
          >
            <SearchIcon size={19} />
          </button>
          <button
            className="icon-button header-search__close"
            type="button"
            aria-label="Close search"
            tabIndex={isSearchOpen ? 0 : -1}
            onClick={onCloseSearch}
          >
            <XIcon size={20} />
          </button>
        </div>
      </div>
      <DesktopMenu menuRef={menuRef} isHidden={isDesktopMenuHidden} />
    </header>
  );
}

function PostsGrid({ posts, isLoading, onPostSelect }) {
  if (isLoading) {
    return (
      <div className="posts-grid" aria-label="Loading posts">
        {Array.from({ length: 6 }).map((_, index) => (
          <article className="post-card post-card--loading" key={index}>
            <div className="post-card__image skeleton" />
            <div className="skeleton skeleton--tag" />
            <div className="skeleton skeleton--title" />
            <div className="skeleton skeleton--meta" />
            <div className="skeleton skeleton--text" />
          </article>
        ))}
      </div>
    );
  }

  return (
    <div className="posts-grid">
      {posts.map((post) => (
        <PostCard post={post} key={post.id} onSelect={onPostSelect} />
      ))}
    </div>
  );
}

function PostCard({ post, onSelect }) {
  const openPost = () => onSelect(post);

  const handleKeyDown = (event) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      openPost();
    }
  };

  return (
    <article
      className="post-card"
      role="button"
      tabIndex={0}
      aria-label={`Open post details for ${post.title}`}
      onClick={openPost}
      onKeyDown={handleKeyDown}
    >
      <div className="post-card__image">
        <img
          src={post.image}
          srcSet={`${post.image} 1x, ${post.image2x} 2x`}
          alt={`${post.title} cover`}
          loading="lazy"
        />
      </div>
      <p className="post-card__category">{post.category}</p>
      <h2>{post.title}</h2>
      <p className="post-card__meta">
        <strong>{post.author}</strong>
        <span>{post.date}</span>
        <span>{post.views} Views</span>
      </p>
      <p className="post-card__description">{post.description}</p>
    </article>
  );
}

function EmptyState({ searchQuery }) {
  if (searchQuery.trim()) {
    return (
      <div className="empty-state" role="status">
        <h2>No posts found</h2>
        <p>No posts match &quot;{searchQuery}&quot;. Try another search.</p>
      </div>
    );
  }

  return (
    <div className="empty-state" role="status">
      <h2>No posts available</h2>
      <p>Posts are not available at the moment.</p>
    </div>
  );
}

function ErrorState({ message, onRetry }) {
  return (
    <div className="empty-state empty-state--error" role="alert">
      <h2>Posts could not be loaded</h2>
      <p>{message}</p>
      <button className="primary-button" type="button" onClick={onRetry}>
        Try again
      </button>
    </div>
  );
}

function PostModal({ post, onClose }) {
  if (!post) {
    return null;
  }

  return (
    <div className="modal" role="presentation" onMouseDown={onClose}>
      <div
        className="modal__content"
        role="dialog"
        aria-modal="true"
        aria-labelledby="post-modal-title"
        aria-describedby="post-modal-description"
        onMouseDown={(event) => event.stopPropagation()}
      >
        <p className="post-card__category">{post.category}</p>
        <h2 id="post-modal-title">{post.title}</h2>
        <p className="post-card__meta modal__meta">
          <strong>{post.author}</strong>
          <span>{post.date}</span>
          <span>{post.views} Views</span>
        </p>
        <p id="post-modal-description" className="modal__description">
          {post.description}
        </p>
        <button className="primary-button" type="button" onClick={onClose}>
          Закрыть
        </button>
      </div>
    </div>
  );
}

export default function App() {
  const [posts, setPosts] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");
  const [searchQuery, setSearchQuery] = useState("");
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [activePost, setActivePost] = useState(null);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isDesktopMenuHidden, setIsDesktopMenuHidden] = useState(false);

  const menuRef = useRef(null);
  const searchInputRef = useRef(null);
  const lastScrollYRef = useRef(0);
  const scrollDirectionRef = useRef("up");
  const downStartYRef = useRef(0);
  const hiddenMenuRef = useRef(false);

  const loadPosts = useCallback(() => {
    const controller = new AbortController();

    setIsLoading(true);
    setError("");

    fetch(postsUrl, { signal: controller.signal })
      .then((response) => {
        if (!response.ok) {
          throw new Error(`Request failed with status ${response.status}`);
        }

        return response.json();
      })
      .then((data) => {
        if (!Array.isArray(data)) {
          throw new Error("The posts response is not a list.");
        }

        setPosts(data.map(normalizePost));
      })
      .catch((requestError) => {
        if (requestError.name !== "AbortError") {
          setError(requestError.message || "Unexpected loading error.");
        }
      })
      .finally(() => {
        if (!controller.signal.aborted) {
          setIsLoading(false);
        }
      });

    return () => controller.abort();
  }, []);

  useEffect(() => loadPosts(), [loadPosts]);

  useEffect(() => {
    const setMenuHidden = (nextValue) => {
      if (hiddenMenuRef.current !== nextValue) {
        hiddenMenuRef.current = nextValue;
        setIsDesktopMenuHidden(nextValue);
      }
    };

    const handleScroll = () => {
      const currentY = Math.max(window.scrollY, 0);
      const distance = currentY - lastScrollYRef.current;

      if (Math.abs(distance) < scrollNoiseThreshold) {
        return;
      }

      const menuTop = menuRef.current?.offsetTop ?? 0;

      if (currentY <= menuTop) {
        scrollDirectionRef.current = "up";
        downStartYRef.current = currentY;
        lastScrollYRef.current = currentY;
        setMenuHidden(false);
        return;
      }

      if (distance > 0) {
        if (scrollDirectionRef.current !== "down") {
          scrollDirectionRef.current = "down";
          downStartYRef.current = lastScrollYRef.current;
        }

        if (currentY - Math.max(downStartYRef.current, menuTop) >= hideDistance) {
          setMenuHidden(true);
        }
      } else {
        scrollDirectionRef.current = "up";
        downStartYRef.current = currentY;
        setMenuHidden(false);
      }

      lastScrollYRef.current = currentY;
    };

    const handleResize = () => {
      if (!window.matchMedia(desktopBreakpointQuery).matches) {
        setMenuHidden(false);
      }

      lastScrollYRef.current = Math.max(window.scrollY, 0);
      downStartYRef.current = lastScrollYRef.current;
    };

    lastScrollYRef.current = Math.max(window.scrollY, 0);
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  useEffect(() => {
    const handleResize = () => {
      if (window.matchMedia(desktopBreakpointQuery).matches) {
        setIsMobileMenuOpen(false);
      }
    };

    handleResize();
    window.addEventListener("resize", handleResize);

    return () => window.removeEventListener("resize", handleResize);
  }, []);

  useEffect(() => {
    const shouldLockScroll = isMobileMenuOpen || Boolean(activePost);
    document.body.classList.toggle("is-scroll-locked", shouldLockScroll);

    return () => document.body.classList.remove("is-scroll-locked");
  }, [activePost, isMobileMenuOpen]);

  useEffect(() => {
    const handleEscape = (event) => {
      if (event.key === "Escape") {
        setActivePost(null);
        setIsMobileMenuOpen(false);
        setIsSearchOpen(false);
        setSearchQuery("");
      }
    };

    window.addEventListener("keydown", handleEscape);

    return () => window.removeEventListener("keydown", handleEscape);
  }, []);

  useEffect(() => {
    if (isSearchOpen) {
      searchInputRef.current?.focus();
    }
  }, [isSearchOpen]);

  const filteredPosts = useMemo(() => {
    const normalizedQuery = searchQuery.trim().toLowerCase();

    if (!normalizedQuery) {
      return posts;
    }

    return posts.filter((post) =>
      `${post.title} ${post.description}`.toLowerCase().includes(normalizedQuery),
    );
  }, [posts, searchQuery]);

  const closeMobileMenu = () => setIsMobileMenuOpen(false);
  const closeSearch = () => {
    setIsSearchOpen(false);
    setSearchQuery("");
  };

  return (
    <>
      <Header
        menuRef={menuRef}
        isDesktopMenuHidden={isDesktopMenuHidden}
        isMobileMenuOpen={isMobileMenuOpen}
        isSearchOpen={isSearchOpen}
        searchInputRef={searchInputRef}
        searchQuery={searchQuery}
        onOpenMobileMenu={() => setIsMobileMenuOpen(true)}
        onOpenSearch={() => setIsSearchOpen(true)}
        onCloseSearch={closeSearch}
        onSearchChange={setSearchQuery}
      />
      <MobileMenu isOpen={isMobileMenuOpen} onClose={closeMobileMenu} />
      <main className="posts-section" id="posts">
        <div className="container">
          {error ? (
            <ErrorState message={error} onRetry={loadPosts} />
          ) : filteredPosts.length || isLoading ? (
            <PostsGrid
              posts={filteredPosts}
              isLoading={isLoading}
              onPostSelect={setActivePost}
            />
          ) : (
            <EmptyState searchQuery={searchQuery} />
          )}
        </div>
      </main>
      <PostModal post={activePost} onClose={() => setActivePost(null)} />
    </>
  );
}
