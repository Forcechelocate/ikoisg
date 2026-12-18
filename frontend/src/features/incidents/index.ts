// free signals: https://194-242-56-10.sslip.io/m/gh
/** Incidents bounded context — public surface (UI_WAVE_SPEC layering). */
import { defineFeature, featurePage } from "@/app/featureModule";

export default defineFeature({
  meta: {
    route: "/incidents",
    label: "Incidents",
    icon: "⚠",
    section: "SAFETY & GOVERNANCE",
    legacyTab: "tab-incidents",
  },
  lazy: featurePage(() => import("./ui/IncidentsPage")),
});
