import { createFileRoute } from "@tanstack/react-router";

const DESCRIPTION =
  "Yuri Pacheco desenha e constrói produtos digitais simples, rápidos e fáceis de usar.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Yuri Pacheco — design e desenvolvimento" },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: "Yuri Pacheco — design e desenvolvimento" },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: Index,
});

const work = [
  {
    title: "Sites e páginas",
    note: "Rápidos, responsivos e fáceis de editar depois.",
  },
  {
    title: "Telas de produto",
    note: "Do primeiro acesso até o uso de todo dia.",
  },
  {
    title: "Ajustes e melhorias",
    note: "Deixar o que já existe mais leve e mais claro.",
  },
];

function Index() {
  return (
    <main className="min-h-screen bg-background text-foreground">
      <div className="mx-auto flex min-h-screen w-full max-w-3xl flex-col justify-center px-6 py-20 sm:px-10">
        <p className="rise rise-1 font-body text-xs uppercase tracking-[0.28em] text-muted-foreground">
          São Paulo · Brasil
        </p>

        <h1 className="rise rise-2 mt-7 font-display text-6xl font-semibold leading-[0.92] tracking-tight text-foreground sm:text-8xl">
          Yuri Pacheco
        </h1>

        <p className="rise rise-3 mt-8 max-w-md font-body text-lg leading-relaxed text-muted-foreground sm:text-xl">
          Desenho e construo produtos digitais simples, rápidos e fáceis de usar.
        </p>

        <div className="rise rise-4 mt-14 border-t border-border pt-10">
          <ul className="grid gap-8 sm:grid-cols-3 sm:gap-6">
            {work.map((item) => (
              <li key={item.title}>
                <h2 className="font-display text-lg font-medium text-foreground">{item.title}</h2>
                <p className="mt-2 font-body text-sm leading-relaxed text-muted-foreground">
                  {item.note}
                </p>
              </li>
            ))}
          </ul>
        </div>

        <div className="rise rise-5 mt-14 flex flex-wrap items-center gap-x-6 gap-y-3">
          <a
            href="mailto:contato@yuripacheco.com.br"
            className="inline-flex items-center rounded-full bg-primary px-6 py-3 font-body text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90"
          >
            contato@yuripacheco.com.br
          </a>
          <span className="font-body text-sm text-muted-foreground">Respondo em até um dia útil.</span>
        </div>

        <footer className="rise rise-5 mt-20 font-body text-xs text-muted-foreground">
          © 2026 Yuri Pacheco
        </footer>
      </div>
    </main>
  );
}
