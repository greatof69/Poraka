
import { ArrowLeft, CircuitBoard } from "lucide-react";
import { Link } from "react-router-dom";

export default function NotFoundPage({ websiteName = "PreBotix" }) {
  return (
    <main
      className="not-found-page"
      style={{
        minHeight: "100vh",
        display: "grid",
        placeItems: "center",
        padding: "32px 20px",
        textAlign: "center",
      }}
    >
      <div style={{ maxWidth: 520 }}>
        <Link
          className="brand"
          to="/"
          aria-label={`${websiteName} home`}
          style={{
            display: "inline-flex",
            marginBottom: 28,
          }}
        >
          <span className="brand-icon">
            <CircuitBoard size={22} />
          </span>

          <span>
            {websiteName}
            <small>ENGINEER YOUR IDEAS</small>
          </span>
        </Link>

        <p
          style={{
            fontSize: "clamp(4rem, 14vw, 8rem)",
            lineHeight: 1,
            margin: "0 0 12px",
            fontWeight: 800,
          }}
        >
          404
        </p>

        <h1>Page not found</h1>

        <p>
          The page youâ€™re looking for doesnâ€™t exist or may have moved.
        </p>

        <Link
          className="button button-primary"
          to="/"
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 8,
            marginTop: 16,
          }}
        >
          <ArrowLeft size={17} />
          Back to home
        </Link>
      </div>
    </main>
  );
}



