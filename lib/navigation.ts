// Old prototype links resolve to the corresponding real, responsive screen.
export function normalizeRoute(path: string): string {
  const [code, arg, detail] = path.split("/");
  const mobile: Record<string, string> = {
    M01: "C01", M02: "C02", M03: "filters", M04: "C03",
    M05: "C08", M06: "C10", M07: "A03", M08: "C12",
    M09: "S01", M10: "S02", M11: "S03", M12: "S05",
    M13: "S06", M14: "S07", M15: "L06", M16: "S01",
  };
  if (mobile[code]) return normalizeRoute(mobile[code]);
  switch (code) {
    case "P00": case "P01": case "K01": return "C01";
    case "C15": case "catalog": return "C02" + (arg ? "/" + arg : "");
    case "C16": return "C02/type%3DMasa";
    case "filters": return "C02/" + (arg || "") + "/filters";
    case "saved": case "E02": return "C05";
    case "E01": return "C02";
    case "C08": case "E04": return "C03/" + (arg || "0") + "/" + (detail || (code === "E04" ? "2" : "0")) + "/inquiry";
    case "E03": return "C03/" + (arg || "0") + "/" + (detail || "0");
    case "C09": case "C11": case "E05": return "C10/" + (arg || (code === "C11" ? "1023" : "1024"));
    case "S11": return "S05";
    case "S07": case "S12": return "S06/" + (arg || (code === "S07" ? "1024" : "1023"));
    case "S04": return "S03/" + (arg || "first");
    case "S09": return "S08/settings";
    case "menu": return "S01/menu";
    case "E06": return "S03";
    case "E07": return "S02";
    case "E08": case "E09": return "C02";
    case "E10": return "L06";
    case "L08": return "L06";
    case "L03": return "L02/verify";
    case "L05": return "L04/" + (arg || "") + "/reset";
    case "A02": return "A01/" + (arg || "") + "/" + (detail || "") + "/design";
    default: return path || "C01";
  }
}
