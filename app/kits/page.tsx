import type { Metadata } from "next";
import Link from "next/link";
import Reveal from "@/components/Reveal";
import Portal from "@/components/rge/Portal";
import KitStudio from "@/components/rge/KitStudio";
import KitFan from "@/components/rge/KitFan";
import { T } from "@/components/i18n/Lang";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Kits de plantillas para tu negocio",
  description:
    "Kits de Real Group: 30 plantillas de Canva en español y 60 textos listos para las redes de tu negocio. Pago único y descarga inmediata.",
  path: "/kits",
  ogTitle: "Kits de plantillas — Real Group",
});

const kits = [
  { name: "Restaurante Lleno", for: "Restaurantes y cafeterías: platos del día, promociones, delivery, reseñas y fechas especiales.", url: "https://buy.stripe.com/6oU7sN2BW27S2Ef4nW0VO00" },
  { name: "Salón Lleno", for: "Salones, barberías y spas: servicios, antes y después, listas de precios y citas libres.", url: "https://buy.stripe.com/bJeeVfa4oaEo92DaMk0VO01" },
  { name: "Casa Vendida", for: "Realtors: nueva en el mercado, open house, vendida, consejos y testimonios.", url: "https://buy.stripe.com/eVq28t6Sc6o8baL3jS0VO02" },
  { name: "Matrícula Abierta", for: "Academias, clases y tutorías: cupos, horarios, precios y reseñas.", url: "https://buy.stripe.com/fZubJ36Sc7sc92D8Ec0VO03" },
  { name: "Agenda Llena", for: "Limpieza, jardinería y lavado de autos: antes y después, precios, planes y horarios libres.", url: "https://buy.stripe.com/fZuaEZgsMaEo3Ij07G0VO04" },
];

export default function KitsPage() {
  return (
    <div className="pb-24 md:pb-32">
      <header className="relative flex min-h-[max(640px,100svh)] flex-col justify-end overflow-hidden bg-ink pb-12 pt-28">
        <Portal />
        <div className="container-px relative z-10 mx-auto flex w-full max-w-content flex-col items-center text-center">
          <h1 className="max-w-4xl text-[clamp(2.4rem,7vw,4.5rem)] font-black leading-[0.97] tracking-tight text-paper">
            <T k="Las redes de tu negocio, listas hoy." />
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-7 text-paper/90 sm:text-lg">
            <T k="Cada kit trae 30 plantillas de Canva en español (22 posts, 6 historias y 2 portadas) y 60 textos para copiar. Funciona con Canva gratis. Pagas una vez y descargas al instante." />
          </p>
          <p className="mt-4 text-sm font-semibold text-gold">
            <T k="Precio de lanzamiento: $19 (normal $27). El código se aplica solo." />
          </p>
          <a href="#estudio" className="mt-6 inline-flex min-h-12 items-center rounded-full bg-gold px-7 text-sm font-bold text-black transition hover:scale-[1.04]">
            <T k="Ver la Colección Negro y Oro ↓" />
          </a>
        </div>
      </header>

      <KitFan />

      <div className="container-px mx-auto max-w-content">
        <div className="mt-20 max-w-3xl">
          <h2 className="text-3xl font-black text-paper sm:text-4xl"><T k="¿Qué es un kit?" /></h2>
          <p className="mt-4 text-lg leading-8 text-bone"><T k="Son las publicaciones de redes de tu negocio ya diseñadas. Eliges el kit de tu oficio, cambias tu nombre y tus precios en Canva y publicas." /></p>
        </div>
        <Reveal delay={0.1}>
          <ul className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {kits.map((k) => (
              <li key={k.name} className="flex flex-col rounded-2xl border border-line p-6">
                <h2 className="text-xl font-semibold text-paper">{k.name}</h2>
                <p className="mt-3 flex-1 text-sm leading-6 text-bone"><T k={k.for} /></p>
                <p className="mt-6 text-paper">
                  <span className="text-3xl font-semibold">$19</span> <s className="text-sm text-bone">$27</s>
                </p>
                <a
                  href={`${k.url}?prefilled_promo_code=LANZAMIENTO`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 inline-flex min-h-11 items-center justify-center rounded-full bg-gold px-6 font-semibold text-black hover:opacity-90"
                >
                  <T k="Comprar" />
                </a>
              </li>
            ))}
            <li className="flex flex-col rounded-2xl border border-gold p-6">
              <h2 className="text-xl font-semibold text-paper"><T k="¿Prefieres que lo hagamos nosotros?" /></h2>
              <p className="mt-3 flex-1 text-sm leading-6 text-bone">
                <T k="Piloto de atención por WhatsApp: $299 por 30 días, sin permanencia." />
              </p>
              <Link href="/#demos" className="mt-6 inline-flex min-h-11 items-center justify-center rounded-full border border-line px-6 text-paper hover:bg-paper hover:text-black">
                <T k="Ver el piloto" />
              </Link>
            </li>
          </ul>
        </Reveal>

        <KitStudio />

        <div className="mt-14 max-w-2xl space-y-3 border-t border-line pt-8 text-sm leading-6 text-bone">
          <p><T k="Pago seguro con tarjeta en Stripe. El cargo aparece en tu estado de cuenta como REAL GROUP." /></p>
          <p><T k="Licencia para tu propio negocio; no se permite revender ni redistribuir las plantillas." /></p>
          <p><T k="Producto digital: no hay reembolsos una vez entregado el PDF. Si un enlace no abre o el archivo llega dañado, lo resolvemos o devolvemos el dinero dentro de 14 días." /></p>
          <p><T k="Soporte:" /> <a className="underline" href="mailto:mauricio@realgroupentertainment.com">mauricio@realgroupentertainment.com</a></p>
        </div>
      </div>
    </div>
  );
}
