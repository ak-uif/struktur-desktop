"use client";
import dynamic from "next/dynamic";
import { useEffect, useState } from "react";
import { DropdownMenu } from "radix-ui";
import {
  LogIn,
  UserPlus,
  Heart,
  Search,
  UserRound,
  House,
  Sofa,
  Box,
  MessagesSquare,
  ScanLine,
  Menu,
  Store,
  Scale,
  ShoppingBag,
} from "lucide-react";
import { Context, go, useDemo, useModel } from "@/lib/demo";
import { Brand, HomeBack, LinkBtn } from "@/components/common";
import { Cart } from "@/components/cart";
import { BuyerFooter } from "@/components/home-details";
import { Notifications, ThemeToggle, restoreTheme } from "@/components/preferences";
import {
  Catalog,
  catalog as openCatalog,
} from "@/components/catalog";
import { Lists, ProductView, Stores, Requests } from "@/components/buyer";
import { Room } from "@/components/room";
import { Merchant } from "@/components/merchant";
import { Auth, Profile, Support } from "@/components/profile";
import { StatePage } from "@/components/prototype";
import { titles } from "@/lib/screens";
import "./screens.css";
import "./site.css";
import "./design.css";
import "./refinements.css";
import "@astryxdesign/core/astryx.css";
import "./home.css";
import "./preferences.css";
const Scan = dynamic(() => import("@/components/studio/scan"), {
  ssr: false,
  loading: () => <div className="studioWait">Otaq skanı açılır…</div>,
});
const Studio = dynamic(() => import("@/components/studio/editor"), {
  ssr: false,
  loading: () => <div className="studioWait">Studiya açılır…</div>,
});
function BrowseMenu({ mobile = false }: { mobile?: boolean }) {
  const { data } = useDemo();
  const links = mobile
    ? [
        { to: "C02", label: "Mebellər", icon: Sofa },
        { to: "C06", label: "Mağazalar", icon: Store },
        { to: "C10", label: "Sorğular", icon: MessagesSquare },
        {
          to: "C04",
          label: "Müqayisə",
          icon: Scale,
          count: data.compare.length,
        },
        { to: "A03", label: "3D studiya", icon: Box },
      ]
    : [
        { to: "C12", label: "Hesabım", icon: UserRound },
        ...(!data.account.active ? [
          { to: "L01", label: "Daxil ol", icon: LogIn },
          { to: "L02", label: "Hesab yarat", icon: UserPlus },
        ] : []),
        { to: data.merchantActive ? "S01" : "L06", label: data.merchantActive ? "Mağaza paneli" : "Mağaza girişi", icon: Store },
      ];
  return (
    <DropdownMenu.Root>
      <DropdownMenu.Trigger
        aria-label={mobile ? "Menyu" : "Profil"}
        title={mobile ? "Menyu" : "Profil"}
        className={mobile ? "mobile navTrigger" : "navTrigger accountTrigger"}
      >
        {mobile ? (
          <>
            <Menu />
          </>
        ) : (
          <UserRound />
        )}
      </DropdownMenu.Trigger>
      <DropdownMenu.Portal>
        <DropdownMenu.Content
          className="browseMenu"
          align="end"
          sideOffset={10}
          collisionPadding={12}
        >
          {links.map(({ to, label, icon: Icon, count }) => (
            <DropdownMenu.Item key={to} onSelect={() => go(to)}>
              <Icon />
              <span>{label}</span>
              {!!count && <b>{count}</b>}
            </DropdownMenu.Item>
          ))}
        </DropdownMenu.Content>
      </DropdownMenu.Portal>
    </DropdownMenu.Root>
  );
}

const mobileDestinations = [
  { to: "C01", label: "Ana səhifə", icon: House, screens: ["C01"] },
  {
    to: "C02",
    label: "Mebellər",
    icon: Sofa,
    screens: ["C02", "C03", "C15", "C16", "filters"],
  },
  {
    to: "A01/scan",
    label: "Otağı skan et",
    icon: ScanLine,
    screens: ["A01", "A02"],
  },
  { to: "C05", label: "Seçilmişlər", icon: Heart, screens: ["C05"] },
];

function Buyer() {
  const { screen: s, data, cartCount, arg } = useDemo();
  const catalog = ["C01", "C02"].includes(s);
  const pages: Record<string, React.ReactNode> = {
    C03: <ProductView />,
    C04: <Lists />,
    C05: <Lists />,
    C06: <Stores />,
    C07: <Stores />,
    C10: <Requests />,
    C12: <Profile />,
    C13: <Support />,
    C14: <Support />,
    C17: <Cart />,
  };
  const [query, setQuery] = useState(() =>
    catalog
      ? new URLSearchParams(
          new URLSearchParams("v=" + (arg || "")).get("v") || "",
        ).get("q") || ""
      : "",
  );
  return (
    <>
      <a
        className="skipLink"
        href="#content"
        onClick={(event) => {
          event.preventDefault();
          const main = document.getElementById("content");
          main?.focus();
          main?.scrollIntoView();
        }}
      >
        Məzmuna keç
      </a>
      <header className="buyerHeader">
        <div className="wrap">
          <Brand />
          <nav aria-label="Əsas menyu">
            <a
              href="#C02"
              aria-current={
                ["C02", "C03", "C15", "C16", "filters"].includes(s)
                  ? "page"
                  : undefined
              }
            >
              Mebellər
            </a>
            <a
              href="#C06"
              aria-current={["C06", "C07"].includes(s) ? "page" : undefined}
            >
              Mağazalar
            </a>
            <a href="#C10" aria-current={s === "C10" ? "page" : undefined}>
              Sorğular
            </a>
          </nav>
          <form
            role="search"
            className="navSearch"
            onSubmit={(event) => {
              event.preventDefault();
              openCatalog({}, query.trim());
            }}
          >
            <button aria-label="Axtar">
              <Search />
            </button>
            <input
              id="search"
              type="search"
              enterKeyHint="search"
              aria-label="Mebel və ya mağaza axtar"
              placeholder="Mebel və ya mağaza axtar"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
            />
          </form>
          <Notifications />
          <a
            className="savedLink"
            title="Seçilmişlər"
            aria-label="Seçilmişlər"
            href="#C05"
            aria-current={s === "C05" ? "page" : undefined}
          >
            <Heart />
            {data.saved.length > 0 && <b>{data.saved.length}</b>}
          </a>
          <a
            title="Səbət"
            className="buyerCartLink"
            href="#C17"
            aria-current={s === "C17" ? "page" : undefined}
            aria-label={cartCount ? "Səbət, " + cartCount + " ədəd" : "Səbət"}
          >
            <ShoppingBag aria-hidden />
            <span>Səbət</span>
            {cartCount > 0 && <b aria-hidden>{cartCount}</b>}
          </a>
          <BrowseMenu />
          <BrowseMenu mobile />
        </div>
      </header>
      <div className="wrap"><ThemeToggle /></div>
      <main className="wrap buyerMain" id="content" tabIndex={-1}>
        {!["C01", "C02", "C03", "C06", "C07", "C12", "C17"].includes(s) && <HomeBack />}
        {catalog ? (
          <Catalog query={query} search={setQuery} />
        ) : (
          pages[s] ||
          (/^A0[123]$/.test(s) ? (
            <Room />
          ) : (
            <StatePage />
          ))
        )}
        <BuyerFooter />
      </main>
      <nav className="mobile bottom buyerBottom" aria-label="Mobil menyu">
        {mobileDestinations.map(({ to, label, icon: Icon, screens }) => (
          <a
            key={to}
            href={"#" + to}
            aria-current={screens.includes(s) ? "page" : undefined}
          >
            <span>
              <Icon />
              {to === "C05" && !!data.saved.length && (
                <i>{data.saved.length}</i>
              )}
            </span>
            {label}
          </a>
        ))}
      </nav>
      {!!data.compare.length &&
        ["C02", "C03", "C16", "filters"].includes(s) && (
          <div className="floating compareTray">
            <LinkBtn to="C04">
              <Scale />
              Müqayisə et ({data.compare.length})
            </LinkBtn>
          </div>
        )}
    </>
  );
}
export default function Home() {
  const model = useModel();
  useEffect(() => { restoreTheme(); }, []);
  const { screen: s, arg, detail, mode } = model;
  useEffect(() => {
    if (arg === "search") document.getElementById("search")?.focus();
  }, [s, arg, model.ready]);
  const valid = Object.hasOwn(titles, s);
  return (
    <Context.Provider value={model}>
      <div key={[s, arg, detail, mode, model.ready].join("/")} className="screen">
        {(s === "A01" && arg === "scan") ||
        (s === "A03" && arg === "tour" && !model.scan) ? (
          <Scan />
        ) : s === "A03" ? (
          model.ready ? (
            <Studio />
          ) : null
        ) : valid && s.startsWith("L") ? (
          <Auth />
        ) : valid && s.startsWith("S") ? (
          <Merchant />
        ) : (
          <Buyer />
        )}
      </div>
    </Context.Provider>
  );
}
