import tecnologias from "@/app/data/tecnologias.json";
import TecnologiaCard from "@/components/TecnologiaCard/TecnologiaCard";

export default function TecnologiasPage() {
  return (
    <section>
      <h2>Tecnologias Exploradas</h2>
      <ul className="grid list-none grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {tecnologias.map((tecnologia, index) => (
          <TecnologiaCard
            key={tecnologia.title}
            tecnologia={tecnologia}
            index={index}
          />
        ))}
      </ul>
    </section>
  );
}
