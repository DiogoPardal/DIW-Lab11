import Image from "next/image";
import type { Tecnologia } from "@/app/data/tecnologia";
import ContadorPersonalizado from "@/components/ContadorPersonalizado/ContadorPersonalizado";

export default function TecnologiaDetailsCard({
  tecnologia,
}: {
  tecnologia: Tecnologia;
}) {
  const { title, image, description, rating } = tecnologia;

  return (
    <article className="mt-4 rounded-xl border border-blue-300 bg-white p-4 shadow-sm">
      <Image
        src={`/tecnologias/${image}`}
        alt={`Logótipo de ${title}`}
        width={56}
        height={56}
        className="mb-3 h-14 w-14"
      />
      <h2>{title}</h2>
      <p>{description}</p>
      <p aria-label={`Classificação: ${rating} em 5`}>
        {"★".repeat(rating)}
        {"☆".repeat(5 - rating)}
      </p>
      <ContadorPersonalizado title={title} />
    </article>
  );
}
