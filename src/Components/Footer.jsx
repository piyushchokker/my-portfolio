import SocialLinks from "./SocialLinks";
import { profile } from "../data/portfolio.json";

export default function Footer() {
  return (
    <footer className="container-page mt-28">
      <div className="flex flex-col gap-3 border-t border-line py-8 text-[13px] text-muted sm:flex-row sm:items-center sm:justify-between">
        <p>
          © {new Date().getFullYear()} {profile.name}
        </p>
        <SocialLinks variant="text" />
      </div>
    </footer>
  );
}
