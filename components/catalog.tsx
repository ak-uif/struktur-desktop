import { useRef, useState } from "react";
import {
  Archive, Armchair, ArrowDownUp, ArrowLeft, ArrowRight, BedDouble, Box, Check,
  ChevronDown, ChevronUp, CircleCheck, CircleX, Clock,
  Gem, Grid2X2, House, Layers, LibraryBig, MapPin, Palette, Ruler, Shirt, Sofa,
  SlidersHorizontal, Store, TreePine, Wallet, X,
} from "lucide-react";
import { Select } from "radix-ui";
import { RoomHero, RoomTutorial, StoreShowcase } from "./home-details";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Dialog, DialogContent, DialogTitle } from "./ui/dialog";
import { categories, filters, keys, type Filter } from "@/lib/catalog";
import { options, go, useDemo } from "@/lib/demo";
import { Cards, All, Seller, LinkBtn, Notice } from "./common";

const primaryFilters = ["type", "price", "color", "material", "shop"] as const;
const priceLimits = ["250", "500", "1000", "1500", "2000"];
const pageSize = 8;
type FilterKind = keyof Filter | "sort" | "area";
type FilterOption = { value: string; label: string };
const allValue = "__all__";

export const swatches: Record<string, string> = {
  Qoz: "#75513b", Ağ: "#fffdf9", Qara: "#292622", Bej: "#d1bda3",
  Palıd: "#c69a65", Konyak: "#a96837", Krem: "#eadbc3",
  Yaşıl: "#6d7950", Kərpic: "#ac624c",
};

function FurnitureIcon({ name }: { name: string }) {
  if (name === "Masa") return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d="M3 7h18l1 4H2zM5 11l-1 9M19 11l1 9" /></svg>;
  if (name === "Stul") return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d="M7 12V5a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v7M5 12h14v4H5zM7 16l-1 5m11-5 1 5" /></svg>;
  if (name === "Dolab") return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden><rect x="4" y="3" width="16" height="17" rx="1"/><path d="M12 3v17m-2-9v2m4-2v2M6 20v2m12-2v2"/></svg>;
  if (name === "Puf") return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden><ellipse cx="12" cy="7" rx="8" ry="4"/><path d="M4 7v10c0 2 3.6 4 8 4s8-2 8-4V7"/></svg>;
  const Icon = name === "Yataq" ? BedDouble : name === "Kreslo" ? Armchair : name === "Komod" ? Archive : name === "Divan" ? Sofa : name === "Rəf" ? LibraryBig : Grid2X2;
  return <Icon aria-hidden />;
}

function FilterIcon({ kind, value }: { kind: FilterKind; value?: string }) {
  if (kind === "type" && value) return <FurnitureIcon name={value} />;
  if (kind === "room" && value === "Yemək otağı") return <FurnitureIcon name="Masa" />;
  if (kind === "color" && value && swatches[value]) {
    return <i className="filterSwatch" style={{ backgroundColor: swatches[value] }} aria-hidden />;
  }
  const Icon = kind === "type" ? Grid2X2
    : kind === "price" ? Wallet
    : kind === "color" ? Palette
    : kind === "shop" ? Store
    : kind === "area" ? MapPin
    : kind === "sort" ? ArrowDownUp
    : kind === "room" ? value === "Yataq otağı" ? BedDouble : value === "Qonaq otağı" ? Sofa : value === "İş otağı" ? LibraryBig : House
    : kind === "stock" ? value === "Mövcuddur" ? CircleCheck : value === "Stokda yoxdur" ? CircleX : value === "Təsdiq gözləyir" ? Clock : Box
    : kind === "material" ? value === "Ağac" ? TreePine : value === "Parça" ? Shirt : value === "Daş" ? Gem : Layers
    : Ruler;
  return <Icon aria-hidden />;
}

export function FilterSelect({ kind, label, placeholder, allLabel = "Hamısı", value, options, onChange }: {
  kind: FilterKind;
  label: string;
  placeholder: string;
  allLabel?: string;
  value: string;
  options: FilterOption[];
  onChange: (value: string) => void;
}) {
  const selectedLabel = options.find((option) => option.value === value)?.label || value;
  return (
    <Select.Root value={value || allValue} onValueChange={(newValue) => onChange(newValue === allValue ? "" : newValue)}>
      <Select.Trigger className="filterSelectTrigger" aria-label={label}>
        <FilterIcon kind={kind} value={value} />
        <Select.Value>{value ? selectedLabel : placeholder}</Select.Value>
        <Select.Icon><ChevronDown aria-hidden /></Select.Icon>
      </Select.Trigger>
      <Select.Portal>
        <Select.Content className="filterSelectMenu" position="popper" align="start" sideOffset={6} collisionPadding={12}>
          <Select.ScrollUpButton className="filterSelectScroll"><ChevronUp aria-hidden /></Select.ScrollUpButton>
          <Select.Viewport className="filterSelectViewport">
            <Select.Item className="filterSelectItem filterSelectAll" value={allValue}>
              <Select.ItemText>{allLabel}</Select.ItemText>
              <Select.ItemIndicator className="filterSelectCheck"><Check aria-hidden /></Select.ItemIndicator>
            </Select.Item>
            {options.map((option) => (
              <Select.Item key={option.value} className="filterSelectItem" value={option.value}>
                <FilterIcon kind={kind} value={option.value} />
                <Select.ItemText>{option.label}</Select.ItemText>
                <Select.ItemIndicator className="filterSelectCheck"><Check aria-hidden /></Select.ItemIndicator>
              </Select.Item>
            ))}
          </Select.Viewport>
          <Select.ScrollDownButton className="filterSelectScroll"><ChevronDown aria-hidden /></Select.ScrollDownButton>
        </Select.Content>
      </Select.Portal>
    </Select.Root>
  );
}
export function catalog(f: Filter = {}, q = "") {
  go("C02/" + encodeURIComponent(new URLSearchParams({ ...f, q }).toString()));
}
export function Catalog({
  query,
  search,
}: {
  query: string;
  search: (q: string) => void;
}) {
  const { screen, arg, detail, live: items } = useDemo();
  const params = new URLSearchParams(
    new URLSearchParams("v=" + (arg || "")).get("v") || "",
  );
  const page = screen !== "C01";
  const [f, filter] = useState<Filter>(
    screen === "C16"
      ? { type: "Masa" }
      : Object.fromEntries(
          keys.filter((k) => params.has(k)).map((k) => [k, params.get(k)]),
        ),
  );
  const [sort, order] = useState("");
  const [count, more] = useState(pageSize);
  const [modal, open] = useState(detail === "filters");
  const filterTrigger = useRef<HTMLButtonElement>(null);
  const activeFilters = keys.filter((key) => Boolean(f[key]));
  function updateFilter(key: (typeof keys)[number], value: string) {
    filter((current) => ({ ...current, [key]: value }));
    more(pageSize);
  }
  function clear() {
    filter({});
    search("");
    more(pageSize);
  }

  const variants = items.flatMap(options);
  const result = variants.filter(
    (row) =>
      [row.name, row.shop, row.color, row.type]
        .join(" ")
        .toLocaleLowerCase("az")
        .includes(query.trim().toLocaleLowerCase("az")) &&
      keys.every(
        (k) =>
          !f[k] ||
          (typeof row[k] === "number"
            ? row[k] <= Number(f[k])
            : row[k] === f[k]),
      ),
  );
  const seen = new Set<number>();
  const unique = result.filter((x) => !seen.has(x.id) && seen.add(x.id));
  if (sort) unique.sort((a, b) => (a.price - b.price) * Number(sort));
  const extraFilters = activeFilters.filter((key) => !primaryFilters.some((primary) => primary === key));
  function valuesFor(k: keyof Filter) {
    return Array.from(new Set([...variants.map((x) => String(x[k])), ...(f[k] ? [f[k]] : [])])).filter(Boolean);
  }
  function choicesFor(k: keyof Filter): FilterOption[] {
    if (k === "price") {
      return Array.from(new Set([...priceLimits, ...(f.price ? [f.price] : [])]))
        .sort((a, b) => Number(a) - Number(b))
        .map((price) => ({ value: price, label: `${price} ₼-dək` }));
    }
    return valuesFor(k).map((value) => ({ value, label: value }));
  }
  const fieldset = (
    <div className="filters">
      {keys.map((k) => (
        <label key={k}>
          {filters[k]}
          {["price", "w", "d", "h"].includes(k) ? (
            <span className="filterNumberField">
              <FilterIcon kind={k} />
              <Input
                type="number"
                min={0}
                placeholder="Maksimum"
                value={f[k] || ""}
                onChange={(e) => updateFilter(k, e.target.value)}
              />
            </span>
          ) : (
            <FilterSelect
              kind={k}
              label={filters[k]}
              placeholder="Hamısı"
              value={f[k] || ""}
              options={choicesFor(k)}
              onChange={(value) => updateFilter(k, value)}
            />
          )}
        </label>
      ))}
      <Button variant="outline" onClick={clear}>
        Filtrləri təmizlə
      </Button>
    </div>
  );
  return !page ? (
    <>
      <RoomHero items={items} />
      <section>
        <h2>Kateqoriyalar</h2>
        <div className="categories">
          {categories.map((type, i) => (
            <button key={type} onClick={() => catalog({ type })}>
              {type}
              <span
                style={{
                  backgroundPosition:
                    (i % 3) * 50 + "% " + Math.floor(i / 3) * 100 + "%",
                }}
              />
            </button>
          ))}
        </div>
      </section>
      <div className="mobile shortcuts">
        <All />
        <Seller />
      </div>
      <section>
        <div className="heading">
          <h2>Kataloqdan seçim</h2>
          <button onClick={() => catalog()}>
            Hamısına bax <ArrowRight />
          </button>
        </div>
        <Cards rows={items.slice(0, 4)} />
      </section>
      <RoomTutorial />
      <StoreShowcase />
    </>
  ) : (
    <>
      <div className="catalogIntro">
        <a className="catalogHome" href="#C01">
          <ArrowLeft aria-hidden />
          Ana səhifə
        </a>
        <h1>{f.type === "Masa" ? "Masalar" : f.type || "Bütün mebellər"}</h1>
      </div>
      <section className="catalogFilterBar" aria-label="Əsas filtrlər">
        {primaryFilters.map((k) => (
          <FilterSelect
            key={k}
            kind={k}
            label={k === "price" ? "Maksimum qiymət" : filters[k]}
            placeholder={k === "price" ? "Qiymət" : filters[k]}
            value={f[k] || ""}
            options={choicesFor(k)}
            onChange={(value) => updateFilter(k, value)}
          />
        ))}
        <Button
          ref={filterTrigger}
          className="catalogMoreFilters"
          variant="outline"
          onClick={() => open(true)}
        >
          <SlidersHorizontal /> Daha çox filtr
          {extraFilters.length ? ` (${extraFilters.length})` : ""}
        </Button>
        <button type="button" className="catalogClearFilters" onClick={clear}>
          Təmizlə
        </button>
      </section>
      <div className="resultBar">
        <span role="status">{unique.length} nəticə</span>
        <div>
          <FilterSelect
            kind="sort"
            label="Sıralama"
            placeholder="Standart sıra"
            allLabel="Standart sıra"
            value={sort}
            options={[{ value: "1", label: "Ucuzdan bahaya" }, { value: "-1", label: "Bahadan ucuza" }]}
            onChange={(value) => {
              order(value);
              more(pageSize);
            }}
          />
        </div>
      </div>
      {(activeFilters.length > 0 || query.trim()) && (
        <div className="activeFilters" aria-label="Aktiv filtrlər">
          {activeFilters.map((key) => (
            <button
              key={key}
              onClick={() => updateFilter(key, "")}
              aria-label={filters[key] + " filtrini sil"}
            >
              {filters[key]} · {f[key]} <X />
            </button>
          ))}
          {query.trim() && (
            <button
              onClick={() => {
                search("");
                more(pageSize);
              }}
              aria-label="Axtarışı sil"
            >
              {query} <X />
            </button>
          )}
        </div>
      )}
      <div className="catalog catalogFull">
        {unique.length ? (
          <div>
            <Cards rows={unique.slice(0, count)} />
            {count < unique.length && (
              <Button
                className="mt-6"
                variant="outline"
                onClick={() => more(count + pageSize)}
              >
                Daha çox göstər
              </Button>
            )}
          </div>
        ) : (
          <Notice
            title="Nəticə tapılmadı"
            note="Ölçü və qiymət hədlərini dəyişin."
          >
            <Button onClick={clear}>Hamısını təmizlə</Button>
          </Notice>
        )}
      </div>
      <Dialog open={modal} onOpenChange={open}>
        <DialogContent
          aria-describedby={undefined}
          className="panel filterPanel"
          onCloseAutoFocus={(event) => {
            if (filterTrigger.current?.getClientRects().length) {
              event.preventDefault();
              filterTrigger.current.focus();
            }
          }}
        >
          <DialogTitle>Filtrlər</DialogTitle>
          {fieldset}
          <Button onClick={() => open(false)}>
            {unique.length} nəticəyə bax
          </Button>
        </DialogContent>
      </Dialog>
    </>
  );
}
export function Categories() {
  const { live } = useDemo();
  const rooms = [
    "Qonaq otağı",
    "Yataq otağı",
    "Yemək otağı",
    "İş otağı",
    "Digər",
  ];
  const types = [
    ["Divan", "Kreslo", "Masa", "TV stendi"],
    ["Yataq", "Dolab", "Komod", "Tumba"],
    ["Masa", "Stul", "Bufet", "Servant"],
    ["İş masası", "Ofis kreslosu", "Kitab rəfi", "Rəf"],
    ["Güzgü", "Puf", "Dəhliz mebeli"],
  ];
  return (
    <>
      <div className="titlebar">
        <h2>Mebellər</h2>
        <All />
      </div>
      <div className="roomgrid">
        {rooms.map((room, i) => (
          <div className="box stack" key={room}>
            <h3>{room}</h3>
            {Array.from(
              new Set([
                ...types[i],
                ...live.filter((x) => x.room === room).map((x) => x.type),
              ]),
            ).map((type) => (
              <button
                key={type}
                onClick={() => catalog({ type, room: i === 4 ? "" : room })}
              >
                {type}
              </button>
            ))}
          </div>
        ))}
      </div>
      <LinkBtn to="C06" outline>
        Mağazalar
      </LinkBtn>
    </>
  );
}
