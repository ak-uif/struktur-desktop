const storefronts: Record<string, string> = {
  "Forma Home": "/showrooms/forma-home.webp",
  "Nord Mebel": "/showrooms/nord-mebel.webp",
  "Casa Bakı": "/showrooms/casa-baki.webp",
};

export function storefrontFor(name: string) {
  return storefronts[name];
}
