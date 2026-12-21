"use client";
import { useRef, useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, ImagePlus, X, Star } from "lucide-react";
import { toast } from "sonner";
import { storefrontFor } from "@/lib/storefronts";

export function StoreGallery({ name, about, photos }: { name: string; about: string; photos?: string[] }) {
  const slides = photos?.length ? photos : [storefrontFor(name)].filter(Boolean);
  const [active, setActive] = useState(0);
  const reel = useRef<HTMLDivElement>(null);
  function move(index: number) {
    const target = (index + slides.length) % slides.length;
    reel.current?.scrollTo({ left: target * reel.current.clientWidth, behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth" });
  }
  return <section className="storeGallery" aria-label={`${name} vitrini`}>
    <div ref={reel} className="storeGalleryReel" onScroll={e => { const el = e.currentTarget; setActive(Math.round(el.scrollLeft / el.clientWidth)); }}>
      {(slides.length ? slides : [""]).map((src, i) => <div key={i} className="storeGallerySlide">
        {src && <Image src={src} alt={`${name} · ${i + 1}`} fill sizes="92vw" loading={i === 0 ? "eager" : "lazy"} unoptimized />}
        {i === 0 && <div className="storeGalleryCaption"><h2>{name}</h2><p>{about}</p></div>}
      </div>)}
    </div>
    {slides.length > 1 && <>
      <button className="galleryPrev" onClick={() => move(active - 1)} aria-label="Əvvəlki şəkil"><ChevronLeft /></button>
      <button className="galleryNext" onClick={() => move(active + 1)} aria-label="Növbəti şəkil"><ChevronRight /></button>
      <div className="galleryDots">{slides.map((_, i) => <button key={i} aria-label={`${i + 1}-ci şəkil`} aria-current={active === i ? "true" : undefined} onClick={() => move(i)} />)}</div>
    </>}
  </section>;
}

export function StorePhotoEditor({ photos, setPhotos, name, readPhoto }: { photos: string[]; setPhotos: (photos: string[]) => void; name: string; readPhoto: (file: File) => Promise<string> }) {
  const [busy, setBusy] = useState(false);
  const reel = useRef<HTMLDivElement>(null);
  const fallback = storefrontFor(name);
  const display = photos.length ? photos : fallback ? [fallback] : [];
  return <section className="storePhotoEditor">
    <div className="storePhotoHead"><div><h2>Vitrin şəkilləri</h2><p>İlk şəkil mağazanın əsas görüntüsüdür. Maksimum 8 şəkil.</p></div><div className="row"><button type="button" aria-label="Əvvəlki şəkillər" onClick={() => reel.current?.scrollBy({left: -300, behavior: "smooth"})}><ChevronLeft /></button><button type="button" aria-label="Sonrakı şəkillər" onClick={() => reel.current?.scrollBy({left: 300, behavior: "smooth"})}><ChevronRight /></button></div></div>
    <div className="storePhotoReel" ref={reel}>
      {display.map((src, i) => <div className="storePhotoTile" key={i}>
        <Image src={src} alt={`Vitrin şəkli ${i + 1}`} fill sizes="180px" unoptimized />
        {i === 0 ? <span className="primaryPhoto"><Star /> Əsas şəkil</span> : <button type="button" className="primaryPhoto" onClick={() => setPhotos([src, ...display.filter((_,j) => j !== i)])}><Star /> Əsas et</button>}
        {!!photos.length && <button className="removePhoto" aria-label={`${i + 1}-ci şəkli sil`} type="button" onClick={() => setPhotos(photos.filter((_,j) => j !== i))}><X /></button>}
      </div>)}
      {display.length < 8 && <label className="addStorePhoto"><ImagePlus /><span>{busy ? "Yüklənir…" : "Şəkil əlavə et"}</span><input type="file" accept="image/jpeg,image/png,image/webp" multiple disabled={busy} onChange={async e => { const input = e.currentTarget; const files = Array.from(input.files || []); if (!files.length) return; setBusy(true); try { if (files.length + display.length > 8) throw Error(); setPhotos([...display, ...await Promise.all(files.map(readPhoto))]); } catch { toast.error("8 şəkilədək, hər biri 5 MB-dan kiçik JPG, PNG və ya WebP seçin."); } finally { input.value = ""; setBusy(false); } }} /></label>}
    </div>
  </section>;
}
