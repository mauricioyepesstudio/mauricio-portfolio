// Recorrido por dentro de cada plataforma. Solo pantallas reales y funciones que existen hoy.
export type TourStop = { title: string; text: string; can: string[]; image: string; width: number; height: number; alt: string };
export type PlatformTour = { name: string; tagline: string; intro: string; url: string; urlLabel: string; stops: TourStop[] };

const b = "/studio/tours/belong";

export const platformTours: Record<string, PlatformTour> = {
  belong: {
    name: "BELONG",
    tagline: "Construye una vida que importe.",
    intro: "Una red social donde el progreso real importa más que la atención. Esto es lo que ves y lo que puedes hacer cuando entras.",
    url: "https://www.belongasone.com",
    urlLabel: "Abrir BELONG",
    stops: [
      { title: "Tu mundo", text: "La pantalla de inicio reúne tu día: tu energía, tu enfoque y la gente conectada contigo.", can: ["Publicar una actualización", "Empezar una misión", "Encontrar personas afines"], image: `${b}/home.jpg`, width: 1556, height: 726, alt: "BELONG: pantalla de inicio" },
      { title: "Tus proyectos", text: "Cada idea se vuelve un proyecto con su equipo y su avance visible.", can: ["Crear proyectos dentro de una comunidad", "Organizar tareas, archivos y conversaciones", "Seguir el progreso con metas"], image: `${b}/projects.jpg`, width: 1556, height: 556, alt: "BELONG: tus proyectos" },
      { title: "Oportunidades", text: "La plataforma cruza tus fortalezas con proyectos, comunidades y personas.", can: ["Ver dónde encajas", "Sumarte a un proyecto", "Seguir tu siguiente mejor paso"], image: `${b}/opportunities.jpg`, width: 1556, height: 600, alt: "BELONG: oportunidades" },
      { title: "Tu perfil", text: "Tu historia se construye con lo que haces, no con lo que presumes.", can: ["Publicar fotos, videos e ideas", "Mostrar tus proyectos y comunidades", "Reunir tu impacto"], image: `${b}/profile.jpg`, width: 1556, height: 726, alt: "BELONG: perfil" },
      { title: "La tienda", text: "Ropa y accesorios con arte propio, para llevar puesto lo que defiendes.", can: ["Abrir el cierre y recorrer el perchero", "Tocar una pieza para verla", "Comprar con pago seguro e impresión bajo pedido"], image: `${b}/shop.jpg`, width: 1556, height: 680, alt: "BELONG: tienda" },
    ],
  },
};
