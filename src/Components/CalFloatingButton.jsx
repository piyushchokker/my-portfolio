import { getCalApi } from "@calcom/embed-react";
import { useEffect } from "react";

export default function CalFloatingButton() {
  useEffect(() => {
    let isMounted = true;

    (async function () {
      try {
        const cal = await getCalApi();
        if (!isMounted) return;
        cal("floatingButton", {
          calLink: "piyushchokker/interview",
          buttonText: "Book a Call",
          buttonColor: "#F15A23",
          buttonTextColor: "#ffffff",
          buttonPosition: "bottom-right",
          attributes: {
            id: "cal-floating-button"
          }
        });
        cal("ui", {
          styles: { branding: { brandColor: "#F15A23" } },
          hideEventTypeDetails: false,
          layout: "month_view"
        });
      } catch (err) {
        console.warn("Cal floating button init warning:", err);
      }
    })();

    return () => {
      isMounted = false;
    };
  }, []);

  return null;
}


