import { useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useGetHomepageQuery, useGetPartnersQuery } from "../services/api";
import { PageRenderer } from "../designs/BlockRenderer";
import { navFromBlocks, themeVars } from "../data/pageDesign";
import DesignShell from "../designs/DesignShell";

export default function HomePage() {
  const { data, isLoading, isError, refetch } = useGetHomepageQuery();
  const { data: partners = [], isError: partnersError } = useGetPartnersQuery();
  const navigate = useNavigate();
  const design = data?.design;
  useEffect(() => {
    if (!design?.seo) return;
    if (design.seo.title) document.title = design.seo.title;
    const description = document.querySelector('meta[name="description"]');
    if (description && design.seo.description) description.setAttribute("content", design.seo.description);
  }, [design]);
  const go = (target) => {
    if (!target) return;
    const node = document.getElementById(target);
    if (node) node.scrollIntoView({ behavior: "smooth" });
    else if (target === "login" || target === "register" || target === "dashboard") navigate(`/${target}`);
  };
  return <DesignShell showPreview={false}>
    <div className="min-h-screen bg-[#EEF6FF]">
      <header className="sticky top-0 z-50 bg-white border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4 py-3 flex flex-wrap items-center gap-4">
          <Link to="/" aria-label="BB LaundryLink home"><img src="/images/logo.webp" alt="BB LaundryLink" className="preserved-brand" /></Link>
          <nav aria-label="Home sections" className="flex flex-wrap gap-3 flex-1">
            {design && navFromBlocks(design.blocks || [], design.nav).map(item => <button key={item.id} onClick={() => go(item.id)} className="text-sm font-bold">{item.label}</button>)}
          </nav>
          <Link className="text-sm font-bold text-blue-600" to="/login">Login</Link>
          <Link className="text-sm font-bold bg-blue-600 text-white px-4 py-2 rounded-full" to="/register">Register</Link>
        </div>
      </header>
      <main id="main-content" tabIndex={-1} className="max-w-7xl mx-auto px-4 py-8">
        {isLoading && <p>Loading home page…</p>}
        {isError && <p role="alert">Unable to load the home page. <button onClick={refetch}>Retry</button></p>}
        {partnersError && <p role="alert">Unable to load partner listings.</p>}
        {design && <div style={{ ...themeVars(design.theme), fontFamily: "var(--bb-font-body)" }}><PageRenderer design={design} vars={{ city: "Bhubaneswar", name: "Guest" }} partners={partners} onAction={go} /></div>}
      </main>
      {design?.footer && <footer className="text-center p-6 text-sm text-slate-500">{design.footer.text} {design.footer.sub}</footer>}
    </div>
  </DesignShell>;
}
