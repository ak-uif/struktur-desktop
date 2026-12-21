import { useState } from "react";
import NumberFlow from "@number-flow/react";
import {
  LayoutDashboard,
  Package,
  Plus,
  Tags,
  MessagesSquare,
  Store,
  LifeBuoy,
  LogOut,
  Menu,
  ArrowUpRight,
  ArrowRight,
  House,
} from "lucide-react";
import {
  option,
  options,
  date,
  go,
  useDemo,
  stocks,
  type Product,
} from "@/lib/demo";
import { titles } from "@/lib/screens";
import {
  Brand,
  Field,
  form,
  LinkBtn,
  Mini,
  Notice,
  Photo,
  Pick,
  Title,
} from "./common";
import { Input } from "./ui/input";
import { Button } from "./ui/button";
import { toast } from "sonner";
import { Support } from "./profile";
import { Dialog, DialogContent, DialogTitle } from "./ui/dialog";
import { Notifications, ThemeToggle } from "./preferences";
import { StorePhotoEditor } from "./store-gallery";
const pages = ["S01", "S02", "S03", "S05", "S06", "S08", "S10"];
const icons = [
  LayoutDashboard,
  Package,
  Plus,
  Tags,
  MessagesSquare,
  Store,
  LifeBuoy,
];
const labels = [
  "İcmal",
  "Məhsullar",
  "Yeni məhsul",
  "Qiymət və stok",
  "Sorğular",
  "Profil və parametrlər",
  "Dəstək",
];
export function Merchant() {
  const { screen, data, shop, inbox, mine, arg, save } = useDemo();
  const [mobileMenu, setMobileMenu] = useState(screen === "S01" && arg === "menu");
  const [answer, setAnswer] = useState(screen === "S06" && /^\d+$/.test(arg || "") ? Number(arg) : null);
  function closeAnswer() { setAnswer(null); if (screen === "S06" && /^\d+$/.test(arg || "")) go("S06"); }
  const unread = inbox.filter((x) => !x.reply && !x.closed).length;
  const index = pages.indexOf(screen);
  const section =
    (
      { S03: arg ? "S02" : "S03" } as Record<
        string,
        string
      >
    )[screen] || screen;
  const menu = (
    <nav className="sidemenu" aria-label="Mağaza bölmələri">
      {pages.map((code, i) => {
        const Icon = icons[i];
        return (
          <button
            key={code}
            aria-current={section === code ? "page" : undefined}
            onClick={() => { setMobileMenu(false); go(code); }}
          >
            <Icon />
            {labels[i]}
            {code === "S06" && !!unread && <b>{unread}</b>}
          </button>
        );
      })}
      <button onClick={() => { setMobileMenu(false); go("C01"); }}>
        <House />
        Ana səhifə
      </button>
      <button onClick={() => { if (save({ merchantActive: false })) go("L06"); }}>
        <LogOut />
        Çıxış
      </button>
    </nav>
  );
  return (
    <div className="dashboard">
      <div className="rail">
        <Brand to="S01" />
        <small>Mağaza paneli</small>
        {menu}
      </div>
      <div className="desk">
        <div className="topline">
          <div>
            <b>{shop.name}</b>
            <small>　/　{shop.city}</small>
          </div>
          <div className="row desktop">
            <button onClick={() => { if (save({ merchantActive: true })) go("C07/" + data.sid); }}>Vitrinə bax ↗</button>
            <button onClick={() => go("S06")}>Sorğular ({unread})</button>
            <LinkBtn to="S03">
              <Plus />
              Məhsul əlavə et
            </LinkBtn>
          </div>
          <Notifications merchant />
          <button className="mobile" onClick={() => setMobileMenu(true)}>
            Menyu <Menu />
          </button>
        </div>
        <ThemeToggle />
        <main className="work">
          <Title
            title={
              screen === "S03" && arg
                ? "Məhsulu redaktə et"
                : index === -1
                  ? titles[screen]
                  : labels[index]
            }
          />
          {screen === "S01" && (
            <>
              <div className="metrics">
                {[
                  mine.filter((x) => x.status === "Aktiv").length,
                  mine
                    .filter((x) => x.status === "Aktiv")
                    .flatMap(options)
                    .filter((x) => x.stock !== stocks[0]).length,
                  unread,
                ].map((n, i) => (
                  <button
                    key={i}
                    onClick={() =>
                      go(["S02/active", "S05/check", "S06/new"][i])
                    }
                  >
                    <span>
                      {["Aktiv məhsul", "Stok yoxlanışı", "Yeni sorğu"][i]}
                      <ArrowUpRight />
                    </span>
                    <b>
                      <NumberFlow value={n} />
                    </b>
                  </button>
                ))}
              </div>
              <Title title="Son sorğular">
                <LinkBtn to="S06" outline>
                  Hamısına bax
                </LinkBtn>
              </Title>
              <Inbox onSelect={setAnswer} />
              <div className="row">
                <LinkBtn to="S05">Stoku yenilə</LinkBtn>
                <LinkBtn to="S03" outline>
                  <Plus />
                  Məhsul əlavə et
                </LinkBtn>
              </div>
            </>
          )}
          {screen === "S02" && <Inventory />}
          {screen === "S03" && <Editor />}
          {screen === "S05" && <Prices />}
          {screen === "S06" && <Inbox onSelect={setAnswer} />}
          {screen === "S08" && <SettingsForm />}
          {screen === "S10" && <Support seller />}
          <Dialog open={mobileMenu} onOpenChange={setMobileMenu}>
            <DialogContent className="panel max-h-[90vh] overflow-y-auto" aria-describedby={undefined}>
              <DialogTitle>Mağaza menyusu</DialogTitle>
              {menu}
              <Button onClick={() => { if (save({ merchantActive: true })) go("C07/" + data.sid); }}>Vitrinə bax</Button>
            </DialogContent>
          </Dialog>
          <Dialog open={answer !== null} onOpenChange={(open) => { if (!open) closeAnswer(); }}>
            <DialogContent className="panel merchantAnswerDialog max-h-[90vh] overflow-y-auto sm:max-w-xl" aria-describedby={undefined}>
              <DialogTitle>Sorğuya bax</DialogTitle>
              {answer !== null && <Answer no={answer} close={closeAnswer} />}
            </DialogContent>
          </Dialog>
        </main>
      </div>
      <nav
        className="mobile bottom merchantBottom"
        aria-label="Mağaza panelinin mobil menyusu"
      >
        {[0, 1, 3, 4].map((i) => {
          const Icon = icons[i];
          return (
            <button
              key={i}
              aria-current={section === pages[i] ? "page" : undefined}
              onClick={() => go(pages[i])}
            >
              <Icon />
              {i === 3 ? "Stok" : labels[i]}
            </button>
          );
        })}
      </nav>
    </div>
  );
}
function Inventory() {
  const { mine, arg } = useDemo();
  const [q, search] = useState(""),
    [type, pick] = useState(""),
    [status, select] = useState(arg === "active" ? "Aktiv" : "");
  const rows = mine.filter(
    (x) =>
      (!type || type === x.type) &&
      (!status || status === x.status) &&
      (x.name + " " + x.code)
        .toLocaleLowerCase("az")
        .includes(q.toLocaleLowerCase("az")),
  );
  return (
    <>
      <div className="three">
        <label>
          Ad və ya kod
          <Input
            type="search"
            value={q}
            onChange={(e) => search(e.target.value)}
          />
        </label>
        <Pick
          label="Kateqoriya"
          values={mine.map((x) => x.type)}
          value={type}
          set={pick}
        />
        <Pick
          label="Status"
          values={mine.map((x) => x.status)}
          value={status}
          set={select}
        />
      </div>
      <div className="records">
        {rows.map((x) => (
          <div key={x.id}>
            <Mini x={x} to={"S04/" + x.id} />
            <small>{x.code}</small>
            <span>{x.color}</span>
            <span className="status">
              {x.status === "Aktiv" ? x.stock : x.status}
            </span>
            <LinkBtn outline to={"S04/" + x.id}>
              Redaktə et
            </LinkBtn>
          </div>
        ))}
        {!rows.length && <p>Nəticə tapılmadı.</p>}
      </div>
      <LinkBtn to="S03">
        <Plus />
        Yeni məhsul
      </LinkBtn>
    </>
  );
}
export async function readPhoto(file: File) {
  if (
    !["image/jpeg", "image/png", "image/webp"].includes(file.type) ||
    file.size > 5 * 1024 * 1024
  )
    throw Error("Foto");
  const bitmap = await createImageBitmap(file);
  try {
    const ratio = Math.min(1, 1440 / Math.max(bitmap.width, bitmap.height));
    const canvas = document.createElement("canvas");
    canvas.width = Math.max(1, Math.round(bitmap.width * ratio));
    canvas.height = Math.max(1, Math.round(bitmap.height * ratio));
    const ctx = canvas.getContext("2d");
    if (!ctx) throw Error("Foto");
    ctx.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
    return canvas.toDataURL("image/webp", 0.86);
  } finally {
    bitmap.close();
  }
}
function Editor() {
  const { arg, data, mine, save, shop } = useDemo();
  const edit = Boolean(arg);
  const p = edit
    ? arg !== "first"
      ? mine.find((x) => x.id === Number(arg))
      : mine[0]
    : undefined;
  const [photos, images] = useState(p?.photos || []);
  const [busy, wait] = useState(false);
  const [error, fail] = useState(false);
  const [draft, change] = useState<Record<string, string>>({});
  if (edit && !p)
    return (
      <Notice
        title="403 · Giriş məhduddur"
        note="Yalnız öz mağazanızın məhsulunu dəyişə bilərsiniz."
      >
        <LinkBtn to="S02">Siyahıya qayıt</LinkBtn>
      </Notice>
    );
  function submit(e: React.FormEvent<HTMLFormElement>) {
    const f = form(e);
    if (
      !f.name.trim() ||
      !f.code.trim() ||
      ![f.w, f.d, f.h, f.price].every((n) => Number(n) > 0) ||
      ((!p || p.photos.length > 0) && !photos.length) ||
      !f.color.trim() ||
      !f.material.trim() ||
      !f.delivery.trim() ||
      !f.warranty.trim() ||
      !f.rights
    ) {
      change(f);
      fail(true);
      return;
    }
    if (mine.some((x) => x.id !== p?.id && x.code === f.code.trim()))
      return toast.error("Bu kod artıq istifadə olunur.");
    const colors = Array.from(
      new Set(
        f.color
          .split(",")
          .map((x) => x.trim())
          .filter(Boolean),
      ),
    );
    if (!colors.length) return toast.error("Rəngi daxil edin.");
    const product: Product = {
      id: p?.id ?? data.products.length,
      sid: data.sid,
      shop: shop.name,
      type: f.type,
      name: f.name.trim() + " · " + f.type,
      code: f.code.trim(),
      room: f.room,
      w: +f.w,
      d: +f.d,
      h: +f.h,
      size: [f.w, f.d, f.h].join(" × ") + " sm",
      material: f.material,
      color: colors[0],
      colors,
      variants: p?.variants?.filter((v) => colors.slice(1).includes(v.color)),
      price: +f.price,
      delivery: f.delivery,
      warranty: f.warranty,
      desc: f.desc,
      photos,
      pic: p?.pic ?? 0,
      stock: f.stock,
      status: p?.status ?? "Yoxlamada",
      updated: date(),
    };
    if (
      save({
        products: p
          ? data.products.map((x) => (x.id === p.id ? product : x))
          : [...data.products, product],
      })
    ) {
      toast.success("Məhsul saxlanıldı");
        if (product.status !== "Aktiv") toast("Məhsul yoxlamadadır və vitrində göstərilmir.");
        go("S02");
    }
  }
  if (error)
    return (
      <Notice
        title="Natamam məlumat"
        note="Adı, kodu, şəkli, materialı, rəngi, çatdırılma və zəmanəti, müsbət ölçüləri və qiyməti daxil edin. Foto hüquqlarını təsdiqləyin."
      >
        <Button onClick={() => fail(false)}>Formaya qayıt</Button>
      </Notice>
    );
  const field = (
    label: string,
    name: string,
    value?: string | number,
    options?: string[],
    type?: string,
  ) => (
    <Field {...{ label, name, value: draft[name] ?? value, options, type }} />
  );
  return (
    <form className="stack box" noValidate onSubmit={submit}>
      <h3>01　Məhsul haqqında</h3>
      <div className="pair">
        {field("Məhsulun adı", "name", p?.name.split(" · ")[0])}
        {field(
          "Kateqoriya",
          "type",
          p?.type,
          Array.from(new Set(data.products.map((x) => x.type))),
        )}
        {field("Məhsul kodu", "code", p?.code)}
        {field("Material", "material", p?.material)}
        {field("Otaq", "room", p?.room, [
          "Qonaq otağı",
          "Yemək otağı",
          "Yataq otağı",
          "İş otağı",
          "Digər",
        ])}
        {field("Qısa təsvir", "desc", p?.desc)}
      </div>
      <div className="thumbs">
        {!photos.length && p && <Photo x={p} />}
        {photos.map((src, i) => (
          <button
            key={i}
            type="button"
            style={{
              backgroundImage: "url(" + src + ")",
              backgroundSize: "cover",
            }}
            onClick={() => images(photos.filter((_, n) => n !== i))}
          >
            <span className="bg-white p-1">Sil</span>
          </button>
        ))}
      </div>
      <label>
        Foto əlavə et · JPG, PNG, WebP · 5 MB-a qədər
        <Input
          type="file"
          accept="image/jpeg,image/png,image/webp"
          multiple
          onChange={async (e) => {
            const files = Array.from(e.target.files || []);
            e.target.value = "";
            wait(true);
            try {
              images([...photos, ...(await Promise.all(files.map(readPhoto)))]);
            } catch {
              toast.error("Faylın formatını və ölçüsünü yoxlayın.");
            } finally {
              wait(false);
            }
          }}
        />
      </label>
      <label className="row">
        <input
          type="checkbox"
          name="rights"
          defaultChecked={!!p || !!draft.rights}
        />
        Şəkillərdən istifadə hüququm var
      </label>
      <h3>02　Variant və satış məlumatı</h3>
      <div className="three">
        {field("En, sm", "w", p?.w, undefined, "number")}
        {field("Dərinlik, sm", "d", p?.d, undefined, "number")}
        {field("Hündürlük, sm", "h", p?.h, undefined, "number")}
      </div>
      <div className="pair">
        {field("Rənglər (vergüllə)", "color", p?.colors.join(", "))}
        {field("Qiymət, ₼", "price", p?.price, undefined, "number")}
        {field("Stok", "stock", p?.stock, stocks)}
        {field("Çatdırılma", "delivery", p?.delivery || "2–5 gün")}
        {field("Zəmanət", "warranty", p?.warranty || "12 ay")}
      </div>
      <div className="row">
        <Button disabled={busy}>
          {edit ? "Yadda saxla" : "Yoxlamaya göndər"}
        </Button>
        <LinkBtn to="S02" outline>
          Ləğv et
        </LinkBtn>
        {p?.status === "Aktiv" && (
          <LinkBtn to={"C03/" + p.id} outline>
            Məhsulu göstər
          </LinkBtn>
        )}
      </div>
    </form>
  );
}
function Prices() {
  const { mine, save, data, arg } = useDemo();
  const rows = mine
    .flatMap(options)
    .filter(
      (x) => x.status === "Aktiv" && (arg !== "check" || x.stock !== stocks[0]),
    );
  return (
    <form
      onSubmit={(e) => {
        const f = form(e);
        const updates = rows.filter(
          (x) =>
            x.price !== +f["price" + x.key] || x.stock !== f["stock" + x.key],
        );
        if (!updates.length) return toast("Dəyişiklik edilməyib.");
        const products = data.products.map((x) => {
          const changes = updates.filter((y) => y.id === x.id);
          if (!changes.length) return x;
          const [base, ...variants] = options(x).map((v) => ({
            color: v.color,
            price: v.price,
            stock: v.stock,
            updated: v.updated,
            ...(changes.some((y) => y.key === v.key)
              ? {
                  price: +f["price" + v.key],
                  stock: f["stock" + v.key],
                  updated: date(),
                }
              : {}),
          }));
          return { ...x, ...base, variants };
        });
        if (save({ products })) toast.success("Qiymət və stok yeniləndi");
      }}
    >
      <div className="records">
        {rows.map((x) => (
          <div key={x.key}>
            <Mini x={x} to={"S04/" + x.id} />
            <span>{x.color}</span>
            <Field
              name={"price" + x.key}
              label="Qiymət, ₼"
              type="number"
              value={x.price}
            />
            <Field
              name={"stock" + x.key}
              label="Stok"
              value={x.stock}
              options={stocks}
            />
            <small>{x.updated}</small>
          </div>
        ))}
        {!rows.length && <p>Yoxlanılacaq məhsul yoxdur.</p>}
      </div>
      <div className="row">
        {!!rows.length && <Button>Yadda saxla</Button>}
        <LinkBtn to={arg ? "S05" : "S01"} outline>
          {arg ? "Hamısına bax" : "İmtina et"}
        </LinkBtn>
      </div>
    </form>
  );
}
function Inbox({ onSelect }: { onSelect: (no: number) => void }) {
  const { inbox, all, screen, arg } = useDemo();
  const [tab, pick] = useState(arg === "new" ? 1 : 0);
  const rows = inbox
    .filter((r) => !tab || (tab === 1 ? !r.reply && !r.closed : !!r.reply))
    .slice(0, screen === "S01" ? 3 : undefined);
  return (
    <>
      {screen === "S06" && (
        <div className="row">
          {["Hamısı", "Yeni", "Cavab verilib"].map((x, i) => (
            <button
              key={x}
              className="chip"
              aria-pressed={tab === i}
              onClick={() => pick(i)}
            >
              {x}
            </button>
          ))}
        </div>
      )}
      <div className="records merchantInquiryRecords">
        {rows.map((r) => (
          <div key={r.no}>
            <Mini x={option(all[r.id], r.variant)} to={"S04/" + r.id} />
            <section className="merchantQuestionPreview">
              <small>#{r.no} · {r.variant}</small>
              <b>{r.question}</b>
              {r.note && <p>{r.note}</p>}
            </section>
            <span className="merchantInquiryStatus" data-status={r.closed ? "closed" : r.reply ? "answered" : "new"}>
              {r.closed ? "Bağlanıb" : r.reply ? "Cavab verilib" : "Yeni"}
            </span>
            <Button variant="outline" onClick={() => onSelect(r.no)}>
              {r.reply || r.closed ? "Bax" : "Cavab yaz"}
            </Button>
          </div>
        ))}
        {!rows.length && <p>Bu bölmədə sorğu yoxdur.</p>}
      </div>
    </>
  );
}
function Answer({ no, close }: { no: number; close: () => void }) {
  const { inbox, all, data, save } = useDemo();
  const r = inbox.find((x) => x.no === no);
  if (!r)
    return (
      <Notice title="Sorğu tapılmadı" note="Mağazanın sorğularına qayıdın.">
        <LinkBtn to="S06">Sorğular</LinkBtn>
      </Notice>
    );
  const p = option(all[r.id], r.variant);
  return (
    <div className="stack merchantAnswer">
      <section className="merchantAnswerProduct">
        <Photo x={p} />
        <section>
          <small>Sorğu #{r.no}</small>
          <h3>{p.name} · {r.variant}</h3>
          <small>{p.code} · {p.size}</small>
          <b>{p.price} ₼</b>
        </section>
      </section>
      <section className="merchantQuestion">
        <small><MessagesSquare aria-hidden /> Alıcının sualı</small>
        <h3>{r.question}</h3>
        <p>{r.note || "Alıcı əlavə qeyd yazmayıb."}</p>
      </section>
      {r.reply || r.closed ? (
        <>
          {r.reply && (
            <>
              <b>
                {r.reply.price} ₼ · {r.reply.stock} · {r.reply.delivery}
              </b>
              <p>{r.reply.text}</p>
            </>
          )}
          {r.closed && <p>Sorğu bağlanıb.</p>}
          <div className="row">
            <Button onClick={close}>Bağla</Button>
          </div>
        </>
      ) : (
        <form
          className="stack"
          onSubmit={(e) => {
            const f = form(e);
            const reply = {
              price: +f.price,
              stock: f.stock,
              delivery: f.delivery,
              text: f.text,
              date: date(),
            };
            if (
              save({
                requests: data.requests.map((x) =>
                  x.no === r.no ? { ...x, reply } : x,
                ),
              })
            ) {
              toast.success("Cavab göndərildi");
              close();
            }
          }}
        >
          <div className="pair">
            <Field label="Stok" name="stock" options={stocks} value={p.stock} />
            <Field
              label="Cari qiymət, ₼"
              type="number"
              name="price"
              value={p.price}
            />
          </div>
          <Field label="Çatdırılma" name="delivery" value={p.delivery} />
          <label>Alıcıya cavab<textarea name="text" required rows={4} placeholder="Alıcının sualına aydın və konkret cavab yazın." /></label>
          <div className="row">
            <Button>
              Cavabı göndər <ArrowRight />
            </Button>
            <Button type="button" variant="outline" onClick={close}>Geri</Button>
          </div>
        </form>
      )}
    </div>
  );
}
function SettingsForm() {
  const { shop, data, save } = useDemo();
  const [photos, setPhotos] = useState(shop.photos || []);
  const labels: Record<string, string> = {
        name: "Mağaza adı",
        city: "Şəhər",
        address: "Ünvan",
        time: "İş saatları",
        phone: "Telefon",
        email: "İş e-poçtu",
        delivery: "Çatdırılma şərtləri",
        about: "Haqqımızda", owner: "Ad və soyad", role: "Rol", language: "Dil",
      };
  return (
    <form
      className="box stack"
      onSubmit={(e) => {
        const f = form(e);
        const next = {
          ...shop,
          ...f,
          photos,
          notify: !!f.notify,
        };
        if (
          save({
            stores: data.stores.map((s, i) => (data.sid === i ? next : s)),
          })
        )
          toast.success("Dəyişikliklər saxlanıldı");
      }}
    >
      <div className="pair">
        {Object.entries(labels).map(([k, v]) => (
          <Field
            key={k}
            label={v}
            name={k}
            value={String(shop[k as keyof typeof shop])}
            type={k === "email" ? "email" : "text"}
            options={
              k === "language"
                ? ["Azərbaycan dili"]
                : k === "role"
                  ? ["Mağaza sahibi", "Menecer"]
                  : undefined
            }
          />
        ))}
      </div>
      <StorePhotoEditor photos={photos} setPhotos={setPhotos} name={shop.name} readPhoto={readPhoto} />
      {(
        <label className="row">
          <input type="checkbox" name="notify" defaultChecked={shop.notify} />
          Yeni sorğu bildirişləri
        </label>
      )}
      <div className="row">
        <Button>Yadda saxla</Button>
        <Button type="button" variant="outline" onClick={() => { if (save({ merchantActive: true })) go("L04/shop"); }}>Şifrəni dəyiş</Button>
      </div>
    </form>
  );
}
