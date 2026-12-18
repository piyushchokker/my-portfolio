import { getCalApi } from "@calcom/embed-react";

export const CAL_NAMESPACE = "interview";

let initPromise;

// Load the Cal.com embed once per page session. Any element with
// data-cal-link + data-cal-namespace then opens the booking popup.
export function initCal() {
  if (!initPromise) {
    initPromise = getCalApi({ namespace: CAL_NAMESPACE })
      .then((cal) => {
        cal("ui", {
          styles: { branding: { brandColor: "#F15A23" } },
          hideEventTypeDetails: false,
          layout: "month_view"
        });
      })
      .catch((err) => {
        initPromise = undefined;
        console.warn("Cal embed init failed:", err);
      });
  }
  return initPromise;
}
