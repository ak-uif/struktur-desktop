import { useState } from "react";
import Image from "next/image";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  ArrowLeftRight,
  ArrowUpDown,
  MoveDiagonal,
  CircleCheck,
  CircleX,
  ChevronRight,
  FileText,
  Layers,
  ScanLine,
  Clock,
  MapPin,
  Plus,
  Search,
  Store,
  Box,
  Truck,
  ShieldCheck,
  ZoomIn,
} from "lucide-react";
import {
  option,
  go,
  useDemo,
  stocks,
  date,
  type Inquiry,
  type Product,
} from "@/lib/demo";
import { toast } from "sonner";
import {
  Cards,
  Photo,
  Mini,
  AddToCart,
  Compare,
  Save,
  Title,
  Notice,
  HomeBack,
  All,
  LinkBtn,
  Field,
  form,
  money,
  productModel,
} from "./common";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { catalog, FilterSelect, swatches } from "./catalog";
import { storefrontFor } from "@/lib/storefronts";
import { Dialog, DialogContent, DialogTitle } from "./ui/dialog";
import { Measurements } from "./measurements";
export function ProductView() {
  const { live, arg, setRoom, room, detail, mode } = useDemo();
  const p = live.find((x) => x.id === Number(arg || 0));
  const [variant, choose] = useState(Number(detail) || 0);
  const [image, select] = useState(0);
  const [zoom, setZoom] = useState(false);
  const [inquiry, setInquiry] = useState(mode === "inquiry");
  if (!p)
    return (
      <>
      <HomeBack />
      <Notice title="Məhsul tapılmadı" note="Kataloqdan başqa məhsul seçin.">
        <All />
      </Notice>
      </>
    );
  const color = p.colors[variant] || p.color;
  const selected = option(p, color);
  const { price, stock: status } = selected;
  const stockKind = status === stocks[0] ? "available" : status === stocks[1] ? "pending" : "unavailable";
  const StockIcon = stockKind === "available" ? CircleCheck : stockKind === "pending" ? Clock : CircleX;
  const picture = (
    <div
      className={
        "gallery hue" + (color === "Ağ" ? 1 : color === "Qara" ? 2 : 0)
      }
    >
      <Photo x={p} index={image} />
    </div>
  );
  return (
    <>
      <nav className="trail productTrail" aria-label="Səhifə keçidləri">
        <HomeBack inline />
        <ChevronRight aria-hidden />
        <a href="#C02" className="catalogHome">Mebellər</a>
        <ChevronRight aria-hidden />
        <button onClick={() => catalog({ type: p.type })}>{p.type}</button>
        <ChevronRight aria-hidden />
        <span aria-current="page">{productModel(p)}</span>
      </nav>
      <div className="split productDetailLayout">
        <div>
          <div className="relative">
            <button
              className="productPhotoButton"
              aria-label="Şəkli böyüt"
              onClick={() => setZoom(true)}
            >
              {picture}
              <span className="productZoomIcon"><ZoomIn aria-hidden /></span>
            </button>
            <Save x={p} />
          </div>
          <div className="thumbs productThumbnails">
            {Array.from({ length: Math.max(p.photos.length, 1) }, (_, i) => (
              <button
                key={i}
                aria-label={"Foto " + (i + 1)}
                aria-pressed={image === i}
                onClick={() => select(i)}
              >
                <div className={"hue" + (color === "Ağ" ? 1 : color === "Qara" ? 2 : 0)}><Photo x={p} index={i} /></div>
              </button>
            ))}
            <button className="productDetailThumb" onClick={() => setZoom(true)}>
              <span className={"productDetailCrop hue" + (color === "Ağ" ? 1 : color === "Qara" ? 2 : 0)}><Photo x={p} index={image} /></span>
              <span>Detal</span>
            </button>
            <Measurements x={p} />
            <button onClick={() => {
              setRoom({ ...room, ids: [p.id] });
              go("A01/" + p.id + "/" + variant);
            }}>
              <ScanLine aria-hidden />
              3D otaqda gör
            </button>
          </div>
        </div>
        <div className="stack productcopy productDetailCopy">
          <h1>{p.name}</h1>
          <div className="row productSellerRow">
            <Store aria-hidden />
            <a className="under" href={"#C07/" + p.sid}>
              {p.shop}
            </a>
            <small>{p.code}</small>
          </div>
          <h3 className="productDetailPrice">{money(price)}</h3>
          <span className="productDetailStock" data-stock={stockKind}>
            <StockIcon aria-hidden /> {status}
          </span>
          <div className="productColorSection">
          <b>Rəng</b>
          <div className="row productColorChoices">
            {p.colors.map((c, i) => (
              <button
                className="productColorOption"
                key={c}
                aria-pressed={variant === i}
                onClick={() => choose(i)}
              >
                <i style={{ backgroundColor: swatches[c] || "#c9b79f" }} aria-hidden />
                <span>{c}</span>
              </button>
            ))}
          </div>
          </div>
          <dl className="productDimensions">
            <div><ArrowLeftRight aria-hidden /><div><dt>En</dt><dd>{p.w} sm</dd></div></div>
            <div><MoveDiagonal aria-hidden /><div><dt>Dərinlik</dt><dd>{p.d} sm</dd></div></div>
            <div><ArrowUpDown aria-hidden /><div><dt>Hündürlük</dt><dd>{p.h} sm</dd></div></div>
            <div><Layers aria-hidden /><div><dt>Material</dt><dd>{p.material}</dd></div></div>
          </dl>
          <Button
            className="productInquiryButton"
            disabled={status === stocks[2] && p.colors.length === 1}
            onClick={() => {
              if (status === stocks[2]) {
                const alternative = p.colors.findIndex((c) => option(p, c).stock !== stocks[2]);
                if (alternative >= 0) choose(alternative);
                else toast.error("Hazırda mövcud variant yoxdur.");
              } else setInquiry(true);
            }}
          >
            {status === stocks[2]
              ? p.colors.length > 1 ? "Digər variantlara bax" : "Stokda yoxdur"
              : "Stok və qiyməti soruş"}
            <ArrowRight />
          </Button>
          <div className="productPurchases">
            <AddToCart x={selected} />
            <Button
              variant="outline"
              onClick={() => {
                setRoom({ ...room, ids: [p.id] });
                go("A01/" + p.id + "/" + variant);
              }}
            >
              <Box />
              3D otaqda gör
            </Button>
          </div>
          <Compare id={p.id} />
        </div>
      </div>
      <div className="specs box productDetailSpecs">
        <div>
          <b><FileText aria-hidden /> Məhsul haqqında</b>
          <p>{p.desc}</p>
        </div>
        <div>
          <b>
            <Truck />
            Çatdırılma və quraşdırma
          </b>
          <p>{p.delivery}</p>
        </div>
        <div>
          <b>
            <ShieldCheck />
            Zəmanət
          </b>
          <p>{p.warranty}</p>
        </div>
      </div>
      <Title title="Oxşar məhsullar">
        <LinkBtn to={"C07/" + p.sid} outline>
          Mağazaya bax
        </LinkBtn>
      </Title>
      <Cards
        rows={live
          .filter(
            (x) => x.id !== p.id && (x.type === p.type || x.room === p.room),
          )
          .slice(0, 4)}
      />
      <Dialog open={zoom} onOpenChange={setZoom}>
        <DialogContent
          className="panel sm:max-w-2xl"
          aria-describedby={undefined}
        >
          <DialogTitle>
            {p.name} · {color}
          </DialogTitle>
          <div className="zoom">{picture}</div>
        </DialogContent>
      </Dialog>
      <Dialog open={inquiry} onOpenChange={setInquiry}>
        <DialogContent className="panel max-h-[90vh] overflow-y-auto sm:max-w-lg" aria-describedby={undefined}>
          <DialogTitle>Stok və qiymət sorğusu</DialogTitle>
          <Mini x={selected} />
          <InquiryForm key={variant} product={p} variant={color} close={() => setInquiry(false)} />
        </DialogContent>
      </Dialog>
    </>
  );
}
export function Lists() {
  const { data, screen, live, save, toggle, arg } = useDemo();
  const saved = screen === "C05";
  const actual = saved ? data.saved : data.compare;
  const [examples, setExamples] = useState(saved ? [0, 1, 2] : [0, 7, 10]);
  const [emptyAtStart] = useState(actual.length === 0);
  const preview = arg === "demo" && emptyAtStart && !actual.length;
  const ids = preview ? examples : actual;
  const rows = ids
    .map((id) => live.find((x) => x.id === id))
    .filter((x) => !!x);
  const sum = rows.reduce((s, x) => s + x.price, 0);
  if (!rows.length)
    return (
      <Notice
        title={saved ? "Seçilmişlər boşdur" : "Müqayisə siyahısı boşdur"}
        note={
          saved
            ? "Məhsulu saxlamaq üçün ürəyə toxunun."
            : "Məhsul kartında “Müqayisə et” seçin."
        }
      >
        <All />
      </Notice>
    );
  const fields = {
    shop: "Mağaza",
    price: "Qiymət, ₼",
    size: "Ölçü",
    material: "Material",
    color: "Rəng",
    stock: "Stok",
  };
  return (
    <>
      <Title
        title={saved ? "Seçilmişlər" : "Məhsulları müqayisə et"}
        sub={
          (preview ? "Nümunə · " : "") +
          rows.length +
          " məhsul · Cəmi " +
          sum +
          " ₼"
        }
      >
        <All />
      </Title>
      {saved ? (
        <>
          <Cards rows={rows} />
          <div className="row mt-8">
            <Button
              onClick={() => {
                if (save({ compare: ids.slice(0, 3) })) go("C04");
              }}
            >
              {ids.length > 3 ? "İlk 3 məhsulu müqayisə et" : "Müqayisə et"}
            </Button>
            <Button
              variant="outline"
              onClick={() => (preview ? setExamples([]) : save({ saved: [] }))}
            >
              Siyahını təmizlə
            </Button>
          </div>
        </>
      ) : (
        <div className="tablewrap">
          <table className="compare">
            <thead>
              <tr>
                <th>Model</th>
                {rows.map((x) => (
                  <th key={x.id}>
                    <Photo x={x} />
                    {x.name}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {Object.entries(fields).map(([k, v]) => (
                <tr key={k}>
                  <th>{v}</th>
                  {rows.map((x) => (
                    <td key={x.id}>{x[k as keyof typeof fields]}</td>
                  ))}
                </tr>
              ))}
              <tr>
                <td />
                {rows.map((x) => (
                  <td key={x.id}>
                    <LinkBtn to={"C03/" + x.id}>Məhsula bax</LinkBtn>
                    <button
                      className="block mt-3"
                      onClick={() =>
                        preview
                          ? setExamples(examples.filter((id) => id !== x.id))
                          : toggle("compare", x.id)
                      }
                    >
                      Sil
                    </button>
                  </td>
                ))}
              </tr>
            </tbody>
          </table>
        </div>
      )}
    </>
  );
}
export function Stores() {
  const { data, live, arg, screen } = useDemo();
  const [city, area] = useState(""),
    [type, select] = useState(""),
    [query, search] = useState("");
  const id = Number(arg || 0),
    s = data.stores[id];
  if (screen === "C07" && s)
    return (
      <>
        <nav className="storeBreadcrumb" aria-label="Səhifə keçidləri">
          <a className="catalogHome" href="#C01"><ArrowLeft aria-hidden /> Ana səhifə</a>
          <span aria-hidden>/</span>
          <a className="catalogHome" href="#C06">Mağazalar</a>
          {data.merchantActive && data.sid === id && (
            <a className="catalogHome merchantReturn" href="#S01"><ArrowLeft aria-hidden /> Panelə qayıt</a>
          )}
        </nav>
        <div className="shopcover storeDetailCover" style={{ backgroundImage: storefrontFor(s.name) ? `linear-gradient(90deg, #302014db, #30201425), url("${storefrontFor(s.name)}")` : "none" }}>
          <h2>{s.name}</h2>
          <p>{s.about}</p>
        </div>
        <div className="specs box">
          <div>
            <b>
              <MapPin />
              {s.city} · {s.address}
            </b>
            <p>{s.time}</p>
          </div>
          <div>
            <b>Əlaqə</b>
            <p>{s.phone}</p>
          </div>
          <div>
            <b>Çatdırılma</b>
            <p>{s.delivery}</p>
          </div>
        </div>
        <Title title="Mağazanın məhsulları">
          <LinkBtn to="C06" outline>
            Mağazalar
          </LinkBtn>
        </Title>
        <Cards rows={live.filter((x) => x.sid === id)} />
      </>
    );
  const list = data.stores
    .map((s, i) => ({ ...s, i }))
    .filter(
      (s) =>
        (!type || live.some((x) => x.sid === s.i && x.type === type)) &&
        (!city || city === s.city) &&
        s.name.toLocaleLowerCase("az").includes(query.trim().toLocaleLowerCase("az")),
    );
  const clear = () => { search(""); area(""); select(""); };
  const choices = (values: string[]) => [...new Set(values)].map(value => ({ value, label: value }));
  return (
    <>
      <div className="catalogIntro storeDirectoryIntro">
        <div>
          <a className="catalogHome" href="#C01"><ArrowLeft aria-hidden /> Ana səhifə</a>
          <h1>Mağazalar</h1>
          <p>Bakı və Abşeron</p>
        </div>
        <Button asChild variant="outline" className="storeAddButton">
          <a href="#L07"><Plus aria-hidden /> Mağazanızı əlavə edin</a>
        </Button>
      </div>
      <section className="storeDirectoryFilters" aria-label="Mağaza filtrləri">
        <label className="storeSearchField">
          <Search aria-hidden />
          <Input
            type="search"
            aria-label="Mağaza axtar"
            placeholder="Mağaza axtar"
            value={query}
            onChange={(e) => search(e.target.value)}
          />
        </label>
        <FilterSelect
          kind="area"
          label="Ərazi"
          placeholder="Ərazi"
          value={city}
          onChange={area}
          options={choices(data.stores.map((x) => x.city))}
        />
        <FilterSelect
          kind="type"
          label="Kateqoriya"
          placeholder="Kateqoriya"
          value={type}
          onChange={select}
          options={choices(live.map((x) => x.type))}
        />
        <Button variant="outline" className="storeClearButton" onClick={clear}>Təmizlə</Button>
      </section>
      <p role="status" className="storeDirectoryCount">{list.length} mağaza</p>
      <ul className="storeGrid storeDirectoryGrid">
        {list.map((s) => {
          const storefront = storefrontFor(s.name);
          return (
            <li key={s.i}>
              <article className="storeCard storeDirectoryCard">
                <a className="storeCardImage" href={"#C07/" + s.i} aria-label={s.name + " mağazasına bax"}>
                  {storefront ? <Image src={storefront} alt={s.name + " üçün nümunə interyer"} fill sizes="(max-width: 560px) 92vw, (max-width: 860px) 46vw, 30vw" unoptimized /> : <Store aria-hidden />}
                </a>
                <div className="storeCardInfo">
                  <h2>{s.name}</h2>
                  <p className="storeCardLocation"><MapPin aria-hidden /> {s.city} · {s.address}</p>
                  <p className="storeCardLocation"><Clock aria-hidden /> {s.time}</p>
                  <Button asChild className="storeDirectoryAction">
                    <a href={"#C07/" + s.i}>Mağazaya bax <ArrowUpRight aria-hidden /></a>
                  </Button>
                </div>
              </article>
            </li>
          );
        })}
      </ul>
      {!list.length && (
        <Notice
          title="Mağaza tapılmadı"
          note="Ərazi və ya kateqoriyanı dəyişin."
        >
          <Button onClick={clear}>
            Təmizlə
          </Button>
        </Notice>
      )}
    </>
  );
}
function InquiryForm({ product, variant, close }: { product: Product; variant: string; close: () => void }) {
  const { data, save } = useDemo();
  const [color, pick] = useState(variant);
  const x = option(product, color);
  function send(e: React.FormEvent<HTMLFormElement>) {
    const fields = form(e);
    if (x.stock === stocks[2]) return toast.error("Bu variant stokda yoxdur.");
    const request: Inquiry = {
      no: Math.max(1024, ...data.requests.map((q) => q.no)) + 1,
      id: x.id, date: date(), variant: color, question: fields.question, note: fields.note,
    };
    if (save({ requests: [request, ...data.requests] })) {
      close();
      toast.success("Sorğunuz göndərildi", {
        action: { label: "Sorğularım", onClick: () => go("C10/" + request.no) },
      });
    }
  }
  return (
    <form className="stack" onSubmit={send}>
      <label>Seçilmiş variant
        <select name="variant" value={color} onChange={(e) => pick(e.target.value)}>
          {product.colors.map((c) => <option key={c} disabled={option(product, c).stock === stocks[2]}>{c}</option>)}
        </select>
      </label>
      <Field name="question" label="Təsdiq etmək istədiyiniz məlumat" options={["Stok və qiymət", "Stok", "Qiymət", "Çatdırılma"]} />
      <Field name="note" type="area" optional label="Əlavə qeyd" />
      <small>Bu, sifariş deyil. Test sorğusu yalnız bu brauzerdə görünəcək.</small>
      <Button disabled={x.stock === stocks[2]}>Sorğunu göndər</Button>
      <Button type="button" variant="outline" onClick={close}>Ləğv et</Button>
    </form>
  );
}

export function Requests() {
  const { data, save, all, arg } = useDemo();
  const [selected, select] = useState<number | null>(arg ? Number(arg) : null);
  const request = data.requests.find((q) => q.no === selected);
  const product = all.find((p) => p.id === request?.id);
  return (
    <>
      <Title title="Sorğularım" sub={data.requests.length + " müraciət · Demo"}>
        <LinkBtn to="C12" outline>Hesabım</LinkBtn>
      </Title>
      <div className="records">
        {data.requests.map((q) => {
          const p = all.find((x) => x.id === q.id);
          return p && (
            <div key={q.no}>
              <b>#{q.no}</b>
              <Mini x={option(p, q.variant)} />
              <span>{p.shop} · {q.variant}</span>
              <small>{q.date}</small>
              <span className="status">{q.closed ? "Bağlanıb" : q.reply ? "Cavab gəlib" : "Gözləyir"}</span>
              <Button variant="outline" onClick={() => select(q.no)}>{q.reply ? "Cavaba bax" : "İzlə"}</Button>
            </div>
          );
        })}
      </div>
      <LinkBtn to="C13" outline>Dəstək</LinkBtn>
      <Dialog open={!!request} onOpenChange={(open) => { if (!open) select(null); }}>
        <DialogContent className="panel max-h-[90vh] overflow-y-auto sm:max-w-lg" aria-describedby={undefined}>
          <DialogTitle>Sorğu #{request?.no}</DialogTitle>
          {request && (
            <section className="stack">
              {product && <Mini x={option(product, request.variant)} />}
              <b>{request.question} · {request.variant}</b>
              {request.note && <p>{request.note}</p>}
              {request.reply ? (
                <>
                  <b>{request.reply.stock} · {money(request.reply.price)}</b>
                  <p>Çatdırılma · {request.reply.delivery}</p>
                  <p>{request.reply.text}</p>
                </>
              ) : <p>Cavab gözlənilir. Mağaza məlumatı təsdiqlədikdə burada görünəcək.</p>}
              {request.closed ? <b>Sorğu bağlanıb</b> : (
                <Button variant="outline" onClick={() => {
                  if (save({ requests: data.requests.map((q) => q.no === request.no ? { ...q, closed: true } : q) })) {
                    toast.success("Sorğu bağlandı");
                    select(null);
                  }
                }}>Sorğunu bağla</Button>
              )}
            </section>
          )}
        </DialogContent>
      </Dialog>
    </>
  );
}
