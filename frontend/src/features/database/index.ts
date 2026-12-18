// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
/** Database bounded context — public surface (UI_WAVE_SPEC layering). */
import { defineFeature, featurePage } from "@/app/featureModule";

export default defineFeature({
  meta: {
    route: "/database",
    label: "Database",
    icon: "◲",
    section: "PLATFORM",
    legacyTab: "tab-database",
  },
  lazy: featurePage(() => import("./ui/DatabasePage")),
});
