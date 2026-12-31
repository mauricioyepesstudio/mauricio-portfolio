import type { Metadata } from "next";
import Composer from "@/components/motion/Composer";
import Plans from "@/components/motion/Plans";

export const metadata: Metadata = {
  title: "Cree su pieza",
  description: "Escriba su mensaje y vea un boceto al instante. Planes de Real Group Entertainment.",
};

export default function CrearPage() {
  return (
    <>
      <Composer />
      <Plans />
    </>
  );
}
