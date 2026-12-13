import { useEffect, useState } from "react";
import { AppContext } from "./context.jsx";
import { useRoute } from "./hooks.js";
import { Navbar, Footer, CtaSection, Floating } from "./components/Chrome.jsx";
import FormModal from "./components/FormModal.jsx";
import Home from "./pages/Home.jsx";
import Services from "./pages/Services.jsx";
import Reviews from "./pages/Reviews.jsx";
import Pricing from "./pages/Pricing.jsx";
import About from "./pages/About.jsx";
import Careers from "./pages/Careers.jsx";
import { isClosed, fmtDate } from "./lib/util.js";


const PAGES = { home: Home, services: Services, reviews: Reviews, pricing: Pricing, about: About, careers: Careers };
const TITLES = { home: "", services: "Services", reviews: "Reviews", pricing: "Pricing", about: "About Us", careers: "Careers" };

// builds the form configuration for each kind of form
function buildForm(kind, o = {}) {
  if (kind === "job") {
    const j = o.job;
    return { kind, title: "Apply: " + j.title, sub: "Closes: " + (j.deadline ? fmtDate(j.deadline) : "when filled") + ". We’ll review your application and be in touch.", qs: j.questions || [], role: j.title, key: "liora_draft_" + j.id, subjectPrefix: "Job application: " };
  }
  if (kind === "review") return { kind, title: "Share your experience", sub: "Tell us how working with LIORA went.", qs: [{ label: "Rating", type: "rating", req: true }, { label: "Your review", type: "long", req: true }], role: "Client review", key: "", subjectPrefix: "New client review: " };
  if (kind === "general") return { kind, title: "General application", sub: "Tell us about yourself and we’ll be in touch.", qs: [{ label: "Phone (optional)", type: "phone" }, { label: "Portfolio / LinkedIn link (optional)", type: "url" }, { label: "About you", type: "long", req: true }], role: "General application", key: "liora_draft_general", subjectPrefix: "General application: " };
  return { kind: "project", title: o.role ? "Get a quote: " + o.role : "Book a Free Consultation", sub: "Tell us about your project and we’ll get back to you.", qs: [{ label: "Phone (optional)", type: "phone" }, { label: "Describe your project", type: "long", req: true, help: "Website, SaaS, app, marketing…" }], role: o.role || "New project enquiry", key: "", subjectPrefix: "Project enquiry: " };
}

export default function App() {
  const route = useRoute();
  const [form, setForm] = useState(null);
  const Page = PAGES[route];
  useEffect(() => { document.title = "LIORA" + (TITLES[route] ? " — " + TITLES[route] : " — Web, SaaS, Software & Digital Growth"); }, [route]);
  const openForm = (kind, o) => { if (kind === "job" && isClosed(o.job)) return; setForm({ ...buildForm(kind, o), id: Date.now() }); };
  return (
    <AppContext.Provider value={{ openForm }}>
      <div className="bg"></div><div className="blob b1"></div><div className="blob b2"></div><div id="glow"></div><div id="pg"></div>
      <Navbar route={route} />
      <div className="pg pgin" style={{ display: "block" }} key={route}><Page /></div>
      <CtaSection />
      <Footer />
      <Floating route={route} />
      {form && <FormModal key={form.id} cfg={form} onClose={() => setForm(null)} />}
    </AppContext.Provider>
  );
}
