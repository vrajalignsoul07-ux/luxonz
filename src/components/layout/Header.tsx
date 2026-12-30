"use client";

import { shoppingKey } from "@/lib/shoppingStorage";
import { slug } from "@/lib/collections";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import {
  ALL_COUNTRIES_SORTED,
  POPULAR_CURRENCIES,
  WORLD_CURRENCIES,
} from "@/config/currencies.config";
import { MEGA_MENUS, PRIMARY_NAV_ITEMS } from "@/config/navigation.config";
import { ASSETS } from "@/constants/assets";
import { ROUTES } from "@/constants/routes";
import {
  contactPopoverContent,
  headerContent,
  mobileDrawerContent,
  regionModalContent,
} from "@/content";
import type { MegaMenuKey } from "@/types/landing.types";
import {
  CalendarIcon,
  CartIcon,
  ChevronDownIcon,
  ChevronRightIcon,
  CloseIcon,
  ColoredDiamondIcon,
  CurrencyFlagIcon,
  DiamondLineIcon,
  DiamondShapeIcon,
  GlobeIcon,
  MailIcon,
  MenuIcon,
  PhoneIcon,
  ProfileIcon,
  SearchIcon,
  WhatsAppIcon,
  WishlistIcon,
} from "./HeaderIcons";
import { useWishlist } from "@/lib/wishlist";
import AuthModal from "@/components/auth/AuthModal";
import { useAuth } from "@/hooks/useAuth";
import MegaMenuPanel from "./MegaMenuPanel";
import { useRouter } from "next/navigation";
import SearchOverlay, { SearchPredictions } from "./SearchOverlay";

export default function Header() {
  const { user } = useAuth();
  const [activeMegaMenu, setActiveMegaMenu] = useState<MegaMenuKey | null>(null);
  const [contactOpen, setContactOpen] = useState(false);
  const [languageOpen, setLanguageOpen] = useState(false);
  const [currencyOpen, setCurrencyOpen] = useState(false);
  const [regionModalOpen, setRegionModalOpen] = useState(false);
  const router = useRouter();
  const [searchOpen, setSearchOpen] = useState(false);
  const [predicting, setPredicting] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [authModalOpen, setAuthModalOpen] = useState(false);

  const [selectedCountry, setSelectedCountry] = useState("india");
  const [selectedLanguage, setSelectedLanguage] = useState("en");
  const [currencySearch, setCurrencySearch] = useState("");
  const [appliedCurrency, setAppliedCurrency] = useState<string>(
    headerContent.defaultCurrency
  );
  const [appliedLanguageLabel, setAppliedLanguageLabel] = useState<string>(
    headerContent.defaultLanguage
  );
  const [cartCount, setCartCount] = useState(0);
  const { count: wishlistCount } = useWishlist();

  const selectedCurrencyMeta =
    WORLD_CURRENCIES.find((item) => item.value === selectedCountry) ??
    WORLD_CURRENCIES[0];
  const currencyQuery = currencySearch.trim().toLowerCase();
  const matchesQuery = (item: (typeof WORLD_CURRENCIES)[number]) =>
    item.country.toLowerCase().includes(currencyQuery) ||
    item.currency.toLowerCase().includes(currencyQuery) ||
    item.symbol.toLowerCase().includes(currencyQuery);
  const filteredPopular = currencyQuery
    ? POPULAR_CURRENCIES.filter(matchesQuery)
    : POPULAR_CURRENCIES;
  const filteredAllCountries = currencyQuery
    ? ALL_COUNTRIES_SORTED.filter(matchesQuery)
    : ALL_COUNTRIES_SORTED;

  const contactRef = useRef<HTMLDivElement>(null);
  const languageRef = useRef<HTMLDivElement>(null);
  const currencyRef = useRef<HTMLDivElement>(null);
  const searchInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    function syncCart() {
      try {
        const items = JSON.parse(window.localStorage.getItem(shoppingKey("luxonz-cart")) ?? "[]") as { quantity?: number }[];
        setCartCount(items.reduce((total, item) => total + (item.quantity ?? 1), 0));
      } catch {
        setCartCount(0);
      }
    }
    syncCart();
    window.addEventListener("luxonz:cart-updated", syncCart);
    window.addEventListener("luxonz:auth-updated", syncCart);
    window.addEventListener("storage", syncCart);
    return () => {
      window.removeEventListener("luxonz:cart-updated", syncCart);
      window.removeEventListener("luxonz:auth-updated", syncCart);
      window.removeEventListener("storage", syncCart);
    };
  }, []);

  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setActiveMegaMenu(null);
        setContactOpen(false);
        setLanguageOpen(false);
        setCurrencyOpen(false);
        setRegionModalOpen(false);
        setSearchOpen(false);
        setMobileMenuOpen(false);
      }
    }

    function handleClickOutside(event: MouseEvent) {
      const target = event.target as Node;
      if (contactRef.current && !contactRef.current.contains(target)) {
        setContactOpen(false);
      }
      if (languageRef.current && !languageRef.current.contains(target)) {
        setLanguageOpen(false);
      }
      if (currencyRef.current && !currencyRef.current.contains(target)) {
        setCurrencyOpen(false);
      }
    }

    document.addEventListener("keydown", handleKeyDown);
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  useEffect(() => {
    if (searchOpen) {
      searchInputRef.current?.focus();
    }
  }, [searchOpen]);

  useEffect(() => {
    if (mobileMenuOpen || regionModalOpen || searchOpen || authModalOpen) {
      document.body.style.overflow = "hidden";
      return () => {
        document.body.style.overflow = "";
      };
    }
    return undefined;
  }, [mobileMenuOpen, regionModalOpen, searchOpen, authModalOpen]);

  function openMobileRegion() {
    setMobileMenuOpen(false);
    setRegionModalOpen(true);
  }

  function handleApplyRegion() {
    setAppliedCurrency(
      regionModalContent.currencyByCountry[selectedCountry] ?? headerContent.defaultCurrency
    );
    setAppliedLanguageLabel(
      regionModalContent.languageLabelByValue[selectedLanguage] ?? headerContent.defaultLanguage
    );
    setRegionModalOpen(false);
  }

  function closeAllMenus() {
    setPredicting(false);
    setActiveMegaMenu(null);
    setContactOpen(false);
    setMobileMenuOpen(false);
    setSearchOpen(false);
  }

  return (
    <>
      <div aria-hidden="true" style={{ height: "var(--announcement-height)" }} className="shrink-0" />

      {/* Sticky White Luxumoon Two-Row Header */}
      <header
        onMouseLeave={() => setActiveMegaMenu(null)}
        className="sticky top-[var(--announcement-height)] z-50 w-full bg-surface"
      >
        {/* Mobile & Tablet Single-Row Header (58px mobile, 72px tablet matching Luxumoon) */}
        <div className="grid h-[58px] w-full grid-cols-[1fr_auto_1fr] items-center px-4 md:h-[72px] md:px-6 lg:hidden">
          <div className="flex items-center">
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label={mobileMenuOpen ? headerContent.closeMenu : headerContent.openMenu}
              aria-expanded={mobileMenuOpen}
              className="-ml-1.5 inline-flex h-10 w-10 items-center justify-center text-dark transition-transform duration-200 active:scale-95"
            >
              {mobileMenuOpen ? (
                <CloseIcon className="h-5 w-5 md:h-6 md:w-6" />
              ) : (
                <MenuIcon className="h-5 w-5 md:h-6 md:w-6" />
              )}
            </button>
          </div>

          <Link
            href={ROUTES.home}
            onClick={closeAllMenus}
            className="relative inline-flex shrink-0 items-center justify-center p-1 sm:p-[7.5px]"
          >
            <Image
              src={ASSETS.BRAND.LOGO_DARK}
              alt={headerContent.brand}
              width={600}
              height={104}
              priority
              className="h-auto w-[112px] max-w-[112px] md:w-[220px] md:max-w-[220px]"
            />
          </Link>

          <div className="flex items-center justify-end gap-0.5 md:gap-1.5">
            <button
              type="button"
              onClick={() => {
                closeAllMenus();
                setSearchOpen(true);
              }}
              aria-label={headerContent.search}
              className="hidden h-9 w-9 cursor-pointer items-center justify-center text-dark md:inline-flex md:h-10 md:w-10"
            >
              <SearchIcon className="h-[22px] w-[22px]" />
            </button>
            <Link
              href="/cart"
              onClick={closeAllMenus}
              aria-label={headerContent.cart}
              className="inline-flex h-9 w-9 items-center justify-center text-dark"
            >
              <span className="relative"><CartIcon className="h-[19px] w-[19px]" />{cartCount > 0 && <span className="absolute -top-2 -right-2 grid min-w-4 place-items-center rounded-full bg-[#101b3f] px-1 text-[10px] leading-4 text-white">{cartCount}</span>}</span>
            </Link>
            <Link
              href={ROUTES.wishlist}
              onClick={closeAllMenus}
              aria-label={headerContent.wishlist}
              className="inline-flex h-9 w-9 items-center justify-center text-dark"
            >
              <span className="relative"><WishlistIcon className="h-[19px] w-[19px]" />{wishlistCount > 0 && <span className="absolute -top-2 -right-2 grid min-w-4 place-items-center rounded-full bg-[#101b3f] px-1 text-[10px] leading-4 text-white">{wishlistCount}</span>}</span>
            </Link>
            <button
              type="button"
              onClick={() => {
                closeAllMenus();
                if (user) router.push("/profile");
                else setAuthModalOpen(true);
              }}
              aria-label={headerContent.profile}
              className="-mr-1.5 inline-flex h-9 w-9 cursor-pointer items-center justify-center text-dark"
            >
              <ProfileIcon className="h-[19px] w-[19px]" />
            </button>
          </div>
        </div>

        {/* Desktop 2-Row Container (exact Luxumoon screenshot structure: 90px + 56px = 146px) */}
        <div className="mx-auto hidden w-full max-w-[1600px] px-8 lg:block xl:px-[50px]">
          {/* Row 1: Left Diamond+Contact | Center Wordmark | Right Icons + Language/Currency Pills */}
          <div
            onMouseEnter={() => setActiveMegaMenu(null)}
            className="grid h-[90px] grid-cols-[1fr_auto_1fr] items-center border-b border-dark-20"
          >
            {/* Left Utility: Diamond Icon + CONTACT US */}
            <div className="relative flex items-center" ref={contactRef}>
              <Link
                href={ROUTES.contact}
                onClick={closeAllMenus}
                className="group inline-flex items-center gap-2.5 font-[family-name:var(--font-afacad)] text-[15px] font-normal uppercase leading-[27px] tracking-[0.6px] text-dark transition-colors hover:text-dark-70"
              >
                <DiamondLineIcon className="h-7 w-7 text-dark transition-transform duration-300 group-hover:scale-110" />
                <span>{headerContent.contactUs}</span>
              </Link>

              {contactOpen && (
                <div
                  role="menu"
                  aria-label={contactPopoverContent.title}
                  className="animate-mega-menu absolute left-0 top-full z-[60] mt-5 w-[320px] border border-dark-20 bg-surface p-6 text-dark shadow-[0_24px_48px_-20px_rgba(11,25,62,0.22)]"
                >
                  <div className="mb-4 flex items-center justify-between border-b border-dark-20 pb-3">
                    <h3 className="font-serif text-lg text-dark">
                      {contactPopoverContent.title}
                    </h3>
                    <button
                      type="button"
                      onClick={() => setContactOpen(false)}
                      aria-label={headerContent.close}
                      className="p-1 text-dark-60 transition-colors hover:text-dark"
                    >
                      <CloseIcon className="h-4 w-4" />
                    </button>
                  </div>

                  <div className="space-y-4">
                    {contactPopoverContent.channels.map((channel) => {
                      const isWhatsapp = channel.id === "whatsapp";
                      return (
                        <div
                          key={channel.id}
                          className="border-b border-dark-20 pb-4 last:border-b-0 last:pb-0"
                        >
                          <div className="flex items-start gap-3">
                            <span
                              className={`mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full ${
                                isWhatsapp
                                  ? "whatsapp-gradient text-surface"
                                  : "bg-cream text-dark"
                              }`}
                            >
                              {channel.id === "call" && <PhoneIcon className="h-4 w-4" />}
                              {channel.id === "email" && <MailIcon className="h-4 w-4" />}
                              {isWhatsapp && <WhatsAppIcon className="h-4 w-4" />}
                            </span>
                            <div className="min-w-0 flex-1">
                              <p className="text-sm font-semibold text-dark">{channel.title}</p>
                              <p className="text-xs text-dark-60">{channel.subtitle}</p>
                              <a
                                href={channel.href}
                                target={channel.external ? "_blank" : undefined}
                                rel={channel.external ? "noopener noreferrer" : undefined}
                                className={`mt-1.5 inline-flex items-center gap-1 text-xs font-medium transition-colors ${
                                  isWhatsapp
                                    ? "text-whatsapp-dark hover:text-whatsapp"
                                    : "text-dark hover:text-dark-70"
                                }`}
                              >
                                <span className="truncate">{channel.actionLabel}</span>
                                <ChevronRightIcon className="h-3.5 w-3.5 shrink-0" />
                              </a>
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>

                  <p className="mt-4 border-t border-dark-20 pt-3 text-xs text-dark-70">
                    {contactPopoverContent.footerPrefix}
                    <Link
                      href={ROUTES.contact}
                      onClick={() => setContactOpen(false)}
                      className="font-medium text-dark underline underline-offset-4 hover:text-dark-70"
                    >
                      {contactPopoverContent.footerLinkLabel}
                    </Link>
                  </p>
                </div>
              )}
            </div>

            {/* Centre wordmark with a soft backdrop over the snowbank */}
            <div className="relative flex h-full w-[410px] items-center justify-center">
              <div className="pointer-events-none absolute bottom-0 left-1/2 h-full w-[500px] -translate-x-1/2 xl:w-[clamp(500px,calc(125vw-1100px),760px)]">
                <Image
                  src={ASSETS.BRAND.LOGO_SNOWBANK}
                  alt=""
                  fill
                  priority
                  sizes="(min-width: 1280px) 760px, 500px"
                  aria-hidden="true"
                  className="select-none object-contain object-bottom mix-blend-multiply"
                />
              </div>
              <Link
                href={ROUTES.home}
                onClick={closeAllMenus}
                aria-label={headerContent.brand}
                className="relative z-10 inline-flex shrink-0 items-center justify-center px-[7.5px] py-[15px]"
              >
                <Image
                  src={ASSETS.BRAND.LOGO_BACKDROP}
                  alt=""
                  fill
                  unoptimized
                  className="pointer-events-none select-none"
                />
                <Image
                  src={ASSETS.BRAND.LOGO_DARK}
                  alt={headerContent.brand}
                  width={600}
                  height={104}
                  priority
                  className="relative h-auto w-[290px] max-w-full"
                />
              </Link>
            </div>

            {/* Right: 4 Thin-Stroke Icons + 2 Rounded-Pill Selectors */}
            <div className="flex items-center justify-end gap-0.5">
              <button
                type="button"
                onClick={() => setSearchOpen(true)}
                aria-label={headerContent.search}
                className="inline-flex h-10 w-10 items-center justify-center text-dark transition-all duration-200 hover:scale-110 hover:text-dark-70"
              >
                <SearchIcon className="h-[20px] w-[20px]" />
              </button>
              <Link
                href="/cart"
                onClick={closeAllMenus}
                aria-label={headerContent.cart}
                className="inline-flex h-10 w-10 items-center justify-center text-dark transition-all duration-200 hover:scale-110 hover:text-dark-70"
              >
                <span className="relative"><CartIcon className="h-[20px] w-[20px]" />{cartCount > 0 && <span className="absolute -top-2 -right-2 grid min-w-4 place-items-center rounded-full bg-[#101b3f] px-1 text-[10px] leading-4 text-white">{cartCount}</span>}</span>
              </Link>
              <Link
                href={ROUTES.wishlist}
                onClick={closeAllMenus}
                aria-label={headerContent.wishlist}
                className="inline-flex h-10 w-10 items-center justify-center text-dark transition-all duration-200 hover:scale-110 hover:text-dark-70"
              >
                <span className="relative"><WishlistIcon className="h-[20px] w-[20px]" />{wishlistCount > 0 && <span className="absolute -top-2 -right-2 grid min-w-4 place-items-center rounded-full bg-[#101b3f] px-1 text-[10px] leading-4 text-white">{wishlistCount}</span>}</span>
              </Link>
              <button
                type="button"
                onClick={() => {
                  closeAllMenus();
                  if (user) router.push("/profile");
                else setAuthModalOpen(true);
                }}
                aria-label={headerContent.profile}
                className="inline-flex h-10 w-10 cursor-pointer items-center justify-center text-dark transition-all duration-200 hover:scale-110 hover:text-dark-70"
              >
                <ProfileIcon className="h-[20px] w-[20px]" />
              </button>

              <div className="ml-2 flex items-center gap-[10px]">
                {/* Language Dropdown Pill (exact Luxumoon measured styles) */}
                <div className="relative" ref={languageRef}>
                  <button
                    type="button"
                    aria-haspopup="menu"
                    aria-expanded={languageOpen}
                    onClick={() => {
                      setLanguageOpen((prev) => !prev);
                      setCurrencyOpen(false);
                    }}
                    className="inline-flex h-[30px] cursor-pointer items-center gap-3 rounded-[10px] border-0 bg-surface px-[12px] text-[12px] font-normal leading-none text-ink shadow-[0_1px_6.7px_rgba(0,0,0,0.15)] transition-shadow hover:shadow-[0_2px_9px_rgba(0,0,0,0.2)]"
                  >
                    <GlobeIcon className="h-[15px] w-[15px] text-dark-70" />
                    <span>{appliedLanguageLabel}</span>
                    <ChevronDownIcon
                      className={`h-2.5 w-2.5 text-ink transition-transform duration-200 ${
                        languageOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>

                  {languageOpen && (
                    <div
                      role="menu"
                      aria-label={regionModalContent.languageLabel}
                      className="animate-mega-menu absolute right-0 top-full z-[60] mt-2.5 min-w-[152px] overflow-hidden rounded-xl border border-dark-20 bg-surface py-1.5 shadow-[0_18px_38px_-16px_rgba(11,25,62,0.22)]"
                    >
                      {regionModalContent.languages.map((lang) => {
                        const isActive = selectedLanguage === lang.value;
                        return (
                          <button
                            key={lang.value}
                            type="button"
                            role="menuitem"
                            onClick={() => {
                              setSelectedLanguage(lang.value);
                              setAppliedLanguageLabel(lang.label);
                              setLanguageOpen(false);
                            }}
                            className={`flex w-full cursor-pointer items-center justify-between px-4 py-2 text-left text-[13px] transition-colors hover:bg-cream ${
                              isActive
                                ? "bg-cream/70 font-semibold text-burgundy"
                                : "font-normal text-dark"
                            }`}
                          >
                            <span>{lang.label}</span>
                            {isActive && (
                              <span aria-hidden="true" className="text-[11px] text-burgundy">
                                ✓
                              </span>
                            )}
                          </button>
                        );
                      })}
                    </div>
                  )}
                </div>

                {/* Currency / Country Flag Dropdown Pill (exact Luxumoon measured styles) */}
                <div className="relative" ref={currencyRef}>
                  <button
                    type="button"
                    aria-haspopup="menu"
                    aria-expanded={currencyOpen}
                    onClick={() => {
                      setCurrencyOpen((prev) => !prev);
                      setCurrencySearch("");
                      setLanguageOpen(false);
                    }}
                    className="inline-flex h-[30px] cursor-pointer items-center gap-1.5 rounded-[10px] border-0 bg-surface px-[12px] text-[12px] font-normal uppercase leading-none text-ink shadow-[0_1px_6.7px_rgba(0,0,0,0.15)] transition-shadow hover:shadow-[0_2px_9px_rgba(0,0,0,0.2)]"
                  >
                    <CurrencyFlagIcon
                      currency={appliedCurrency}
                      iso2={selectedCurrencyMeta?.iso2}
                      className="h-[11px] w-[16px] rounded-full"
                    />
                    <span className="pr-1">{appliedCurrency}</span>
                    <ChevronDownIcon
                      className={`h-2.5 w-2.5 text-ink transition-transform duration-200 ${
                        currencyOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>

                  {currencyOpen && (
                    <div
                      role="menu"
                      aria-label={regionModalContent.countryLabel}
                      className="animate-mega-menu absolute right-0 top-full z-[60] mt-2.5 w-[312px] overflow-hidden rounded-2xl border border-dark-20/70 bg-surface shadow-[0_20px_44px_-16px_rgba(11,25,62,0.22)]"
                    >
                      {/* Cream Rounded Pill Search Input with Right Magnifying Glass */}
                      <div className="border-b border-dark-20/40 p-3">
                        <label className="flex h-[42px] items-center justify-between gap-2 rounded-full border border-gold/25 bg-cream px-4 focus-within:border-gold">
                          <input
                            type="search"
                            value={currencySearch}
                            onChange={(event) => setCurrencySearch(event.target.value)}
                            placeholder="Search"
                            className="w-full bg-transparent text-[14px] text-dark placeholder:text-dark-60 focus:outline-none"
                          />
                          <SearchIcon className="h-4 w-4 shrink-0 text-dark-70" />
                        </label>
                      </div>

                      <div className="max-h-[380px] overflow-y-auto pb-2">
                        {filteredPopular.length === 0 && filteredAllCountries.length === 0 ? (
                          <p className="px-4 py-6 text-center text-xs text-dark-60">
                            No country or currency found
                          </p>
                        ) : (
                          <>
                            {/* POPULAR Section */}
                            {filteredPopular.length > 0 && (
                              <div>
                                <p className="px-4 pb-1.5 pt-3 text-[10.5px] font-semibold uppercase tracking-[0.16em] text-gold">
                                  Popular
                                </p>
                                {filteredPopular.map((item) => {
                                  const isActive = selectedCountry === item.value;
                                  return (
                                    <button
                                      key={`pop-${item.value}`}
                                      type="button"
                                      role="menuitem"
                                      onClick={() => {
                                        setSelectedCountry(item.value);
                                        setAppliedCurrency(item.currency);
                                        setCurrencyOpen(false);
                                        setCurrencySearch("");
                                      }}
                                      className={`flex w-full cursor-pointer items-center gap-3 px-4 py-2.5 text-left transition-colors hover:bg-cream ${
                                        isActive
                                          ? "bg-cream text-dark"
                                          : "text-dark"
                                      }`}
                                    >
                                      <span
                                        aria-hidden="true"
                                        className="w-3.5 shrink-0 text-xs text-dark"
                                      >
                                        {isActive ? "✓" : ""}
                                      </span>
                                      <CurrencyFlagIcon
                                        currency={item.currency}
                                        iso2={item.iso2}
                                        className="h-[14px] w-[20px] rounded-[2px]"
                                      />
                                      <span
                                        className={`flex-1 truncate text-[14px] ${
                                          isActive ? "font-semibold" : "font-normal"
                                        }`}
                                      >
                                        {item.country}
                                      </span>
                                      <span
                                        className={`shrink-0 text-[13px] ${
                                          isActive
                                            ? "font-semibold text-dark-70"
                                            : "font-normal text-dark-60"
                                        }`}
                                      >
                                        {item.currency} {item.symbol}
                                      </span>
                                    </button>
                                  );
                                })}
                              </div>
                            )}

                            {/* ALL COUNTRIES Section */}
                            {filteredAllCountries.length > 0 && (
                              <div className="mt-1 border-t border-dark-20/40 pt-1">
                                <p className="px-4 pb-1.5 pt-2.5 text-[10.5px] font-semibold uppercase tracking-[0.16em] text-gold">
                                  All Countries
                                </p>
                                {filteredAllCountries.map((item) => {
                                  const isActive = selectedCountry === item.value;
                                  return (
                                    <button
                                      key={item.value}
                                      type="button"
                                      role="menuitem"
                                      onClick={() => {
                                        setSelectedCountry(item.value);
                                        setAppliedCurrency(item.currency);
                                        setCurrencyOpen(false);
                                        setCurrencySearch("");
                                      }}
                                      className={`flex w-full cursor-pointer items-center gap-3 px-4 py-2.5 text-left transition-colors hover:bg-cream ${
                                        isActive
                                          ? "bg-cream text-dark"
                                          : "text-dark"
                                      }`}
                                    >
                                      <span
                                        aria-hidden="true"
                                        className="w-3.5 shrink-0 text-xs text-dark"
                                      >
                                        {isActive ? "✓" : ""}
                                      </span>
                                      <CurrencyFlagIcon
                                        currency={item.currency}
                                        iso2={item.iso2}
                                        className="h-[14px] w-[20px] rounded-[2px]"
                                      />
                                      <span
                                        className={`flex-1 truncate text-[14px] ${
                                          isActive ? "font-semibold" : "font-normal"
                                        }`}
                                      >
                                        {item.country}
                                      </span>
                                      <span
                                        className={`shrink-0 text-[13px] ${
                                          isActive
                                            ? "font-semibold text-dark-70"
                                            : "font-normal text-dark-60"
                                        }`}
                                      >
                                        {item.currency} {item.symbol}
                                      </span>
                                    </button>
                                  );
                                })}
                              </div>
                            )}
                          </>
                        )}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* Row 2: Clean Centered Uppercase Nav (exact Luxumoon typography: Albert Sans 16px / 500 / 0.5px) */}
          <nav
            aria-label={headerContent.navigation}
            className="flex h-[56px] items-center justify-center gap-3 font-[family-name:var(--font-albert)] xl:gap-10"
          >
            {PRIMARY_NAV_ITEMS.map((item) => {
              const sharedClassName = "relative flex h-full cursor-pointer items-center whitespace-nowrap px-1.5 text-[13px] font-medium uppercase leading-[28.8px] tracking-[0.5px] text-[#0b193e] focus:outline-none focus-visible:ring-1 focus-visible:ring-gold xl:px-2.5 xl:text-[16px]";
              if (!item.hasDropdown && item.href) {
                return (
                  <Link
                    key={item.id}
                    href={item.href}
                    onMouseEnter={() => setActiveMegaMenu(null)}
                    onClick={closeAllMenus}
                    className={sharedClassName}
                  >
                    <span className="nav-hover-label">{item.label}</span>
                  </Link>
                );
              }

              const key = item.id as MegaMenuKey;
              const isOpen = activeMegaMenu === key;
              if (item.href) {
                return (
                  <Link
                    key={item.id}
                    href={item.href}
                    aria-expanded={isOpen}
                    onMouseEnter={() => setActiveMegaMenu(key)}
                    onClick={closeAllMenus}
                    className={sharedClassName}
                  >
                    <span className="nav-hover-label">{item.label}</span>
                  </Link>
                );
              }

              return (
                <button
                  key={item.id}
                  type="button"
                  aria-expanded={isOpen}
                  onMouseEnter={() => setActiveMegaMenu(key)}
                  onClick={() => setActiveMegaMenu((prev) => (prev === key ? null : key))}
                  className={sharedClassName}
                >
                  <span className="nav-hover-label">{item.label}</span>
                </button>
              );
            })}
          </nav>
        </div>

        {/* Full-Width Desktop Mega Menu Panel (inside header so hovering down keeps it open) */}
        {activeMegaMenu && (
          <div
            className={`absolute inset-x-0 top-full z-50 mx-auto hidden w-full max-w-[1600px] lg:block ${activeMegaMenu === "wedding-rings" || activeMegaMenu === "engagement-rings" || activeMegaMenu === "fine-jewelry" || activeMegaMenu === "education" || activeMegaMenu === "diamonds" ? "" : "px-8 xl:px-[50px]"}`}
            onMouseLeave={() => setActiveMegaMenu(null)}
          >
            <MegaMenuPanel
              key={activeMegaMenu}
              section={MEGA_MENUS[activeMegaMenu]}
              onNavigate={() => setActiveMegaMenu(null)}
            />
          </div>
        )}
      </header>

      {/* Dimmed Backdrop (outside header so moving cursor onto hero/page closes the menu) */}
      {activeMegaMenu && (
        <div
          aria-hidden="true"
          onMouseEnter={() => setActiveMegaMenu(null)}
          onClick={() => setActiveMegaMenu(null)}
          className={`animate-backdrop-fade fixed inset-x-0 bottom-0 top-[calc(var(--announcement-height)+146px)] z-40 hidden bg-white/10 backdrop-blur-sm lg:block`}
        />
      )}

      {/* Desktop Search Overlay */}
      {searchOpen && (
        <SearchOverlay
          query={searchQuery}
          onQueryChange={setSearchQuery}
          onClose={() => setSearchOpen(false)}
          inputRef={searchInputRef}
        />
      )}

      {/* Region & Language Modal */}
      {regionModalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={regionModalContent.title}
          className="fixed inset-0 z-[60] flex items-center justify-center bg-dark/50 p-4 backdrop-blur-[2px]"
          onClick={() => setRegionModalOpen(false)}
        >
          <div
            className="grid w-full max-w-[760px] overflow-hidden border border-dark-20 bg-surface shadow-[0_32px_64px_-24px_rgba(11,25,62,0.35)] md:grid-cols-[280px_1fr]"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="hidden flex-col justify-between bg-dark p-8 text-cream md:flex">
              <span className="border-b border-cream-20 pb-3 text-[11px] font-medium uppercase tracking-[0.2em] text-cream-90">
                {regionModalContent.eyebrow}
              </span>
              <div className="my-8 flex flex-col items-center">
                <Image
                  src={ASSETS.BRAND.LOGO_LIGHT}
                  alt={headerContent.brand}
                  width={180}
                  height={36}
                  className="h-9 w-[180px] object-contain"
                />
              </div>
              <p className="border-t border-cream-20 pt-4 text-xs leading-relaxed text-cream-90">
                {regionModalContent.subtitle}
              </p>
            </div>

            <div className="relative p-8">
              <button
                type="button"
                onClick={() => setRegionModalOpen(false)}
                aria-label={headerContent.close}
                className="absolute right-5 top-5 p-1 text-dark-60 transition-colors hover:text-dark"
              >
                <CloseIcon className="h-5 w-5" />
              </button>

              <h2 className="pr-8 font-serif text-xl text-dark">
                {regionModalContent.title}
              </h2>

              <div className="mt-6 space-y-5">
                <label className="block">
                  <span className="mb-2 block text-xs font-medium uppercase tracking-[0.14em] text-dark-70">
                    {regionModalContent.countryLabel}
                  </span>
                  <select
                    value={selectedCountry}
                    onChange={(event) => setSelectedCountry(event.target.value)}
                    className="w-full border border-dark-20 bg-surface px-4 py-3 text-sm text-dark focus:border-dark focus:outline-none"
                  >
                    {regionModalContent.countries.map((option) => (
                      <option key={option.value} value={option.value}>
                        {option.label}
                      </option>
                    ))}
                  </select>
                </label>

                <label className="block">
                  <span className="mb-2 block text-xs font-medium uppercase tracking-[0.14em] text-dark-70">
                    {regionModalContent.languageLabel}
                  </span>
                  <select
                    value={selectedLanguage}
                    onChange={(event) => setSelectedLanguage(event.target.value)}
                    className="w-full border border-dark-20 bg-surface px-4 py-3 text-sm text-dark focus:border-dark focus:outline-none"
                  >
                    {regionModalContent.languages.map((option) => (
                      <option key={option.value} value={option.value}>
                        {option.label}
                      </option>
                    ))}
                  </select>
                </label>

                <button
                  type="button"
                  onClick={handleApplyRegion}
                  className="mt-2 w-full bg-dark px-6 py-3.5 text-xs font-medium uppercase tracking-[0.2em] text-surface transition-opacity hover:opacity-90"
                >
                  {regionModalContent.continueLabel}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Mobile Drawer (opens beneath AnnouncementBar + sticky 58px header) */}
      {mobileMenuOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={headerContent.navigation}
          className="fixed inset-x-0 bottom-0 top-[calc(var(--announcement-height)+58px)] z-[60] flex flex-col overflow-y-auto bg-surface text-dark lg:hidden"
        >
          <form
            role="search"
            className="relative mx-[13px] mb-4 mt-5 shrink-0"
            onBlur={event => {
              if (!event.currentTarget.contains(event.relatedTarget)) setPredicting(false);
            }}
            onSubmit={event => {
              event.preventDefault();
              if (!searchQuery.trim()) return;
              closeAllMenus();
              router.push(ROUTES.search(searchQuery));
            }}
          >
            <div className="flex h-[45px] items-center gap-3 rounded-full border border-[#ebe2d3] bg-[#fbf8f2] px-[18px]">
              <button type="submit" aria-label="Submit search"><SearchIcon className="size-[18px]" /></button>
              <input
                type="search"
                aria-label="Search jewelry"
                value={searchQuery}
                onFocus={() => setPredicting(true)}
                onChange={event => {
                  setSearchQuery(event.target.value);
                  setPredicting(true);
                }}
                placeholder={headerContent.searchPlaceholder}
                className="min-w-0 flex-1 bg-transparent text-[13px] outline-none [&::-webkit-search-cancel-button]:hidden"
              />
              {searchQuery && (
                <button type="button" aria-label="Clear search" className="grid size-10 place-items-center" onClick={event => {
                  setSearchQuery("");
                  event.currentTarget.form?.querySelector("input")?.focus();
                }}>
                  <CloseIcon className="size-[17px] rounded-full border border-black/20 p-0.5" />
                </button>
              )}
            </div>
            {predicting && searchQuery.trim() && (
              <div className="absolute inset-x-0 top-full z-10 mt-2 overflow-hidden rounded-2xl border border-[#ebe2d3] bg-white shadow-lg">
                <SearchPredictions query={searchQuery} mobile onClose={closeAllMenus} />
              </div>
            )}
          </form>

          <nav className="border-t border-[#f3f3f3] text-[13px] font-medium tracking-[0.04em] text-[#0a173e]">
            {PRIMARY_NAV_ITEMS.map((item) => {
              if (!item.hasDropdown && item.href) {
                return (
                  <Link
                    key={item.id}
                    href={item.href}
                    onClick={closeAllMenus}
                    className="flex min-h-[54px] items-center border-b border-[#f3f3f3] px-4 uppercase transition-colors hover:bg-cream"
                  >
                    <span>{item.label}</span>
                  </Link>
                );
              }

              const key = item.id as MegaMenuKey;
              const section = MEGA_MENUS[key];
              const ringIcons = key === "engagement-rings" || key === "wedding-rings";

              return (
                <details key={key} className="group/menu border-b border-[#f3f3f3]">
                  <summary className="flex min-h-[54px] cursor-pointer list-none items-center justify-between px-4 uppercase [&::-webkit-details-marker]:hidden">
                    {item.label}
                    <ChevronDownIcon className="size-4 text-black/65 transition-transform duration-200 group-open/menu:rotate-180 motion-reduce:transition-none" />
                  </summary>
                  <div className="bg-[#fbf8f2]">
                    {item.href && (
                      <Link
                        href={item.href}
                        onClick={closeAllMenus}
                        className="flex min-h-11 items-center border-b border-[#eee] px-4 pt-2 capitalize"
                      >
                        {key === "diamonds" ? "Shop All Diamonds" : item.label.toLowerCase()}
                      </Link>
                    )}
                    {section.columns.map((column) => (
                      <div key={column.heading} className="px-4 pt-3.5">
                        <h3 className="mb-3 text-[11.5px] font-medium uppercase leading-[18px] tracking-[0.15em] text-[#906831]">
                          {column.heading}
                        </h3>
                        <ul className="grid grid-cols-2 gap-x-5 min-[380px]:gap-x-12">
                          {column.links.map((link) => (
                            <li key={link.label}>
                              <Link
                                href={link.href}
                                onClick={closeAllMenus}
                                className="flex min-h-[46px] items-center gap-3 text-[13px] font-normal leading-[23px] hover:text-[#906831] has-[svg]:min-h-[51px] has-[img]:min-h-[51px]"
                              >
                                {ringIcons ? (
                                  <Image
                                    src={`/icons/${link.diamondShape ? "diamond-shapes" : "ring-styles"}/${slug(link.label)}.svg`}
                                    width={28}
                                    height={28}
                                    alt=""
                                    className="size-7 shrink-0 object-contain"
                                  />
                                ) : link.diamondShape ? (
                                  <DiamondShapeIcon shape={link.diamondShape} className="size-7 shrink-0" />
                                ) : link.gemColor ? (
                                  <ColoredDiamondIcon color={link.gemColor} className="size-7 shrink-0" />
                                ) : null}
                                <span>{link.label}</span>
                              </Link>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                </details>
              );
            })}
          </nav>

          <div className="mx-[14px] mt-5 rounded-2xl border border-[#ebe2d3] bg-[#fbf8f2] p-[17px] text-[#0a173e]">
            <div className="flex items-center gap-1.5 text-[13px] leading-5">
              <svg className="size-4 text-[#906831]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
                <rect x="2" y="6" width="13" height="12" rx="2" />
                <path d="m15 10 6-3v10l-6-3" />
              </svg>
              {mobileDrawerContent.consultationModes[0]}
              <span aria-hidden="true" className="mx-1 h-4 w-px bg-[#d5c9b5]" />
              <ProfileIcon className="size-4 text-[#906831]" />
              {mobileDrawerContent.consultationModes[1]}
            </div>
            <h3 className="mt-2 text-lg font-bold leading-6">{mobileDrawerContent.consultationTitle}</h3>
            <p className="mt-2 text-xs leading-[22px]">{mobileDrawerContent.consultationDescription}</p>
            <a
              href={ROUTES.virtualAppointment}
              onClick={closeAllMenus}
              className="mt-3 flex min-h-[45px] items-center justify-center rounded-full bg-[#0a173e] text-xs font-medium uppercase tracking-[0.06em] text-white transition-opacity hover:opacity-90"
            >
              {mobileDrawerContent.consultationCta}
            </a>
          </div>

          <div className="px-2.5 pb-[30px] pt-5 text-center text-[#0a173e]">
            <h3 className="mb-4 text-base font-bold">{mobileDrawerContent.supportHeading}</h3>
            <div className="grid grid-cols-3 text-[13px] [&>a]:flex [&>a]:flex-col [&>a]:items-center [&>a]:gap-2 [&_span]:grid [&_span]:size-[46px] [&_span]:place-items-center [&_span]:rounded-full [&_span]:border [&_span]:border-[#ebe2d3] [&_span]:bg-[#fbf8f2]">
              <a href="https://wa.me/971509569431" target="_blank" rel="noopener noreferrer">
                <span aria-hidden="true">
                  <svg className="size-[18px]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round">
                    <path d="M3 4h18v13H8l-5 4zM7 9h10M7 12h7" />
                  </svg>
                </span>
                Chat
              </a>
              <a href={ROUTES.virtualAppointment} onClick={closeAllMenus}>
                <span aria-hidden="true"><CalendarIcon className="size-[18px]" /></span>
                Meet
              </a>
              <a href="mailto:contact@lumivaradiamonds.com">
                <span aria-hidden="true"><MailIcon className="size-[18px]" /></span>
                Email
              </a>
            </div>
          </div>

          <div className="grid gap-3.5 border-t border-[#eee] px-[18px] pb-8 pt-[22px] text-[11px] tracking-[0.04em] text-[#0a173e]">
            <button
              type="button"
              onClick={openMobileRegion}
              className="flex min-h-[46px] items-center gap-2.5 rounded-xl border border-[#ebe2d3] px-3.5 text-left"
            >
              <CurrencyFlagIcon currency={appliedCurrency} iso2={selectedCurrencyMeta?.iso2} className="h-3.5 w-[18px]" />
              {selectedCurrencyMeta?.country}
              <span className="ml-auto shrink-0 text-navy-60">{appliedCurrency} {selectedCurrencyMeta?.symbol}</span>
              <ChevronDownIcon className="size-3 shrink-0" />
            </button>
            <button
              type="button"
              onClick={openMobileRegion}
              className="flex min-h-[46px] items-center gap-2 rounded-xl border border-[#ebe2d3] px-3.5"
            >
              <GlobeIcon className="size-4 text-dark-70" />
              {appliedLanguageLabel}
              <ChevronDownIcon className="ml-auto size-3" />
            </button>
          </div>
        </div>
      )}

      <AuthModal open={authModalOpen} onClose={() => setAuthModalOpen(false)} />
    </>
  );
}
