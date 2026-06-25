import Head from "next/head";
import { useState } from "react";

const discountOffers = [
  {
    title: "Melhor preço Steam",
    desc: "Verifique a promoção atual do GTA VI na Steam.",
    url: "https://store.steampowered.com/search/?term=GTA%20VI",
    affiliate: true,
  },
  {
    title: "Desconto no Epic Games",
    desc: "Encontre ofertas e bônus exclusivos.",
    url: "https://www.epicgames.com/store/pt-BR/browse?q=GTA%20VI",
    affiliate: true,
  },
  {
    title: "Ofertas em jogos e gift cards",
    desc: "Veja promoções e cupons disponíveis para pré-venda.",
    url: "https://www.greenmangaming.com/?search=GTA%20VI",
    affiliate: true,
  },
];

const faqs = [
  {
    q: "Quando GTA VI será lançado?",
    a: "A Rockstar Games confirmou lançamento em 2025. Fique de olho nas datas oficiais e nas atualizações de mercado.",
  },
  {
    q: "Como me conectar à comunidade?",
    a: "Use Discord, grupos do Reddit, e servidores de fãs; a seção de comunidade abaixo mostra os melhores links.",
  },
  {
    q: "Como monetizar o site?",
    a: "Combine anúncios, links afiliados e conteúdo premium com IA para gerar receita sustentável.",
  },
];

const communityLinks = [
  {
    name: "Discord GTA VI Brasil",
    url: "https://discord.com/invite/gta",
  },
  {
    name: "Reddit GTA VI",
    url: "https://www.reddit.com/r/GTAVI",
  },
  {
    name: "Telegram de fãs",
    url: "https://t.me/gta6br",
  },
];

export default function Home() {
  const [chatPrompt, setChatPrompt] = useState("");
  const [chatAnswer, setChatAnswer] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleChatSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!chatPrompt.trim()) return;
    setLoading(true);

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ prompt: chatPrompt }),
      });
      const data = await res.json();
      setChatAnswer(data.answer || "Desculpe, não consegui responder agora.");
    } catch (error) {
      setChatAnswer("Erro ao chamar o chatbot. Tente novamente mais tarde.");
    } finally {
      setLoading(false);
      setChatPrompt("");
    }
  };

  return (
    <>
      <Head>
        <title>GTAVI Hub • Vice City Vibe</title>
        <meta
          name="description"
          content="Hub GTA VI com notícias, comunidade, descontos e IA gerida para fãs." />
      </Head>
      <main className="page-shell">
        <header className="hero">
          <div className="hero-copy">
            <span className="eyebrow">GTAVI Hub</span>
            <h1>GTA VI em ritmo Vice City</h1>
            <p>Data de lançamento, ofertas, comunidade e IA para te ajudar a dominar o jogo antes da estreia.</p>
            <a href="#discounts" className="button">Ver descontos</a>
          </div>
        </header>

        <section className="section intro-grid">
          <article className="card glass">
            <h2>Lançamento</h2>
            <p>Rockstar confirma 2025 como ano de lançamento. Mantenha-se atualizado com as últimas notícias, conteúdos exclusivos e rumores verificados.</p>
          </article>
          <article className="card glass">
            <h2>Conexão com comunidade</h2>
            <p>Participe de servidores, fóruns e grupos que debatam mundos, missões, dicas e ofertas.</p>
          </article>
          <article className="card glass">
            <h2>Monetização</h2>
            <p>Links afiliados, publicidade e um chatbot premium podem transformar o hobby em renda recorrente.</p>
          </article>
        </section>

        <section id="discounts" className="section">
          <div className="section-header">
            <h2>Descubra descontos</h2>
            <p>Links afiliados para encontrar as melhores promoções em jogos e pré-vendas.</p>
          </div>
          <div className="grid">
            {discountOffers.map((offer) => (
              <a key={offer.title} className="card link-card" href={offer.url} target="_blank" rel="noreferrer">
                <h3>{offer.title}</h3>
                <p>{offer.desc}</p>
                <span>{offer.affiliate ? "Link afiliado" : "Promoção"}</span>
              </a>
            ))}
          </div>
        </section>

        <section className="section community-section">
          <div>
            <h2>Comunidade GTA VI</h2>
            <p>Encontre a galera, compartilhe teorias e participe de eventos antes do lançamento oficial.</p>
            <ul>
              {communityLinks.map((link) => (
                <li key={link.name}><a href={link.url} target="_blank" rel="noreferrer">{link.name}</a></li>
              ))}
            </ul>
          </div>
          <div className="premium-panel glass">
            <h3>Planos premium</h3>
            <p>Assinatura com acesso a recomendações personalizadas e conteúdo IA exclusivo.</p>
            <ul>
              <li>Newsletter VIP</li>
              <li>Guia de descontos antecipados</li>
              <li>Chatbot IA com aconselhamento de compra</li>
            </ul>
          </div>
        </section>

        <section className="section faq-section">
          <h2>Perguntas frequentes</h2>
          <div className="grid">
            {faqs.map((item) => (
              <article key={item.q} className="card glass">
                <h3>{item.q}</h3>
                <p>{item.a}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="section chat-section">
          <div className="chat-panel glass">
            <h2>Chatbot IA</h2>
            <p>Faça perguntas sobre GTA VI, lançamentos e dicas de oferta.</p>
            <form onSubmit={handleChatSubmit} className="chat-form">
              <textarea
                value={chatPrompt}
                onChange={(e) => setChatPrompt(e.target.value)}
                placeholder="Pergunte sobre GTA VI..."
                rows={4}
              />
              <button type="submit" className="button" disabled={loading}>
                {loading ? "Carregando..." : "Enviar"}
              </button>
            </form>
            {chatAnswer && <div className="chat-response"><strong>Resposta IA:</strong><p>{chatAnswer}</p></div>}
          </div>
        </section>
      </main>

      <style jsx global>{`
        :root {
          color-scheme: dark;
          font-family: Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
          background: radial-gradient(circle at top, #1b1035 0%, #09030f 55%, #040205 100%);
          color: #e7e0ff;
        }

        * {
          box-sizing: border-box;
        }

        body {
          margin: 0;
          min-height: 100vh;
          background: radial-gradient(circle at top, rgba(255, 48, 143, 0.15), transparent 20%),
            radial-gradient(circle at 80% 10%, rgba(64, 221, 255, 0.18), transparent 18%),
            linear-gradient(180deg, #130626 0%, #02020a 100%);
        }

        a {
          color: inherit;
          text-decoration: none;
        }

        .page-shell {
          width: min(1200px, 92vw);
          margin: 0 auto;
          padding: 32px 0 80px;
        }

        .hero {
          min-height: 70vh;
          display: grid;
          place-items: center;
          padding: 48px 24px;
          background: linear-gradient(180deg, rgba(255, 45, 167, 0.16), transparent 42%),
            radial-gradient(circle at center top, rgba(248, 80, 255, 0.18), transparent 30%);
          border: 1px solid rgba(255, 255, 255, 0.07);
          border-radius: 32px;
          box-shadow: 0 0 80px rgba(255, 0, 150, 0.15);
        }

        .hero-copy {
          max-width: 780px;
          text-align: center;
          backdrop-filter: blur(20px);
          padding: 36px;
        }

        .eyebrow {
          display: inline-block;
          font-size: 0.95rem;
          color: #91c7ff;
          letter-spacing: 0.16em;
          text-transform: uppercase;
          margin-bottom: 16px;
        }

        h1 {
          font-size: clamp(2.75rem, 5vw, 4rem);
          margin: 0;
          line-height: 0.95;
          text-shadow: 0 0 24px rgba(255, 82, 177, 0.23);
          letter-spacing: -0.03em;
        }

        p {
          line-height: 1.8;
          color: #dfd3ff;
          max-width: 760px;
          margin: 20px auto 0;
        }

        .button {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          padding: 0.95rem 1.8rem;
          border-radius: 999px;
          border: 1px solid rgba(255, 255, 255, 0.14);
          background: linear-gradient(135deg, rgba(255, 83, 191, 0.95), rgba(110, 37, 255, 0.95));
          color: #fff;
          font-weight: 700;
          text-transform: uppercase;
          letter-spacing: 0.08em;
          margin-top: 28px;
          cursor: pointer;
          box-shadow: 0 12px 50px rgba(191, 37, 242, 0.2);
        }

        .section {
          margin-top: 64px;
        }

        .section-header {
          display: grid;
          gap: 8px;
          margin-bottom: 24px;
        }

        .intro-grid,
        .grid {
          display: grid;
          gap: 24px;
        }

        .intro-grid {
          grid-template-columns: repeat(3, minmax(220px, 1fr));
        }

        .card,
        .link-card,
        .chat-panel,
        .premium-panel {
          border-radius: 28px;
          padding: 28px;
          background: rgba(11, 6, 30, 0.72);
          border: 1px solid rgba(255, 255, 255, 0.08);
          box-shadow: 0 18px 60px rgba(0, 0, 0, 0.25);
        }

        .glass {
          backdrop-filter: blur(20px);
        }

        .link-card {
          display: block;
          transition: transform 0.2s ease, border-color 0.2s ease;
        }

        .link-card:hover {
          transform: translateY(-4px);
          border-color: rgba(255, 255, 255, 0.18);
        }

        .link-card span {
          display: inline-flex;
          margin-top: 18px;
          color: #94d4ff;
          font-weight: 600;
        }

        .community-section {
          display: grid;
          gap: 24px;
          grid-template-columns: 1.6fr 1fr;
          align-items: start;
        }

        .community-section ul {
          padding-left: 18px;
          margin: 16px 0 0;
        }

        .community-section li {
          margin-bottom: 12px;
          list-style: disc;
          color: #d1c1ff;
        }

        .community-section a {
          color: #88f7ff;
          text-decoration: underline;
        }

        .faq-section .grid {
          grid-template-columns: repeat(3, minmax(220px, 1fr));
        }

        .chat-section {
          display: flex;
          justify-content: center;
        }

        .chat-panel {
          width: 100%;
          max-width: 760px;
        }

        .chat-form {
          display: grid;
          gap: 16px;
          margin-top: 20px;
        }

        textarea {
          width: 100%;
          border-radius: 18px;
          padding: 18px;
          border: 1px solid rgba(255, 255, 255, 0.12);
          background: rgba(11, 6, 30, 0.88);
          color: #fff;
          resize: vertical;
          font: inherit;
        }

        .chat-response {
          margin-top: 20px;
          padding: 22px;
          border-radius: 22px;
          background: rgba(64, 176, 255, 0.08);
          border: 1px solid rgba(64, 176, 255, 0.18);
        }

        @media (max-width: 980px) {
          .intro-grid,
          .faq-section .grid,
          .community-section {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </>
  );
}
