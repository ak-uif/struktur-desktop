import { useState } from "react";
import {
  ArrowRight,
  ArrowUp,
  ArrowUpRight,
  ScanLine,
  Mail,
  MapPin,
  Store,
} from "lucide-react";
import { Tabs } from "radix-ui";
import { useDemo, type Product } from "@/lib/demo";
import { Brand, LinkBtn, Photo, money, productModel } from "./common";

const storefronts = [
  "/showrooms/forma-home.webp",
  "/showrooms/nord-mebel.webp",
  "/showrooms/casa-baki.webp",
];

export function RoomHero({ items }: { items: Product[] }) {
  const featured = items.filter((item) => item.id === 6 || item.id === 7);
  const [selected, select] = useState(6);
  const item = featured.find((entry) => entry.id === selected) ?? featured[0];
  return (
    <section className="hero showroom homeHero">
      <div className="copy">
        <p className="heroLocation">
          <MapPin aria-hidden /> Bakı və Abşeron
        </p>
        <h1>
          Mebeli seçin.
          <br />
          Otağınızda görün.
        </h1>
        <p>
          Yerli mağazalardakı mebelləri müqayisə edin və öz otağınızda 3D görün.
        </p>
        <div className="heroLinks">
          <LinkBtn to="A01/scan">
            <ScanLine /> Otağı skan et
          </LinkBtn>
          <a className="heroCatalogLink" href="#C02">
            Kataloqa bax <ArrowRight />
          </a>
        </div>
      </div>
      <div className="showroomPhoto">
        {featured.map((entry) => (
          <a
            href={"#C03/" + entry.id}
            key={entry.id}
            className={"pin pin" + entry.id}
            aria-label={productModel(entry) + " otaqda"}
            data-selected={entry.id === item?.id}
            onMouseEnter={() => select(entry.id)}
            onFocus={() => select(entry.id)}
          >
            <span>
              {productModel(entry)} · {money(entry.price)}{" "}
              <ArrowUpRight aria-hidden />
            </span>
          </a>
        ))}
      </div>
    </section>
  );
}

export { RoomTutorial } from "./room-film";

export function StoreShowcase() {
  const { data, live } = useDemo();

  return (
    <section className="storeShowcase" aria-labelledby="showcase-title">
      <div className="sectionLead">
        <h2 id="showcase-title">Yerli mağazalar</h2>
        <a href="#C06">
          Bütün mağazalar <ArrowRight />
        </a>
      </div>
      <Tabs.Root className="showcase" defaultValue="0">
        <Tabs.List className="showcaseTabs" aria-label="Mağazanı seçin">
          {data.stores.map((store, i) => (
            <Tabs.Trigger key={i} value={String(i)}>
              {storefronts[i] ? (
                <span
                  className="shopTabPhoto"
                  style={{ backgroundImage: "url(" + storefronts[i] + ")" }}
                  aria-hidden
                />
              ) : (
                <Store aria-hidden />
              )}
              <span>
                <b>{store.name}</b>
                <small>{store.address || store.city}</small>
              </span>
            </Tabs.Trigger>
          ))}
        </Tabs.List>
        {data.stores.map((store, i) => {
          const products = live.filter((item) => item.sid === i);
          return (
            <Tabs.Content key={i} value={String(i)} className="showcasePanel">
              {storefronts[i] && (
                <figure className="shopScene">
                  <div
                    className="shopSceneImage"
                    role="img"
                    aria-label={store.name + " üçün nümunə interyer"}
                    style={{ backgroundImage: "url(" + storefronts[i] + ")" }}
                  />
                  <figcaption>Nümunə görüntüsü</figcaption>
                </figure>
              )}
              <div className="showcaseCopy">
                <p>
                  <MapPin aria-hidden /> {store.city}
                  {store.address && " · " + store.address}
                </p>
                <h3>{store.name}</h3>
                <span>{products.length} məhsul</span>
                <a href={"#C07/" + i}>
                  Vitrinə bax <ArrowUpRight aria-hidden />
                </a>
              </div>
              <div className="showcasePhotos">
                {products.slice(0, 2).map((item) => (
                  <a key={item.id} href={"#C03/" + item.id}>
                    <Photo x={item} />
                    <span>
                      {productModel(item)} <ArrowUpRight aria-hidden />
                    </span>
                  </a>
                ))}
              </div>
            </Tabs.Content>
          );
        })}
      </Tabs.Root>
    </section>
  );
}

export function BuyerFooter() {
  const { data } = useDemo();
  function backToTop() {
    window.scrollTo({
      top: 0,
      behavior: matchMedia("(prefers-reduced-motion: reduce)").matches
        ? "instant"
        : "smooth",
    });
    document
      .querySelector<HTMLButtonElement>(".buyerHeader .brand")
      ?.focus({ preventScroll: true });
  }

  return (
    <footer className="buyerFooter">
      <div className="footerContent">
        <div className="footerBrand">
          <Brand />
          <p>
            Bakı və Abşeronda yerli mebeli tapın, ölçüləri müqayisə edin və
            otağınızda görün.
          </p>
          <a className="footerContact" href="#C13">
            <Mail aria-hidden /> Bizə yazın <ArrowUpRight aria-hidden />
          </a>
        </div>
        <nav className="footerLinks" aria-label="Alıcı keçidləri">
          <h2>Kəşf et</h2>
          <a href="#C02">Mebel kataloqu</a>
          <a href="#C06">Mağazalar</a>
          <a href="#A01/scan">Otağı skan et</a>
          <a href="#C17">Səbət</a>
          {!!data.compare.length && (
            <a href="#C04">Müqayisə ({data.compare.length})</a>
          )}
        </nav>
        <nav className="footerLinks" aria-label="Kömək və mağazalar">
          <h2>Kömək</h2>
          <a href="#C10">Sorğularım</a>
          <a href="#C13">Haqqımızda və dəstək</a>
          <a href="#C14">Məxfilik və şərtlər</a>
          <a href="#L07">Mağazanızı əlavə edin</a>
        </nav>
      </div>
      <div className="footerBar">
        <a href="#P01">Ekran xəritəsi</a>
        <button type="button" onClick={backToTop}>
          Yuxarı qayıt <ArrowUp aria-hidden />
        </button>
      </div>
    </footer>
  );
}
