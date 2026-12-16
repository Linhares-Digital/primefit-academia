import { useEffect, useState } from "react";
import { ArrowDown, ArrowRight, ArrowUpRight, Check, Dumbbell, Menu, ShieldCheck, Sparkles, X, Zap } from "lucide-react";
import { createFileRoute } from "@tanstack/react-router";

const DESCRIPTION = "PrimeFit Academia — supere seus limites e construa sua melhor versão.";
export const Route = createFileRoute("/")({
  head: () => ({ meta: [
    { title: "PrimeFit Academia | Supere seus limites" },
    { name: "description", content: DESCRIPTION },
    { property: "og:title", content: "PrimeFit Academia" },
    { property: "og:description", content: DESCRIPTION },
    { property: "og:type", content: "website" },
  ] }),
  component: Home,
});

const modalities = [
  { n: "01", title: "Musculação", desc: "Treine força, desenvolva sua resistência e avance no seu próprio ritmo.", image: "https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?auto=format&fit=crop&w=1000&q=85", tag: "FORÇA" },
  { n: "02", title: "Treinamento funcional", desc: "Movimentos dinâmicos para trabalhar condicionamento, equilíbrio e mobilidade.", image: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=1000&q=85", tag: "MOVIMENTO" },
  { n: "03", title: "Aulas coletivas", desc: "Energia compartilhada e motivação para transformar cada treino em conquista.", image: "https://images.unsplash.com/photo-1518611012118-696072aa579a?auto=format&fit=crop&w=1000&q=85", tag: "ENERGIA" },
  { n: "04", title: "Personal trainer", desc: "Orientação individual para uma rotina de treino alinhada aos seus objetivos.", image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?auto=format&fit=crop&w=1000&q=85", tag: "FOCO" },
  { n: "05", title: "Acompanhamento físico", desc: "Atenção à sua evolução para manter consistência e direção em cada etapa.", image: "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&w=1000&q=85", tag: "EVOLUÇÃO" },
];

function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [leadOpen, setLeadOpen] = useState(false);
  const [leadSent, setLeadSent] = useState(false);
  const [leadError, setLeadError] = useState("");
  const [form, setForm] = useState({ name: "", phone: "", interest: "Quero conhecer os planos", message: "" });
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  const openLead = () => { setLeadSent(false); setLeadError(""); setLeadOpen(true); setMenuOpen(false); };
  const submitLead = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const msg = encodeURIComponent(`Olá, PrimeFit! Meu nome é ${form.name}. Telefone: ${form.phone}. Interesse: ${form.interest}. ${form.message}`);
    const whatsappNumber = (import.meta.env.VITE_WHATSAPP_NUMBER ?? "62994897943").replace(/\D/g, "");
    if (!whatsappNumber) {
      setLeadError("O WhatsApp oficial da academia ainda não foi configurado. Sua solicitação não foi enviada.");
      return;
    }
    window.open(`https://wa.me/${whatsappNumber}?text=${msg}`, "_blank", "noopener,noreferrer");
    setLeadSent(true);
  };
  return <main className="pf-site">
    <header className={`pf-header ${scrolled ? "is-scrolled" : ""}`}>
      <a href="#inicio" className="pf-brand" aria-label="PrimeFit início"><span className="pf-brand-mark"><Dumbbell size={22}/></span><span>PRIME<span>FIT</span><small>ACADEMIA</small></span></a>
      <nav className={menuOpen ? "pf-nav open" : "pf-nav"}>
        <a href="#modalidades" onClick={() => setMenuOpen(false)}>Modalidades</a><a href="#experiencia" onClick={() => setMenuOpen(false)}>A experiência</a><a href="#planos" onClick={() => setMenuOpen(false)}>Planos</a>
        <button className="pf-nav-cta" onClick={openLead}>Começar agora <ArrowUpRight size={16}/></button>
      </nav>
      <button className="pf-menu" onClick={() => setMenuOpen(!menuOpen)} aria-label={menuOpen ? "Fechar menu" : "Abrir menu"}>{menuOpen ? <X/> : <Menu/>}</button>
    </header>

    <section className="pf-hero" id="inicio" onPointerMove={(e) => { const r = e.currentTarget.getBoundingClientRect(); e.currentTarget.style.setProperty("--pointer-x", `${(e.clientX-r.left)/r.width*100}%`); e.currentTarget.style.setProperty("--pointer-y", `${(e.clientY-r.top)/r.height*100}%`); }}>
      <div className="pf-hero-image" />
      <div className="pf-hero-grain" />
      <div className="pf-hero-content">
        <div className="pf-kicker"><span className="pf-kicker-line"/> PERFORMANCE COMEÇA COM UMA ESCOLHA</div>
        <h1>SUPERE SEUS<br/>LIMITES<span>.</span><br/><em>CONSTRUA SUA</em><br/>MELHOR VERSÃO<span>.</span></h1>
        <p>Seu próximo nível começa aqui.</p>
        <div className="pf-hero-actions"><a className="pf-button pf-button-red" href="#planos">CONHEÇA NOSSOS PLANOS <ArrowUpRight size={18}/></a><button className="pf-button pf-button-outline" onClick={openLead}>MATRICULE-SE AGORA <ArrowRight size={18}/></button></div>
        <div className="pf-hero-bottom"><span>SUA JORNADA COMEÇA HOJE</span><a href="#modalidades">ROLE PARA EXPLORAR <ArrowDown size={14}/></a></div>
      </div>
      <div className="pf-hero-stamp"><span>NO EXCUSES</span><strong>PF<span>.</span></strong><span>JUST RESULTS</span></div>
      <div className="pf-hero-vertical">DISCIPLINA · FOCO · EVOLUÇÃO</div>
    </section>

    <section className="pf-strip" aria-label="Manifesto"><div className="pf-strip-track"><span>FOCO</span><b>🏋️</b><span>DISCIPLINA</span><b>🏋️</b><span>EVOLUÇÃO</span><b>🏋️</b><span>SUPERAÇÃO</span><b>🏋️</b><span>FOCO</span><b>🏋️</b><span>DISCIPLINA</span><b>🏋️</b><span>EVOLUÇÃO</span></div></section>

    <section className="pf-intro pf-section" id="experiencia">
      <div className="pf-section-label"><span>01 / A EXPERIÊNCIA</span><span>MAIS QUE TREINAR. TRANSFORMAR.</span></div>
      <div className="pf-intro-grid"><h2>O SEU LIMITE<br/>É <span>APENAS</span><br/>O COMEÇO<span className="red-dot">.</span></h2><div className="pf-intro-copy"><span className="pf-cross" role="img" aria-label="peso">🏋️</span><p>Grandes mudanças começam com uma decisão. Encontre seu ritmo, desafie sua própria marca e construa uma versão mais forte de você a cada treino.</p><a href="#modalidades" className="pf-text-link">DESCUBRA AS MODALIDADES <ArrowUpRight size={16}/></a></div></div>
      <div className="pf-feature-row"><div><Dumbbell/><strong>SEU RITMO</strong><span>Uma jornada de cada vez.</span></div><div><Zap/><strong>SUA ENERGIA</strong><span>Movimento que impulsiona.</span></div><div><ShieldCheck/><strong>SUA EVOLUÇÃO</strong><span>Consistência em cada etapa.</span></div></div>
    </section>

    <section className="pf-modalities pf-section" id="modalidades">
      <div className="pf-section-label"><span>02 / ENCONTRE SEU TREINO</span><span>ESCOLHA SEU CAMINHO</span></div>
      <div className="pf-heading-row"><h2>FEITO PARA<br/><span>IR ALÉM.</span></h2><p>Uma rotina de treino que acompanha seus objetivos. Explore as modalidades da PrimeFit.</p></div>
      <div className="pf-mod-grid">{modalities.map((m, i) => <article className={`pf-mod-card pf-mod-${i + 1}`} key={m.n} style={{ "--card-image": `url(${m.image})` } as React.CSSProperties} onPointerMove={(e) => { const r=e.currentTarget.getBoundingClientRect(); const x=(e.clientX-r.left)/r.width-.5; const y=(e.clientY-r.top)/r.height-.5; e.currentTarget.style.setProperty("--tilt-x", `${-y*9}deg`); e.currentTarget.style.setProperty("--tilt-y", `${x*11}deg`); e.currentTarget.style.setProperty("--shine-x", `${(x+.5)*100}%`); e.currentTarget.style.setProperty("--shine-y", `${(y+.5)*100}%`); }} onPointerLeave={(e) => { e.currentTarget.style.setProperty("--tilt-x","0deg"); e.currentTarget.style.setProperty("--tilt-y","0deg"); }}><div className="pf-mod-bg"/><div className="pf-mod-top"><span>{m.n} / 05</span><span>{m.tag}</span></div><div className="pf-mod-info"><h3>{m.title}</h3><p>{m.desc}</p><button onClick={openLead} aria-label={`Saiba mais sobre ${m.title}`}><ArrowUpRight/></button></div></article>)}</div>
    </section>

    <section className="pf-quote"><div className="pf-quote-image"/><div className="pf-quote-content"><span className="pf-section-label">03 / MENTE FORTE. CORPO EM MOVIMENTO.</span><h2>NÃO É SOBRE<br/>SER MELHOR QUE<br/><span>ALGUÉM.</span><br/>É SOBRE SER<br/>MELHOR QUE ONTEM<span className="red-dot">.</span></h2><p>Seu progresso. Suas conquistas. Sua história.</p><button className="pf-button pf-button-red" onClick={openLead}>DÊ O PRIMEIRO PASSO <ArrowUpRight size={18}/></button></div></section>

    <section className="pf-plans pf-section" id="planos"><div className="pf-section-label"><span>04 / PLANOS PRIMEFIT</span><span>SUA PRÓXIMA CONQUISTA</span></div><div className="pf-plans-inner"><div><h2>ESCOLHA<br/>SEU <span>PRÓXIMO</span><br/>NÍVEL<span className="red-dot">.</span></h2><p>Estamos preparando as opções de planos da PrimeFit. Entre em contato para conhecer as condições e receber informações atualizadas.</p><button className="pf-button pf-button-red" onClick={openLead}>QUERO CONHECER OS PLANOS <ArrowUpRight size={18}/></button></div><div className="pf-plan-placeholder"><div className="pf-plan-icon"><Sparkles size={28}/></div><span>PLANOS PRIMEFIT</span><strong>SEU OBJETIVO.<br/>SEU PLANO.</strong><p>Consulte a equipe para conhecer valores, benefícios e periodicidades disponíveis.</p><button onClick={openLead}>FALAR COM A EQUIPE <ArrowRight size={16}/></button><small>* Valores e benefícios serão informados pela academia.</small></div></div></section>

    <section className="pf-final-cta"><div className="pf-final-bg"/><div className="pf-final-content"><span>SEU PRÓXIMO CAPÍTULO COMEÇA AGORA</span><h2>VAMOS<br/><em>NESSA?</em></h2><button className="pf-button pf-button-red" onClick={openLead}>FALE COM A PRIMEFIT <ArrowUpRight size={18}/></button></div><div className="pf-final-mark">PF<span>.</span></div></section>

    <footer className="pf-footer"><a href="#inicio" className="pf-brand"><span className="pf-brand-mark"><Dumbbell size={20}/></span><span>PRIME<span>FIT</span><small>ACADEMIA</small></span></a><span>SUPERE SEUS LIMITES. CONSTRUA SUA MELHOR VERSÃO.</span><a href="#inicio" className="pf-back-top">VOLTAR AO TOPO ↑</a><small>© {new Date().getFullYear()} PRIMEFIT ACADEMIA. TODOS OS DIREITOS RESERVADOS.</small></footer>

    <a className="pf-whatsapp" href="https://wa.me/5562994897943?text=Ol%C3%A1%2C%20quero%20conhecer%20a%20PrimeFit!" target="_blank" rel="noreferrer" aria-label="Fale com a PrimeFit pelo WhatsApp"><span className="pf-whatsapp-pulse"/>WA</a>

    {leadOpen && <div className="pf-modal-backdrop" onMouseDown={(e) => { if (e.target === e.currentTarget) setLeadOpen(false); }}><section className="pf-modal" role="dialog" aria-modal="true" aria-labelledby="lead-title"><button className="pf-modal-close" onClick={() => setLeadOpen(false)} aria-label="Fechar"><X/></button>{leadSent ? <div className="pf-success"><span><Check size={28}/></span><h2>QUASE LÁ<span>.</span></h2><p>Seu aplicativo de mensagens foi aberto com os dados preenchidos. Envie a mensagem para falar com a equipe PrimeFit.</p><button className="pf-button pf-button-red" onClick={() => setLeadOpen(false)}>FECHAR</button></div> : <><span className="pf-modal-kicker">COMECE SUA JORNADA</span><h2 id="lead-title">FALE COM A<br/><span>PRIMEFIT.</span></h2><p>Deixe seus dados e entre em contato com nossa equipe para conhecer planos e matrículas.</p><form onSubmit={submitLead}>{leadError && <p role="alert" className="pf-form-error">{leadError}</p>}<label>SEU NOME<input required value={form.name} onChange={e => setForm({...form, name:e.target.value})} placeholder="Como podemos te chamar?"/></label><label>WHATSAPP<input required type="tel" value={form.phone} onChange={e => setForm({...form, phone:e.target.value})} placeholder="(00) 00000-0000"/></label><label>SEU INTERESSE<select value={form.interest} onChange={e => setForm({...form, interest:e.target.value})}><option>Quero conhecer os planos</option><option>Quero fazer minha matrícula</option><option>Quero conhecer as modalidades</option><option>Tenho outra dúvida</option></select></label><label>MENSAGEM (OPCIONAL)<textarea value={form.message} onChange={e => setForm({...form, message:e.target.value})} placeholder="Conte um pouco sobre o que procura..."/></label><button className="pf-button pf-button-red pf-submit" type="submit">CONTINUAR PELO WHATSAPP <ArrowUpRight size={18}/></button></form></>}</section></div>}
  </main>;
}
