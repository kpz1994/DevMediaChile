import { PageHeader } from "../components/PageHeader";
import { Plans } from "../components/Plans";
import { FAQ } from "../components/FAQ";
import { CtaBanner } from "../components/CtaBanner";

export default function Planes() {
  return (
    <>
      <PageHeader
        eyebrow="Planes y precios"
        title={
          <>
            Elige tu plan y{" "}
            <span className="font-accent font-normal italic text-rojo">
              empieza a crecer
            </span>
          </>
        }
        description="Planes estándar al mercado chileno, en pesos chilenos y sin letra chica. Sitios web, rediseño o marketing: tú eliges el punto de partida."
      />

      <Plans withHeader={false} />
      <FAQ />

      <CtaBanner
        title={
          <>
            ¿Dudas entre{" "}
            <span className="font-accent font-normal italic text-turq">
              dos planes
            </span>
            ?
          </>
        }
        description="Escríbenos y te asesoramos gratis para elegir el plan perfecto según tu negocio y presupuesto."
      />
    </>
  );
}
