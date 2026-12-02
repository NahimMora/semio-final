import { Fragment, useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { SISTEMAS_FINAL } from '@content/final/temas';
import { UNIDADES } from '@content/final/unidades';
import type { ApunteUnidad } from '@content/oral/tipos';
import { cargarApunte } from '@/oral/apuntes';
import { GrupoTitulo, IntroUnidad, NoOlvidar, TemaOral } from '@/oral/Render';
import '@/styles/apunte-print.css';

/** Apunte de un sistema para imprimir: /imprimir/apunte/<sistema>. Base del PDF. */
export function ImprimirApunte() {
  const { sistema } = useParams();
  const sis = SISTEMAS_FINAL.find((s) => s.id === sistema);
  const [aps, setAps] = useState<ApunteUnidad[] | null>(null);
  useEffect(() => {
    document.documentElement.dataset.tema = 'impreso';
    const us = UNIDADES.filter((u) => u.sistema === sistema);
    void Promise.all(us.map((u) => cargarApunte(u.id))).then((l) => setAps(l.filter((x): x is ApunteUnidad => !!x)));
  }, [sistema]);
  if (!sis) return <p>Sistema inexistente.</p>;
  if (!aps) return <p>Cargando…</p>;
  const temas = aps.flatMap((a) => a.temas);
  return (
    <div className="pr">
      <header className="pr-portada">
        <div className="pr-kicker">Semiología · final oral · Fundación Barceló</div>
        <h1>{sis.titulo}</h1>
        {temas.length > 1 && (
          <ol className="pr-indice">
            {temas.map((t) => (
              <li key={t.tema}>{t.titulo}</li>
            ))}
          </ol>
        )}
        <p className="pr-como">
          Cómo leerlo: cada patología sigue siempre el mismo orden (1 definición · 2 etiología · 3 fisiopatología · 4 clínica · 5 examen físico · 6 clasificación y gravedad · 7 diagnóstico · 8 tratamiento · 9 cómo empiezo en el oral) y cierra con las preguntas reales de finales. Las maniobras, el choice y los desarrollos están en la web. Al final del sistema: <b>Lo que no te podés olvidar</b>.
        </p>
      </header>
      {aps.map((a) => (
        <div key={a.unidad}>
          {a.intro && (
            <div className="pr-intro">
              <IntroUnidad a={a} impreso />
            </div>
          )}
          {a.temas.map((t, k) => (
            <Fragment key={t.tema}>
              {t.grupo && t.grupo !== a.temas[k - 1]?.grupo && (
                <div className="pr-grupo">
                  <GrupoTitulo grupo={t.grupo} />
                </div>
              )}
              <div className="pr-tema">
                <TemaOral t={t} impreso />
              </div>
            </Fragment>
          ))}
        </div>
      ))}
      <div className="pr-tema pr-final">
        {aps.map((a) => (
          <NoOlvidar key={a.unidad} a={a} impreso />
        ))}
      </div>
      <div id="listo-para-pdf" />
    </div>
  );
}
