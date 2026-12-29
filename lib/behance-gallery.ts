/**
 * Piezas reales publicadas en Behance (mauricioyepes), mostradas DENTRO de
 * realgroupentertainment.com. Sin botón que redirija: la galería vive aquí.
 * URLs del CDN de Behance verificadas en la página pública del proyecto
 * el 2026-12-29. No se incluyen marcas sin proyecto Behance confirmado.
 */
export type BehanceGallery = {
  title: string;
  context: string;
  pieces: { src: string; alt: string; label: string }[];
};

export const behanceGalleries: Record<string, BehanceGallery> = {
  "brow-daddy": {
    title: "Brow Daddy Anniversary",
    context:
      "Campaña de aniversario Brow Daddy: hero, piezas sociales y newsletter como una sola familia visual dorada. Piezas reales del proyecto publicado en Behance, visibles aquí sin salir del sitio.",
    pieces: [
      {
        src: "https://mir-s3-cdn-cf.behance.net/project_modules/disp_webp/ae7175180409579.650a5cdf46eb1.png",
        alt: "Brow Daddy Anniversary — pieza principal de campaña",
        label: "Hero",
      },
      {
        src: "https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/b30628180409579.650a5cde66f9f.png",
        alt: "Brow Daddy Anniversary — pieza de campaña 2",
        label: "Posts",
      },
      {
        src: "https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/653ed1180409579.650a5cde67c7e.png",
        alt: "Brow Daddy Anniversary — pieza de campaña 3",
        label: "Posts",
      },
      {
        src: "https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/561e03180409579.650a5cdedd6d4.png",
        alt: "Brow Daddy Anniversary — pieza de campaña 4",
        label: "Posts",
      },
      {
        src: "https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/441f48180409579.650a5cdede208.png",
        alt: "Brow Daddy Anniversary — pieza de campaña 5",
        label: "Posts",
      },
    ],
  },
};
