import Image from "next/image";
import Link from "next/link";
import type { Tecnologia } from "@/app/data/tecnologia";
import ContadorPersonalizado from "@/components/ContadorPersonalizado/ContadorPersonalizado";

export default function TecnologiaCard({
  tecnologia,
  index,
}: {
  tecnologia: Tecnologia;
  index: number;
}) {
  const { title, image, description, rating } = tecnologia;

  return (
    <li className="mt-0 rounded-xl border border-blue-300 bg-white p-4 shadow-sm">
      <Image
        src={`/tecnologias/${image}`}
        alt={`Logótipo de ${title}`}
        width={56}
        height={56}
        className="mb-3 h-14 w-14"
      />
      <h3 className="font-bold">
        <Link className="underline" href={`/tecnologias/${index}`}>
          {title}
        </Link>
      </h3>
      <p>{description}</p>
      <p aria-label={`Classificação: ${rating} em 5`}>
        {"★".repeat(rating)}
        {"☆".repeat(5 - rating)}
      </p>
      <ContadorPersonalizado title={title} />
    </li>
  );
}
