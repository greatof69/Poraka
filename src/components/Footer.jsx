import defaultLogo from "../assets/PreBotix.png";


export default function Footer({ t, websiteName = "PreBotix", storefrontSettings }) {
  const apiBaseUrl = (import.meta.env.VITE_API_URL || "http://localhost:5000").replace(/\/+$/, "");
  const customLogo = storefrontSettings?.general?.logo;
  const logo = customLogo
    ? (/^https?:\/\//i.test(customLogo) ? customLogo : `${apiBaseUrl}${customLogo.startsWith("/") ? "" : "/"}${customLogo}`)
    : defaultLogo;
  return (
    <footer className="site-footer">
      <a className="brand" href="#home">
        <span className="brand-icon">
          <img className="logo" src={logo} alt={websiteName} />
        </span>
        <span className="brand-accent">
          <span className="brand-name">{websiteName}</span>
          <small>{t.brandTag}</small>
        </span>
      </a>
      <p style={{ fontSize: "12px" }}>{t.footer}</p>
      <span className="footer-copyright">
        &copy; {new Date().getFullYear()} {websiteName}. All rights reserved.
      </span>
    </footer>
  );
}


