import formaHome from "@/public/showrooms/forma-home.webp";
import nordMebel from "@/public/showrooms/nord-mebel.webp";
import casaBaki from "@/public/showrooms/casa-baki.webp";

const storefronts: Record<string, string> = {
  "Forma Home": formaHome.src,
  "Nord Mebel": nordMebel.src,
  "Casa Bakı": casaBaki.src,
};

export function storefrontFor(name: string) {
  return storefronts[name];
}
