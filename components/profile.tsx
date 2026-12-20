import { go, useDemo } from "@/lib/demo";
import { useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  Bell,
  Check,
  ChevronRight,
  Eye,
  EyeOff,
  Heart,
  LifeBuoy,
  LockKeyhole,
  MapPin,
  Package,
  ChevronDown,
  LogOut,
  MessagesSquare,
  ScanLine,
  Store,
  UserRound,
} from "lucide-react";
import { Button } from "./ui/button";
import { Brand, Field, HomeBack, LinkBtn, Photo, Title, form } from "./common";
import { toast } from "sonner";
import { Dialog, DialogContent, DialogTitle } from "./ui/dialog";
const auth: Record<string, [string, string]> = {
  L01: ["Daxil ol", "Daxil ol"],
  L02: ["Hesab yarat", "Davam et"],
  L03: ["E-poçtu təsdiqlə", "Təsdiqlə"],
  L04: ["Şifrəni bərpa et", "Davam et"],
  L05: ["Yeni şifrə", "Şifrəni yenilə"],
  L06: ["Mağaza girişi", "Panelə daxil ol"],
  L07: ["Mağaza müraciəti", "Müraciəti göndər"],
  L08: ["Müraciətin statusu", "Girişə qayıt"],
};
function MerchantLogin() {
  const { data, live, save } = useDemo();
  const [shopIndex, selectShop] = useState(
    data.stores[data.sid] ? data.sid : 0,
  );
  const shop = data.stores[shopIndex];
  const [email, setEmail] = useState(shop.email);
  const [manual, setManual] = useState(false);
  const [visible, setVisible] = useState(false);
  const [error, setError] = useState("");
  const emailIndex = data.stores.findIndex(
    (store) => store.email.toLowerCase() === email.trim().toLowerCase(),
  );
  const previewIndex = manual && emailIndex >= 0 ? emailIndex : shopIndex;
  const preview = data.stores[previewIndex];
  const products = live.filter((item) => item.sid === previewIndex);
  const productIds = new Set(
    data.products
      .filter((item) => item.sid === previewIndex)
      .map((item) => item.id),
  );
  const pending = data.requests.filter(
    (request) =>
      productIds.has(request.id) && !request.reply && !request.closed,
  ).length;

  function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (manual && emailIndex < 0) {
      setError(
        "Demo mağazanın e-poçt ünvanını daxil edin və ya yuxarıdan mağaza seçin.",
      );
      return;
    }
    if (save({ sid: manual ? emailIndex : shopIndex, merchantActive: true })) go("S01");
  }

  return (
    <main className="merchantLogin">
      <div className="merchantLoginTop">
        <Brand />
        <a href="#C01">
          <ArrowLeft aria-hidden /> Ana səhifə
        </a>
      </div>
      <div className="merchantLoginLayout">
        <form className="merchantLoginForm" onSubmit={submit}>
          <div className="loginIntro">
            <span className="loginMark">
              <Store aria-hidden />
            </span>
            <h1>Mağaza panelinə daxil ol</h1>
            <p>Demo mağaza seçin və ya nümunə iş e-poçtu ilə daxil olun.</p>
          </div>
          <fieldset className="loginStores">
            <legend>Demo mağaza seçin</legend>
            {data.stores.map((store, i) => (
              <label key={i}>
                <input
                  type="radio"
                  name="demoStore"
                  checked={shopIndex === i}
                  onChange={() => {
                    selectShop(i);
                    setEmail(store.email);
                    setError("");
                  }}
                />
                <span className="loginStoreName">
                  <b>{store.name}</b>
                  <small>{store.address || store.city}</small>
                </span>
                <span className="loginRadio">
                  <Check aria-hidden />
                </span>
              </label>
            ))}
          </fieldset>
          <div className="loginManual">
            <button
              type="button"
              className="loginDisclosure"
              aria-expanded={manual}
              aria-controls="login-credentials"
              onClick={() => {
                setManual(!manual);
                setError("");
                setVisible(false);
              }}
            >
              <LockKeyhole aria-hidden /> E-poçtla daxil ol{" "}
              <ChevronDown aria-hidden />
            </button>
            <div
              className="loginCredentials"
              id="login-credentials"
              hidden={!manual}
            >
              <label className="loginField">
                İş e-poçtu
                <input
                  type="email"
                  name="email"
                  required={manual}
                  disabled={!manual}
                  autoComplete="username"
                  value={email}
                  aria-invalid={Boolean(error)}
                  aria-describedby={error ? "shop-email-error" : undefined}
                  onChange={(event) => {
                    setEmail(event.target.value);
                    setError("");
                  }}
                />
              </label>
              {error && (
                <p className="loginError" id="shop-email-error" role="alert">
                  {error}
                </p>
              )}
              <div className="loginField">
                <label htmlFor="shop-password">Şifrə</label>
                <div className="loginPassword">
                  <input
                    id="shop-password"
                    type={visible ? "text" : "password"}
                    name="password"
                    placeholder="Ən azı 6 simvol"
                    minLength={6}
                    required={manual}
                    disabled={!manual}
                    autoComplete="current-password"
                  />
                  <button
                    type="button"
                    aria-controls="shop-password"
                    aria-label={visible ? "Şifrəni gizlət" : "Şifrəni göstər"}
                    onClick={() => setVisible(!visible)}
                  >
                    {visible ? <EyeOff aria-hidden /> : <Eye aria-hidden />}
                  </button>
                </div>
              </div>
              <a href="#L04/shop">Şifrəni unutdum</a>
              <small>Demo rejimi · Həqiqi şifrənizi daxil etməyin.</small>
            </div>
          </div>
          <Button className="loginSubmit">
            {manual ? "Panelə daxil ol" : "Demo paneli aç"}{" "}
            <ArrowRight aria-hidden />
          </Button>
          <div className="loginLinks">
            <a href="#L07">
              Mağazanızı əlavə edin <ChevronRight aria-hidden />
            </a>
            {data.application && <small role="status">Müraciət: {data.application} · yoxlamadadır</small>}
          </div>
        </form>
        <aside className="loginPreview" aria-label="Mağaza panelinin önbaxışı">
          <div className="loginPreviewHead">
            <span>Panel önbaxışı</span>
            <a href={"#C07/" + previewIndex}>
              Vitrinə bax <ArrowRight aria-hidden />
            </a>
          </div>
          <div className="loginPreviewBody" key={previewIndex}>
            <div className="loginPreviewTitle" role="status">
              <span>
                <MapPin aria-hidden /> {preview.city}
                {preview.address && " · " + preview.address}
              </span>
              <h2>{preview.name}</h2>
            </div>
            <div className="loginMetrics">
              <div>
                <Package aria-hidden />
                <b>{products.length}</b>
                <small>Aktiv məhsul</small>
              </div>
              <div>
                <MessagesSquare aria-hidden />
                <b>{pending}</b>
                <small>Yeni sorğu</small>
              </div>
            </div>
            {products.length > 0 && (
              <div className="loginProductPreview">
                {products.slice(0, 2).map((item) => (
                  <a key={item.id} href={"#C03/" + item.id}>
                    <Photo x={item} />
                    <span>{item.name}</span>
                  </a>
                ))}
              </div>
            )}
          </div>
        </aside>
      </div>
    </main>
  );
}

export function Auth() {
  const { screen } = useDemo();
  return screen === "L06" ? <MerchantLogin /> : <AccountAuth />;
}

function AccountAuth() {
  const { screen, arg, detail, save, data } = useDemo();
  const s = screen === "L02" && arg === "verify" ? "L03"
    : screen === "L04" && detail === "reset" ? "L05" : screen;
  const [title, cta] = auth[s];
  const seller = ["L06", "L07", "L08"].includes(s) || arg === "shop";
  const login = seller ? "L06" : "L01";
  const a = data.account;
  const [privacy, setPrivacy] = useState(false);
  const [error, setError] = useState("");
  function submit(e: React.FormEvent<HTMLFormElement>) {
    const f = form(e);
    setError("");
    if ((s === "L02" || s === "L05") && f.password !== f.repeat) {
      setError("Şifrələr eyni deyil.");
      return;
    }
    if (s === "L02" && f.name.trim().length < 2) {
      setError("Ad və soyadınızı düzgün daxil edin.");
      return;
    }
    if (s === "L07") {
      if (f.phone.replace(/\D/g, "").length < 9 || !f.name.trim() || !f.address.trim() || !f.owner.trim()) {
        setError("Mağaza məlumatlarını və əlaqə nömrəsini düzgün daxil edin.");
        return;
      }
      if (save({ application: f.name.trim(), applicationDetails: {
        name: f.name.trim(), address: f.address.trim(), phone: f.phone.trim(),
        email: f.email.trim(), count: f.count, owner: f.owner.trim(),
      } })) {
        toast.success("Müraciətiniz göndərildi");
        go("L06");
      }
      return;
    }
    if (s === "L04") return go(seller ? "L05/shop" : "L05");
    if (s === "L05" || s === "L08") {
      if (s === "L05") toast.success("Şifrə yeniləmə sınağı tamamlandı.");
      return go(seller && data.merchantActive ? "S08" : login);
    }
    if (s === "L03" && f.code !== "123456")
      return setError("Demo kodu 123456-dır.");
    if (
      save({
        account: {
          ...a,
          email: f.email || a.email || "demo@example.com",
          name: f.name || a.name || "Demo alıcı",
          active: s !== "L02",
        },
      })
    )
      go(s === "L02" ? "L03" : "C12");
  }
  return (
    <div className="auth">
      <div className="intro">
        <Brand />
        <div>
          <small>{seller ? "MAĞAZA PANELİ" : "ALICI HESABI"}</small>
          <h1>
            {seller ? "Məhsullar və sorğular" : "Seçimlərini bir yerdə saxla"}
          </h1>
          <p>
            {seller
              ? "Qiymət və stoku yenilə, alıcıların suallarını cavablandır."
              : "Bəyəndiyin mebellərə qayıt və mağazaların cavablarını izlə."}
          </p>
        </div>
        <button onClick={() => go()}>← Ana səhifə</button>
      </div>
      <div className="authbody">
        <form className="stack accountAuthForm" onSubmit={submit}>
          <h2>{title}</h2>
          <small>
            Demo rejimi · Yalnız nümunə məlumatlardan istifadə edin. Şifrə
            saxlanılmır, e-poçt göndərilmir.
          </small>
          {s === "L02" && (
            <label>Ad və soyad<input name="name" autoComplete="name" required minLength={2} placeholder="Ad və soyad" /></label>
          )}
          {s === "L07" && (
            <>
              <Field label="Mağaza adı" name="name" />
              <Field label="Əlaqələndirici şəxs" name="owner" />
              <Field label="Mağazanın ünvanı" name="address" />
              <label>Əlaqə nömrəsi<input name="phone" type="tel" autoComplete="tel" placeholder="+994 XX XXX XX XX" required /></label>
              <Field label="Təxmini məhsul sayı" name="count" type="number" />
            </>
          )}
          {["L01", "L02", "L04", "L07"].includes(s) && (
            <label>{seller ? "İş e-poçtu" : "E-poçt"}
              <input name="email" type="email" autoComplete={s === "L01" ? "username" : "email"}
                defaultValue={s === "L01" || s === "L02" ? a.email : ""} placeholder="ad@example.com" required />
            </label>
          )}
          {["L01", "L02", "L05"].includes(s) && (
            <AuthPassword name="password" label={s === "L05" ? "Yeni şifrə" : "Şifrə"} current={s === "L01"} />
          )}
          {(s === "L05" || s === "L02") && (
            <AuthPassword label="Şifrəni təkrarla" name="repeat" />
          )}
          {s === "L03" && (
            <label>6 rəqəmli kod<input name="code" inputMode="numeric" autoComplete="one-time-code" pattern="[0-9]{6}" maxLength={6} placeholder="123456" required /><small>Demo kodu: 123456</small></label>
          )}
          {s === "L08" && (
            <>
              <b>{data.application || "Mağaza"} · №1046</b>
              <p>Test müraciəti yoxlamadadır.</p>
            </>
          )}
          {(s === "L02" || s === "L07") && (
            <section className="authConsent"><label><input type="checkbox" required name="terms" /> Demo istifadə şərtlərini oxudum və qəbul edirəm.</label>
              <button type="button" className="under" onClick={() => setPrivacy(true)}>Məxfilik və şərtlər</button>
            </section>
          )}
          {error && <p className="loginError" role="alert">{error}</p>}
          <Button>{cta}</Button>
          <div className="row">
            {s === "L01" ? (
              <>
                <button
                  type="button"
                  onClick={() => go(seller ? "L07" : "L02")}
                >
                  {seller ? "Mağazanı qeydiyyatdan keçir" : "Hesab yarat"}
                </button>
                <button
                  type="button"
                  onClick={() => go(seller ? "L04/shop" : "L04")}
                >
                  Şifrəni unutdum
                </button>
              </>
            ) : (
              <button
                type="button"
                onClick={() => go(s === "L03" ? "L02" : seller && data.merchantActive ? "S08" : login)}
              >
                {s === "L03" ? "E-poçtu dəyiş" : seller && data.merchantActive ? "Panelə qayıt" : "Daxil ol"}
              </button>
            )}
          </div>
        </form>
        <PrivacyDialog open={privacy} onOpenChange={setPrivacy} />
      </div>
    </div>
  );
}
function AuthPassword({ name, label, current = false }: { name: string; label: string; current?: boolean }) {
  const [visible, setVisible] = useState(false);
  return (
    <section className="loginField">
      <label htmlFor={"auth-" + name}>{label}</label>
      <div className="loginPassword">
        <input id={"auth-" + name} name={name} type={visible ? "text" : "password"}
          autoComplete={current ? "current-password" : "new-password"} minLength={6} required placeholder="Ən azı 6 simvol" />
        <button type="button" onClick={() => setVisible(!visible)} aria-label={visible ? "Şifrəni gizlət" : "Şifrəni göstər"} aria-controls={"auth-" + name}>
          {visible ? <EyeOff aria-hidden /> : <Eye aria-hidden />}
        </button>
      </div>
    </section>
  );
}
export function Profile() {
  const { data, save, arg } = useDemo();
  const account = data.account;
  const notifications = Boolean(arg);
  const [name, setName] = useState(account.name);
  const [email, setEmail] = useState(account.email);
  const [notify, setNotify] = useState(account.notify);
  const [saved, setSaved] = useState(false);
  const changed = notifications
    ? notify !== account.notify
    : name !== account.name || email !== account.email;
  const initials = account.name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((word) => Array.from(word)[0])
    .join("")
    .toLocaleUpperCase("az");
  const tabs = [
    {
      to: "C12",
      label: "Şəxsi məlumatlar",
      icon: UserRound,
      active: !notifications,
    },
    {
      to: "C12/notify",
      label: "Bildirişlər",
      icon: Bell,
      active: notifications,
    },
  ];
  const links = [
    {
      to: "C10",
      label: "Sorğularım",
      icon: MessagesSquare,
      count: data.requests.length,
    },
    { to: "C05", label: "Seçilmişlər", icon: Heart, count: data.saved.length },
    { to: "A01/scan", label: "Otağı skan et", icon: ScanLine },
    { to: "C13", label: "Dəstək", icon: LifeBuoy },
    { to: data.merchantActive ? "S01" : "L06", label: data.merchantActive ? "Mağaza paneli" : "Mağaza girişi", icon: Store },
  ];
  function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!changed) return;
    const next = notifications
      ? { ...account, notify }
      : { ...account, name: name.trim(), email: email.trim() };
    if (!save({ account: next })) return;
    setName(next.name);
    setEmail(next.email);
    setSaved(true);
  }

  return (
    <div className="profilePage">
      <HomeBack />
      <div className="profileHeader">
        <span className="profileAvatar" aria-hidden>
          {initials || <UserRound />}
        </span>
        <div>
          <h1>Hesabım</h1>
          <p>{account.active ? account.email : "Qonaq hesabı"}</p>
        </div>
        {!account.active && (
          <LinkBtn to="L01">
            Daxil ol <ArrowRight aria-hidden />
          </LinkBtn>
        )}
      </div>
      <div className="profileLayout">
        <nav className="profileLinks" aria-label="Hesab keçidləri">
          {links.map(({ to, label, icon: Icon, count }) => (
            <a key={to} href={"#" + to}>
              <Icon aria-hidden />
              <span>{label}</span>
              {count !== undefined && <small>{count}</small>}
              <ChevronRight aria-hidden />
            </a>
          ))}
          {account.active && (
            <button
              type="button"
              onClick={() => {
                if (save({ account: { ...account, active: false } })) go();
              }}
            >
              <LogOut aria-hidden /> Çıxış
            </button>
          )}
        </nav>
        <div className="profileSettings">
          <nav className="profileTabs" aria-label="Hesab ayarları">
            {tabs.map(({ to, label, icon: Icon, active }) => (
              <a
                key={to}
                href={"#" + to}
                aria-current={active ? "page" : undefined}
              >
                <Icon aria-hidden />
                {label}
              </a>
            ))}
          </nav>
          <form onSubmit={submit} className="profileForm">
            {notifications ? (
              <label className="profileSwitch">
                <span>
                  <b>Mağaza cavabları</b>
                  <small>
                    Sorğularınıza gələn cavablar üçün bildiriş ayarı.
                  </small>
                </span>
                <input
                  type="checkbox"
                  role="switch"
                  checked={notify}
                  onChange={(event) => {
                    setNotify(event.target.checked);
                    setSaved(false);
                  }}
                />
              </label>
            ) : (
              <>
                <label>
                  Ad və soyad
                  <input
                    name="name"
                    autoComplete="name"
                    value={name}
                    required
                    onChange={(event) => {
                      setName(event.target.value);
                      setSaved(false);
                    }}
                  />
                </label>
                <label>
                  E-poçt
                  <input
                    type="email"
                    name="email"
                    autoComplete="email"
                    value={email}
                    required
                    onChange={(event) => {
                      setEmail(event.target.value);
                      setSaved(false);
                    }}
                  />
                </label>
              </>
            )}
            <div className="profileFormActions">
              <small role="status">
                {saved
                  ? "Yadda saxlanıldı"
                  : "Ayarlar bu brauzerdə saxlanılır."}
              </small>
              <Button disabled={!changed}>
                {saved ? <Check aria-hidden /> : null}{" "}
                {saved ? "Saxlanıldı" : "Yadda saxla"}
              </Button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
const faq = [
  [
    "Stoku kim təsdiqləyir?",
    "Sorğunu seçdiyiniz məhsulun mağazası cavablandırır.",
  ],
  [
    "Sorğu sifariş sayılırmı?",
    "Xeyr. Qiyməti və mövcudluğu dəqiqləşdirirsiniz.",
  ],
  ["Ölçü nəyi göstərir?", "En, dərinlik və hündürlük santimetrlə göstərilir."],
  [
    "Otaq görünüşü dəqiqdirmi?",
    "Önbaxış nümunədir. Alışdan əvvəl ölçüləri mağaza ilə yoxlayın.",
  ],
];
const merchantFaq = [
  ["Məhsulu necə əlavə edə bilərəm?", "Paneldə Yeni məhsul bölməsindən şəkil, ölçü, qiymət və stok məlumatlarını daxil edin."],
  ["Stok və qiyməti necə yeniləyim?", "Qiymət və stok bölməsində müvafiq məhsulu dəyişin və yadda saxlayın."],
  ["Alıcının sorğusuna necə cavab verim?", "Sorğular bölməsində Cavab yaz düyməsini seçin, stok, qiymət, çatdırılma və cavabınızı qeyd edin."],
  ["Sorğu satış hesab olunurmu?", "Xeyr. Sorğu məhsulun mövcudluğu və qiymətini dəqiqləşdirmək üçündür. Demo versiyada sifariş və ödəniş yoxdur."],
];
function PrivacyText() {
  return (
    <section className="stack privacyText">
      <h3>İstifadə şərtləri</h3>
      <p>Qiymətlər, mağazalar və sorğular nümunədir. Sifariş və ödəniş qəbul edilmir.</p>
      <h3>Məxfilik</h3>
      <p>Demo məlumatları bu brauzerdə saxlanılır. Həqiqi şəxsi məlumatları və şifrələri daxil etməyin.</p>
      <h3>Foto istifadəsi</h3>
      <p>Yalnız istifadə icazəniz olan fotoları seçin. Otaq fotosu yaddaşda, məhsul fotoları brauzerdə qalır.</p>
      <h3>Brauzer yaddaşı</h3>
      <p>Siyahıları və test sorğularını silmək üçün saytın brauzer məlumatlarını təmizləyin.</p>
    </section>
  );
}
function PrivacyDialog({ open, onOpenChange }: { open: boolean; onOpenChange: (open: boolean) => void }) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="panel max-h-[90vh] overflow-y-auto sm:max-w-xl" aria-describedby={undefined}>
        <DialogTitle>Məxfilik və istifadə şərtləri</DialogTitle>
        <PrivacyText />
        <Button type="button" onClick={() => onOpenChange(false)}>Bağla</Button>
      </DialogContent>
    </Dialog>
  );
}
export function Support({ seller = false }: { seller?: boolean }) {
  const { data, save, screen } = useDemo();
  const [privacy, setPrivacy] = useState(false);
  if (screen === "C14")
    return (
      <>
        <Title
          title="Məxfilik və istifadə şərtləri"
          sub="Prototip üçün məlumat"
        />
        <div className="box stack">
          <PrivacyText />
          <LinkBtn to="C01">Bağla</LinkBtn>
        </div>
      </>
    );
  return (
    <>
      {!seller && (
        <Title
          title="Haqqımızda və dəstək"
          sub="STRUKTUR yerli mağazaların mebellərini ölçü və qiymət üzrə müqayisə etməyə kömək edir."
        />
      )}
      <div className="pair supportLayout">
        <section className="box stack supportFaq">
          <h3>Tez-tez verilən suallar</h3>
          {(seller ? merchantFaq : faq).map(([q, a]) => (
            <details key={q}>
              <summary>{q}<ChevronDown aria-hidden /></summary>
              <p>{a}</p>
            </details>
          ))}
          <Button type="button" variant="outline" onClick={() => setPrivacy(true)}>
            Məxfilik və şərtlər
          </Button>
        </section>
        <form
          className="box stack"
          onSubmit={(e) => {
            const f = form(e);
            if (
              save({
                tickets: [
                  ...data.tickets,
                  [
                    seller ? data.sid : "Alıcı",
                    f.topic,
                    f.code || "",
                    f.message,
                  ].join(" · "),
                ],
              })
            ) {
              toast.success("Test müraciəti bu brauzerdə saxlanıldı.");
              e.currentTarget.reset();
            }
          }}
        >
          <h3>Bizə yazın</h3>
          <Field name="topic" label="Mövzu" />
          {seller && <Field label="Məhsul kodu" name="code" optional />}
          <Field name="message" label="Müraciət" type="area" />
          <Button>Test müraciəti yarat</Button>
        </form>
      </div>
      <PrivacyDialog open={privacy} onOpenChange={setPrivacy} />
    </>
  );
}
