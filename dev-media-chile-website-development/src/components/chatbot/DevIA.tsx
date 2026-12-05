import { useEffect, useRef, useState, type FormEvent } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { Bot, Send, X } from "lucide-react";
import { LogoMark } from "../Logo";
import { getBotReply, WELCOME_REPLY } from "./knowledge";

interface ChatMessage {
  id: number;
  role: "bot" | "user";
  text: string;
  chips?: string[];
}

/** Renderiza texto con **negritas**, saltos de línea y [[ruta|enlaces]] */
function renderFormatted(text: string) {
  const parts = text.split(/(\[\[[^\]]+\]\])/g);

  return parts.map((part, i) => {
    const link = part.match(/^\[\[([^|\]]+)\|([^\]]+)\]\]$/);
    if (link) {
      const [, href, label] = link;
      const linkClass =
        "font-semibold text-turq underline underline-offset-2 transition-colors hover:text-turq-soft";
      return href.startsWith("http") ? (
        <a
          key={i}
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className={linkClass}
        >
          {label}
        </a>
      ) : (
        <Link key={i} to={href} className={linkClass}>
          {label}
        </Link>
      );
    }

    const lines = part.split("\n");
    return lines.map((line, j) => (
      <span key={`${i}-${j}`}>
        {j > 0 && <br />}
        {line.split(/(\*\*[^*]+\*\*)/g).map((segment, k) =>
          segment.startsWith("**") && segment.endsWith("**") ? (
            <strong key={k} className="font-semibold text-mist">
              {segment.slice(2, -2)}
            </strong>
          ) : (
            <span key={k}>{segment}</span>
          )
        )}
      </span>
    ));
  });
}

function TypingBubble() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="flex items-end gap-2.5"
    >
      <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-line bg-surface">
        <LogoMark size={16} />
      </span>
      <div
        className="flex items-center gap-1.5 rounded-2xl rounded-tl-md border border-line bg-card px-4 py-3.5"
        aria-label="Dev IA está escribiendo"
      >
        {[0, 1, 2].map((i) => (
          <span
            key={i}
            className="h-1.5 w-1.5 animate-bounce rounded-full bg-turq"
            style={{ animationDelay: `${i * 0.18}s` }}
          />
        ))}
      </div>
    </motion.div>
  );
}

export function DevIA() {
  const [open, setOpen] = useState(false);
  const [hasOpened, setHasOpened] = useState(false);
  const [teaserVisible, setTeaserVisible] = useState(false);
  const [teaserDismissed, setTeaserDismissed] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState("");
  const [typing, setTyping] = useState(false);
  const idRef = useRef(0);
  const scrollRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const addMessage = (message: Omit<ChatMessage, "id">) => {
    idRef.current += 1;
    const id = idRef.current;
    setMessages((current) => [...current, { id, ...message }]);
  };

  /* Sugerencia proactiva a los 6 segundos (una sola vez) */
  useEffect(() => {
    if (hasOpened || teaserDismissed) return;
    const timer = window.setTimeout(() => setTeaserVisible(true), 6000);
    return () => window.clearTimeout(timer);
  }, [hasOpened, teaserDismissed]);

  /* Cerrar con Escape */
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  /* En computador el cursor queda listo para escribir. En pantallas táctiles
     no, para que el teclado no tape el chat apenas se abre. */
  useEffect(() => {
    if (!open || !window.matchMedia("(pointer: fine)").matches) return;
    const timer = window.setTimeout(() => inputRef.current?.focus(), 350);
    return () => window.clearTimeout(timer);
  }, [open]);

  /* Scroll automático al último mensaje */
  useEffect(() => {
    const el = scrollRef.current;
    if (el) el.scrollTo({ top: el.scrollHeight, behavior: "smooth" });
  }, [messages, typing, open]);

  const toggleChat = () => {
    setTeaserVisible(false);
    if (open) {
      setOpen(false);
      return;
    }
    setOpen(true);
    if (!hasOpened) {
      setHasOpened(true);
      setTyping(true);
      window.setTimeout(() => {
        addMessage({
          role: "bot",
          text: WELCOME_REPLY.text,
          chips: WELCOME_REPLY.chips,
        });
        setTyping(false);
      }, 900);
    }
  };

  const send = (raw?: string) => {
    const text = (raw ?? input).trim();
    if (!text || typing) return;
    setInput("");
    addMessage({ role: "user", text });
    setTyping(true);

    const reply = getBotReply(text);
    const delay = 700 + Math.min(reply.text.length * 6, 1600);
    window.setTimeout(() => {
      addMessage({ role: "bot", text: reply.text, chips: reply.chips });
      setTyping(false);
    }, delay);
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    send();
  };

  const lastMessage = messages[messages.length - 1];
  const chips =
    !typing && lastMessage?.role === "bot" ? lastMessage.chips : undefined;

  return (
    <div className="fixed right-4 bottom-5 z-[80] flex flex-col items-end gap-3 md:right-6 md:bottom-6">
      {/* Panel de chat */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 24, scale: 0.96 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            style={{ transformOrigin: "bottom right" }}
            role="dialog"
            aria-label="Chat con Dev IA"
            className="flex h-[min(560px,calc(100vh-8.5rem))] w-[min(calc(100vw-2rem),380px)] flex-col overflow-clip rounded-3xl border border-line bg-ink-2/95 shadow-2xl shadow-black/60 backdrop-blur supports-[height:100dvh]:h-[min(560px,calc(100dvh-8.5rem))]"
          >
            {/* Encabezado */}
            <div className="flex items-center gap-3 border-b border-line bg-surface/80 px-4 py-3.5">
              <div className="relative">
                <LogoMark size={34} />
                <span className="absolute -right-0.5 -bottom-0.5 h-3 w-3 rounded-full border-2 border-surface bg-turq" />
              </div>
              <div className="flex-1">
                <p className="flex items-center gap-2 font-display text-sm font-bold text-mist">
                  Dev IA
                  <span className="rounded-full bg-turq/15 px-2 py-0.5 text-[9px] font-bold tracking-wider text-turq">
                    IA
                  </span>
                </p>
                <p className="flex items-center gap-1.5 text-[11px] text-muted">
                  <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-turq" />
                  En línea · Responde al instante
                </p>
              </div>
              <button
                type="button"
                onClick={toggleChat}
                aria-label="Cerrar chat"
                className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-line text-muted transition hover:border-turq/50 hover:text-turq"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Mensajes */}
            <div
              ref={scrollRef}
              role="log"
              aria-live="polite"
              className="flex-1 space-y-4 overflow-y-auto overscroll-contain p-4"
            >
              {messages.map((msg) => (
                <motion.div
                  key={msg.id}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3 }}
                  className={`flex items-end gap-2.5 ${
                    msg.role === "user" ? "justify-end" : ""
                  }`}
                >
                  {msg.role === "bot" && (
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-line bg-surface">
                      <LogoMark size={16} />
                    </span>
                  )}
                  <div
                    className={
                      msg.role === "bot"
                        ? "max-w-[85%] rounded-2xl rounded-tl-md border border-line bg-card px-3.5 py-2.5 text-[13px] leading-relaxed text-mist/90"
                        : "max-w-[85%] rounded-2xl rounded-tr-md bg-turq px-3.5 py-2.5 text-[13px] leading-relaxed font-medium text-ink"
                    }
                  >
                    {renderFormatted(msg.text)}
                  </div>
                </motion.div>
              ))}
              {typing && <TypingBubble />}
            </div>

            {/* Sugerencias + entrada */}
            <div className="border-t border-line bg-surface/60 p-3">
              {chips && chips.length > 0 && (
                <div className="mb-3 flex flex-wrap gap-2">
                  {chips.map((chip) => (
                    <button
                      key={chip}
                      type="button"
                      onClick={() => send(chip)}
                      className="cursor-pointer rounded-full border border-turq/40 px-3 py-1.5 text-xs font-semibold text-turq transition-colors duration-300 hover:bg-turq/10"
                    >
                      {chip}
                    </button>
                  ))}
                </div>
              )}
              <form onSubmit={handleSubmit} className="flex items-center gap-2">
                <input
                  ref={inputRef}
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="Escribe tu consulta..."
                  aria-label="Escribe tu consulta"
                  className="flex-1 rounded-full border border-line bg-ink px-4 py-2.5 text-sm text-mist outline-none transition-colors placeholder:text-muted/60 focus:border-turq"
                />
                <button
                  type="submit"
                  disabled={!input.trim() || typing}
                  aria-label="Enviar mensaje"
                  className="flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-full bg-turq text-ink transition-all duration-300 hover:bg-turq-soft disabled:cursor-not-allowed disabled:opacity-40"
                >
                  <Send className="h-4 w-4" />
                </button>
              </form>
              <p className="mt-2 text-center text-[10px] leading-relaxed text-muted/80">
                Dev IA responde automáticamente preguntas frecuentes. Para
                atención personalizada, escríbele al equipo.
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Sugerencia proactiva */}
      <AnimatePresence>
        {teaserVisible && !open && !teaserDismissed && !hasOpened && (
          <motion.div
            initial={{ opacity: 0, y: 12, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.95 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="relative max-w-[260px] rounded-2xl rounded-br-md border border-line bg-card shadow-xl"
          >
            <button
              type="button"
              onClick={toggleChat}
              className="block w-full cursor-pointer p-4 pr-9 text-left text-xs leading-relaxed text-mist/85"
            >
              <span className="font-semibold text-turq">Dev IA:</span> ¿Dudas
              sobre precios, servicios o plazos? Pregúntame, estoy en línea.
            </button>
            <button
              type="button"
              onClick={() => setTeaserDismissed(true)}
              aria-label="Cerrar sugerencia"
              className="absolute top-1.5 right-1.5 cursor-pointer p-1 text-muted transition-colors hover:text-mist"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Botón flotante */}
      <button
        type="button"
        onClick={toggleChat}
        aria-label={open ? "Cerrar chat de Dev IA" : "Abrir chat con Dev IA"}
        aria-expanded={open}
        className="relative flex h-14 w-14 cursor-pointer items-center justify-center rounded-full bg-gradient-to-br from-turq to-turq-deep text-ink shadow-[0_10px_36px_-8px_rgba(11,155,194,0.65)] transition-transform duration-300 hover:scale-105"
      >
        {open ? (
          <X className="h-6 w-6" />
        ) : (
          <Bot className="h-6 w-6" strokeWidth={1.9} />
        )}
        {!open && !hasOpened && (
          <span className="absolute -top-1 -right-1 flex h-3.5 w-3.5">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-rojo opacity-60" />
            <span className="relative inline-flex h-3.5 w-3.5 rounded-full border-2 border-ink bg-rojo" />
          </span>
        )}
      </button>
    </div>
  );
}
