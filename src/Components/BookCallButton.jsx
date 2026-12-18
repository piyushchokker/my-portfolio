import { profile } from "../data/portfolio.json";
import { CAL_NAMESPACE } from "../lib/cal";

// Opens the Cal.com booking modal (initialised once in SiteLayout).
export default function BookCallButton({ className = "btn-outline", label = "Book a call" }) {
  return (
    <button
      type="button"
      data-cal-namespace={CAL_NAMESPACE}
      data-cal-link={profile.calLink}
      data-cal-config='{"layout":"month_view"}'
      className={className}
    >
      {label}
    </button>
  );
}
