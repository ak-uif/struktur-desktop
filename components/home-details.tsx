import { useState } from "react";
import Image from "next/image";
import {
  ArrowRight,
  ArrowUp,
  ArrowUpRight,
  ScanLine,
  Mail,
  Phone,
  MapPin,
  Store,
} from "lucide-react";
import { useDemo, type Product } from "@/lib/demo";
import { storefrontFor } from "@/lib/storefronts";
import { Brand, LinkBtn, money, productModel } from "./common";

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
      <ul className="storeGrid">
        {data.stores.slice(0, 3).map((store, i) => {
          const productCount = live.filter((item) => item.sid === i).length;
          const storefront = store.photos?.[0] || storefrontFor(store.name);
          return (
            <li key={i}>
              <a
                href={"#C07/" + i}
                className="storeCard"
                aria-label={`${store.name}, ${store.address || store.city}, ${productCount} məhsul — vitrinə bax`}
              >
                <figure className="storeCardImage">
                  {storefront ? (
                    <Image
                      src={storefront}
                      alt={store.name + " üçün nümunə interyer"}
                      fill
                      sizes="(max-width: 560px) 92vw, (max-width: 860px) 46vw, 30vw"
                      loading="eager"
                      unoptimized
                    />
                  ) : (
                    <Store aria-hidden />
                  )}
                </figure>
                <article className="storeCardInfo">
                  <h3>{store.name}</h3>
                  <p className="storeCardLocation">
                    <MapPin aria-hidden /> {store.address || store.city}
                  </p>
                  <p className="storeCardMeta">
                    <span>{productCount} məhsul</span>
                    <strong className="storeCardAction">
                      Vitrinə bax <ArrowUpRight aria-hidden />
                    </strong>
                  </p>
                </article>
              </a>
            </li>
          );
        })}
      </ul>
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
        <address className="footerContacts footerLinks">
          <h2>Əlaqə</h2>
          <a className="footerContact" href="mailto:struktur@gmail.com">
            <Mail aria-hidden /> struktur@gmail.com
          </a>
          <a className="footerContact" href="tel:+994553220419">
            <Phone aria-hidden /> +994 55 322 04 19
          </a>
        </address>
      </div>
      <div className="footerBar">
        <small>© STRUKTUR</small>
        <button type="button" onClick={backToTop}>
          Yuxarı qayıt <ArrowUp aria-hidden />
        </button>
      </div>
    </footer>
  );
}
