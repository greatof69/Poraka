import { CircuitBoard } from "lucide-react";

export default function SiteFooter({ t, websiteName = "PreBotix" }) {
  return (
<footer className="site-footer"><a className="brand" href="#home"><span className="brand-icon"><CircuitBoard size={22} /></span><span>{websiteName}<small>{t.brandTag}</small></span></a><p>{t.footer}</p><span>© {new Date().getFullYear()} {websiteName}. <span className="footer-muted">{t.footerTags}</span></span></footer>
  );
}
