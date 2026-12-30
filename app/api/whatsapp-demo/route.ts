// Webhook demo WhatsApp Real Group — Meta Cloud API. $0 en el Vercel ya existente.
// Env: WA_VERIFY_TOKEN (verificación Meta), WA_TOKEN (token Meta), WA_PHONE_ID.
// Sin WA_TOKEN/WA_PHONE_ID: modo seco, no envía nada y devuelve los payloads.
export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const VALOR: Record<string, string> = {
  es: "Esto que acaba de probar es el sistema de Real Group: su web y Google traen al paciente, WhatsApp atiende en español e inglés, califica, agenda, recuerda la cita y pide la reseña.\n\n*Piloto: $299 por 30 días, sin permanencia.* Lo operamos nosotros. ¿Quiere que lo montemos en su clínica? Responda *SÍ* y le agendamos una llamada de 10 minutos.",
  en: "What you just tried is the Real Group system: your website and Google bring the patient in, WhatsApp answers in English and Spanish, qualifies, books, reminds and asks for the review.\n\n*Pilot: $299 for 30 days, no lock-in.* We operate it for you. Want it in your clinic? Reply *YES* for a 10-minute call.",
};
type Textos = { hola: string; servicio: string; urgencia: string; zona: string; horario: string;
  confirma: (d: Record<string, string>) => string; listo: (h: string) => string; humano: string; noentiendo: string };
const T: Record<string, Textos> = {
  es: { hola: "Hola, gracias por escribir. Soy el asistente de la clínica (demo Real Group). ¿En qué idioma prefiere? / Which language do you prefer?",
    servicio: "Perfecto. ¿Qué necesita?", urgencia: "¿Es urgente o puede esperar unos días?",
    zona: "¿En qué zona de Miami está? (ej.: Hialeah, Doral, Kendall)",
    horario: "Gracias. Estos son los próximos espacios de demostración. ¿Cuál le queda bien?",
    confirma: (d: Record<string, string>) => `Revise su cita de demostración:\n• Servicio: ${d.s}\n• Urgencia: ${d.u}\n• Zona: ${d.z}\n• Horario: ${d.h}\n\n¿Confirmo?`,
    listo: (h: string) => `✅ Cita de demostración confirmada para ${h}. Le llegará un recordatorio antes y, después de la visita, le pediremos su reseña en Google.`,
    humano: "Claro, le paso con una persona del equipo. En horario laboral le respondemos por este mismo chat.",
    noentiendo: "No le entendí. Toque una opción o escriba HUMANO para hablar con una persona." },
  en: { hola: "Hello, thanks for writing. I'm the clinic assistant (Real Group demo). Which language do you prefer? / ¿En qué idioma prefiere?",
    servicio: "Great. What do you need?", urgencia: "Is it urgent, or can it wait a few days?",
    zona: "What area of Miami are you in? (e.g. Hialeah, Doral, Kendall)",
    horario: "Thanks. Here are the next demo slots. Which works for you?",
    confirma: (d: Record<string, string>) => `Please review your demo appointment:\n• Service: ${d.s}\n• Urgency: ${d.u}\n• Area: ${d.z}\n• Time: ${d.h}\n\nShall I confirm?`,
    listo: (h: string) => `✅ Demo appointment confirmed for ${h}. You'll get a reminder beforehand and, after the visit, we'll ask for your Google review.`,
    humano: "Of course, I'm connecting you with a team member. During business hours we'll reply right here.",
    noentiendo: "I didn't get that. Tap an option or type HUMAN to talk to a person." },
};
const SERVICIOS: Record<string, [string, string][]> = { es: [["limpieza","Limpieza"],["implantes","Implantes"],["dolor","Dolor / urgencia"],["otro","Otro"]],
                    en: [["limpieza","Cleaning"],["implantes","Implants"],["dolor","Pain / urgent"],["otro","Other"]] };
const URGENCIA: Record<string, [string, string][]> = { es: [["hoy","Hoy, es urgente"],["semana","Esta semana"],["sin_prisa","Sin prisa"]],
                   en: [["hoy","Today, urgent"],["semana","This week"],["sin_prisa","No rush"]] };
const HORARIOS: Record<string, [string, string][]> = { es: [["slot1","Mañana 9:00 a.m."],["slot2","Mañana 11:30 a.m."],["slot3","Mañana 3:00 p.m."]],
                   en: [["slot1","Tomorrow 9:00 a.m."],["slot2","Tomorrow 11:30 a.m."],["slot3","Tomorrow 3:00 p.m."]] };

const texto = (to: string, body: string) => ({ messaging_product: "whatsapp", to, type: "text", text: { body } });
const botones = (to: string, body: string, opts: [string, string][]) => ({ messaging_product: "whatsapp", to, type: "interactive",
  interactive: { type: "button", body: { text: body },
    action: { buttons: opts.slice(0, 3).map(([id, title]) => ({ type: "reply", reply: { id, title: title.slice(0, 20) } })) } } });
const lista = (to: string, body: string, boton: string, opts: [string, string][]) => ({ messaging_product: "whatsapp", to, type: "interactive",
  interactive: { type: "list", body: { text: body },
    action: { button: boton.slice(0, 20),
      sections: [{ title: "Opciones", rows: opts.slice(0, 10).map(([id, title]) => ({ id, title: title.slice(0, 24) })) }] } } });

type Sesion = { paso: string; lang: string; datos: Record<string, string> };
const sesiones = new Map<string, Sesion>();
function responder(de: string, entradaRaw: string) {
  let s = sesiones.get(de);
  if (!s) { s = { paso: "idioma", lang: "es", datos: {} }; sesiones.set(de, s); }
  const entrada = (entradaRaw || "").trim();
  const e = entrada.toLowerCase();
  const label = (tabla: Record<string, [string, string][]>, id: string) => (tabla[s.lang].find(([i]) => i === id) || [id, id])[1];
  const has = (tabla: Record<string, [string, string][]>, id: string) => tabla[s.lang].some(([i]) => i === id);
  if (["humano", "human", "persona", "agente"].includes(e)) {
    s.paso = "humano"; return [texto(de, T[s.lang].humano)];
  }
  if (["hola", "demo", "hello", "hi", "menu", "menú", "inicio", "start"].includes(e) ||
      (s.paso === "idioma" && !["es", "en"].includes(e))) {
    s.paso = "idioma";
    return [botones(de, T.es.hola, [["es", "Español"], ["en", "English"]])];
  }
  if (s.paso === "idioma" && ["es", "en"].includes(e)) {
    s.lang = e; s.paso = "servicio";
    return [lista(de, T[e].servicio, e === "es" ? "Ver opciones" : "See options", SERVICIOS[e])];
  }
  if (s.paso === "servicio" && has(SERVICIOS, e)) {
    s.datos.s = label(SERVICIOS, e); s.paso = "urgencia";
    return [botones(de, T[s.lang].urgencia, URGENCIA[s.lang])];
  }
  if (s.paso === "urgencia" && has(URGENCIA, e)) {
    s.datos.u = label(URGENCIA, e); s.paso = "zona";
    return [texto(de, T[s.lang].zona)];
  }
  if (s.paso === "zona" && e.length >= 2) {
    s.datos.z = entrada; s.paso = "horario";
    return [lista(de, T[s.lang].horario, s.lang === "es" ? "Ver horarios" : "See times", HORARIOS[s.lang])];
  }
  if (s.paso === "horario" && has(HORARIOS, e)) {
    s.datos.h = label(HORARIOS, e); s.paso = "confirma";
    return [botones(de, T[s.lang].confirma(s.datos),
      [["confirmar", s.lang === "es" ? "Confirmar" : "Confirm"], ["cambiar", s.lang === "es" ? "Cambiar" : "Change"]])];
  }
  if (s.paso === "confirma" && e === "cambiar") {
    s.paso = "horario";
    return [lista(de, T[s.lang].horario, s.lang === "es" ? "Ver horarios" : "See times", HORARIOS[s.lang])];
  }
  if (s.paso === "confirma" && e === "confirmar") {
    s.paso = "listo";
    return [texto(de, T[s.lang].listo(s.datos.h)), texto(de, VALOR[s.lang])];
  }
  if (s.paso === "listo" && ["sí", "si", "yes"].includes(e)) {
    s.paso = "humano";
    return [texto(de, s.lang === "es"
      ? "Perfecto. Una persona de Real Group le escribe por aquí para agendar la llamada de 10 minutos."
      : "Perfect. Someone from Real Group will message you here to book the 10-minute call.")];
  }
  return [texto(de, T[s.lang].noentiendo)];
}

async function enviar(payload: Record<string, unknown>): Promise<{ seco: boolean; payload?: Record<string, unknown>; status?: number }> {
  const token = process.env.WA_TOKEN;
  const phoneId = process.env.WA_PHONE_ID;
  if (!token || !phoneId) return { seco: true, payload };
  const version = process.env.WA_GRAPH_VERSION || "v21.0";
  const r = await fetch(`https://graph.facebook.com/${version}/${phoneId}/messages`, {
    method: "POST",
    headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
  return { seco: false, status: r.status };
}

export async function GET(req: Request) {
  const q = new URL(req.url).searchParams;
  const verify = process.env.WA_VERIFY_TOKEN || "realgroup-demo";
  if (q.get("hub.mode") === "subscribe" && q.get("hub.verify_token") === verify) {
    return new Response(q.get("hub.challenge") || "", { status: 200 });
  }
  return new Response("Forbidden", { status: 403 });
}

export async function POST(req: Request) {
  let data: { entry?: { changes?: { value?: { messages?: { from: string; type: string; text?: { body?: string }; interactive?: { button_reply?: { id?: string }; list_reply?: { id?: string } } }[] } }[] }[] } = {};
  try { data = await req.json(); } catch { data = {}; }
  const resultados = [];
  for (const entry of data.entry || []) {
    for (const ch of entry.changes || []) {
      for (const msg of ch.value?.messages || []) {
        const de = msg.from;
        let entrada = "";
        if (msg.type === "text") entrada = msg.text?.body || "";
        if (msg.type === "interactive") {
          entrada = msg.interactive?.button_reply?.id || msg.interactive?.list_reply?.id || "";
        }
        for (const payload of responder(de, entrada)) resultados.push(await enviar(payload));
      }
    }
  }
  const seco = resultados.some((r) => r.seco);
  return Response.json(seco
    ? { ok: true, modo: "seco", respuestas: resultados.map((r) => r.payload) }
    : { ok: true, modo: "real", enviados: resultados.length });
}
