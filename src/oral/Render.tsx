import { useState } from 'react';
import type { ApunteTema, ApunteUnidad, BloqueOral, Choice } from '@content/oral/tipos';
import { SECCIONES } from '@content/oral/tipos';
import { MANEUVERS } from '@content/maneuvers';
import { Rich } from '@/components/Rich';
import { textoBolillasDe } from '@/final/ui';
import { Ilustracion } from './Ilustraciones';

/** Un bloque del apunte para el oral. `impreso`: versión para el PDF (sin interacción). */
export function Bloque({ b, impreso }: { b: BloqueOral; impreso?: boolean }) {
  switch (b.t) {
    case 'def':
      return (
        <p className="ap-def">
          <Rich text={b.text} />
        </p>
      );
    case 'paso':
      return (
        <div className="ap-paso">
          <h4>{b.titulo}</h4>
          {b.text && (
            <p>
              <Rich text={b.text} />
            </p>
          )}
          {b.items &&
            (b.ordenada ? (
              <ol>
                {b.items.map((x, i) => (
                  <li key={i}>
                    <Rich text={x} />
                  </li>
                ))}
              </ol>
            ) : (
              <ul>
                {b.items.map((x, i) => (
                  <li key={i}>
                    <Rich text={x} />
                  </li>
                ))}
              </ul>
            ))}
        </div>
      );
    case 'cuadro':
      return (
        <div className="ap-cuadro">
          {b.titulo && <h4>{b.titulo}</h4>}
          <div className="ap-scroll">
            <table>
              <thead>
                <tr>
                  {b.head.map((h, i) => (
                    <th key={i}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {b.filas.map((f, i) => (
                  <tr key={i}>
                    {f.map((c, j) => (
                      <td key={j} data-label={b.head[j] || undefined} className={j === b.marca ? 'is-marca' : undefined}>
                        <Rich text={c} />
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      );
    case 'clave':
      return (
        <div className="ap-clave">
          <h4>{b.titulo}</h4>
          <ul>
            {b.items.map((x, i) => (
              <li key={i}>
                <Rich text={x} />
              </li>
            ))}
          </ul>
        </div>
      );
    case 'ojo':
      return (
        <p className="ap-ojo">
          <strong>Ojo · </strong>
          <Rich text={b.text} />
        </p>
      );
    case 'ejemplo':
      return (
        <p className="ap-ejemplo">
          <strong>Ejemplo · </strong>
          <Rich text={b.text} />
        </p>
      );
    case 'maniobras':
      // El PDF no lleva maniobras: se ven en la web (con el video).
      return impreso ? null : <Maniobras ids={b.ids} impreso={impreso} />;
    case 'ilustracion':
      return <Ilustracion id={b.id} pie={b.pie} />;
    case 'sec':
      return (
        <h4 className="ap-sec">
          <span className="ap-sec__n">{b.n}</span> {b.titulo ?? SECCIONES[b.n]}
        </h4>
      );
    case 'final':
      return (
        <div className="ap-final">
          <div className="ap-final__doc">Pregunta de final · {b.docente}</div>
          <p className="ap-final__q">
            <Rich text={b.q} />
          </p>
          <p>
            <Rich text={b.a} />
          </p>
        </div>
      );
    case 'valores':
      return (
        <div className="ap-valores">
          {b.titulo && <h4>{b.titulo}</h4>}
          <dl>
            {b.filas.map(([k, v], i) => (
              <div key={i}>
                <dt>
                  <Rich text={k} />
                </dt>
                <dd>
                  <Rich text={v} />
                </dd>
              </div>
            ))}
          </dl>
        </div>
      );
    case 'procedimiento':
      return (
        <div className="ap-proc">
          <h4>{b.titulo}</h4>
          <ol>
            {b.pasos.map((x, i) => (
              <li key={i}>
                <Rich text={x} />
              </li>
            ))}
          </ol>
          {b.interpreta && (
            <ul className="ap-proc__int">
              {b.interpreta.map((x, i) => (
                <li key={i}>
                  <Rich text={x} />
                </li>
              ))}
            </ul>
          )}
        </div>
      );
  }
}

const LETRA = 'abcde';

/** Choice interactivo: elegís, se corrige y aparece la explicación. */
function ChoiceWeb({ c, n }: { c: Choice; n: number }) {
  const [sel, setSel] = useState<number | null>(null);
  return (
    <div className="ap-choice">
      <p className="ap-choice__q">
        <b>{n}.</b> <Rich text={c.q} />
      </p>
      <div className="ap-choice__ops">
        {c.opciones.map((o, i) => {
          const cls = sel === null ? '' : i === c.ok ? 'is-ok' : i === sel ? 'is-mal' : 'is-off';
          return (
            <button key={i} type="button" className={cls} disabled={sel !== null} onClick={() => setSel(i)}>
              <span>{LETRA[i]})</span> <Rich text={o} />
            </button>
          );
        })}
      </div>
      {sel !== null && (
        <div className={sel === c.ok ? 'ap-choice__por is-ok' : 'ap-choice__por is-mal'}>
          <p>
            <b>{sel === c.ok ? 'Correcto. ' : 'Incorrecto: es la ' + LETRA[c.ok] + '). '}</b>
            <Rich text={c.por} />
          </p>
          <button type="button" className="nx-btn nx-btn--chico" onClick={() => setSel(null)}>
            Reintentar
          </button>
        </div>
      )}
    </div>
  );
}

/** Preguntas reales de finales del tema: las respondidas dentro del desarrollo + las extra de `practica.finales`. */
function finalesDe(t: ApunteTema) {
  const dentro = t.bloques.filter((b): b is Extract<BloqueOral, { t: 'final' }> => b.t === 'final');
  return [...dentro, ...(t.practica?.finales ?? []).map((f) => ({ t: 'final' as const, ...f }))];
}

export function PracticaTema({ t, impreso }: { t: ApunteTema; impreso?: boolean }) {
  // El PDF no lleva choice ni desarrollo: se practican en la web.
  const p = impreso ? undefined : t.practica;
  const fin = finalesDe(t);
  if (!p && !fin.length) return null;
  return (
    <section className="ap-practica">
      <h4 className="ap-practica__tit">{impreso ? 'Preguntas de finales' : 'Práctica'} · {t.titulo}</h4>
      {p?.choice.length ? (
        <div className="ap-practica__bloque">
          <h5>Choice</h5>
          {impreso ? (
            <>
              <ol className="ap-choice-pr">
                {p.choice.map((c, i) => (
                  <li key={i}>
                    <Rich text={c.q} />
                    <ol type="a">
                      {c.opciones.map((o, j) => (
                        <li key={j}>
                          <Rich text={o} />
                        </li>
                      ))}
                    </ol>
                  </li>
                ))}
              </ol>
              <p className="ap-claves">
                <b>Respuestas: </b>
                {p.choice.map((c, i) => (
                  <span key={i}>
                    {i + 1}) {LETRA[c.ok]} — <Rich text={c.por} />{' '}
                  </span>
                ))}
              </p>
            </>
          ) : (
            p.choice.map((c, i) => <ChoiceWeb key={i} c={c} n={i + 1} />)
          )}
        </div>
      ) : null}
      {p?.desarrollo.length ? (
        <div className="ap-practica__bloque">
          <h5>Desarrollo y oral</h5>
          {p.desarrollo.map((d, i) =>
            impreso ? (
              <p key={i} className="ap-des">
                <b>
                  {i + 1}. <Rich text={d.q} />
                </b>{' '}
                <Rich text={d.a} />
              </p>
            ) : (
              <details key={i} className="ap-des">
                <summary>
                  {i + 1}. <Rich text={d.q} />
                </summary>
                <p>
                  <Rich text={d.a} />
                </p>
              </details>
            ),
          )}
        </div>
      ) : null}
      {fin.length ? (
        <div className="ap-practica__bloque">
          <h5>Preguntas reales de finales</h5>
          {fin.map((f, i) =>
            impreso ? (
              <p key={i} className="ap-des">
                <span className="ap-doc">{f.docente}</span>{' '}
                <b>
                  <Rich text={f.q} />
                </b>{' '}
                (respondida arriba)
              </p>
            ) : (
              <details key={i} className="ap-des">
                <summary>
                  <span className="ap-doc">{f.docente}</span> <Rich text={f.q} />
                </summary>
                <p>
                  <Rich text={f.a} />
                </p>
              </details>
            ),
          )}
        </div>
      ) : null}
      {!impreso && (
        <div className="ap-practica__bloque">
          <h5>Así empiezo la exposición (siempre desde la definición)</h5>
          <p className="ap-inicio">
            <Rich text={t.oral} />
          </p>
        </div>
      )}
    </section>
  );
}

function Maniobras({ ids, impreso }: { ids: string[]; impreso?: boolean }) {
  const ms = ids.map((id) => MANEUVERS.find((m) => m.id === id)).filter(Boolean);
  return (
    <div className="ap-manis">
      <h4>Maniobras</h4>
      {ms.map((m) => (
        <Maniobra key={m!.id} m={m!} impreso={impreso} />
      ))}
    </div>
  );
}

function Maniobra({ m, impreso }: { m: (typeof MANEUVERS)[number]; impreso?: boolean }) {
  const [ver, setVer] = useState(false);
  return (
    <div className="ap-mani">
      <strong>{m.name}</strong>
      <p>
        <Rich text={m.explores} /> <span className="ap-tenue">Posición:</span> <Rich text={m.patientPosition} />
      </p>
      <ol>
        {m.technique.map((p, i) => (
          <li key={i}>
            <Rich text={p} />
          </li>
        ))}
      </ol>
      <p>
        <span className="ap-tenue">Positiva:</span> <Rich text={m.pathologic} />
      </p>
      {!impreso && m.video && (
        <>
          <button type="button" className="nx-btn nx-btn--chico" onClick={() => setVer((v) => !v)}>
            {ver ? 'Ocultar video' : '▶ Ver la maniobra'}
          </button>
          {ver && (
            <div className="ap-video">
              <iframe
                src={`https://www.youtube-nocookie.com/embed/${m.video.youtubeId}?start=${m.video.start}&end=${m.video.end}&rel=0`}
                title={m.name}
                allow="encrypted-media; picture-in-picture; fullscreen"
                loading="lazy"
              />
            </div>
          )}
        </>
      )}
    </div>
  );
}

/** El «Para entenderlo» se omite en el impreso solo si el paso 3 ya es la fisiopatología (evita duplicarla). */
function tieneFisiopatologia(t: ApunteTema): boolean {
  return t.bloques.some((b) => b.t === 'sec' && b.n === 3 && (!b.titulo || /fisiopatolog/i.test(b.titulo)));
}

export function TemaOral({ t, impreso }: { t: ApunteTema; impreso?: boolean }) {
  return (
    <section className="ap-tema" id={t.tema}>
      <header className="ap-tema__head">
        <h3>{t.titulo}</h3>
        <span className="ap-bol">{textoBolillasDe(t.tema)}</span>
      </header>
      {impreso && t.porque && !tieneFisiopatologia(t) && (
        <div className="ap-porque">
          <h4>Para entenderlo</h4>
          <ol>
            {t.porque.map((x, i) => (
              <li key={i}>
                <Rich text={x} />
              </li>
            ))}
          </ol>
        </div>
      )}
      {t.bloques.map((b, i) => (
        <Bloque key={i} b={b} impreso={impreso} />
      ))}
      {t.bloques.some((b) => b.t === 'sec') ? (
        <div className="ap-oral">
          <h4 className="ap-sec">
            <span className="ap-sec__n">9</span> {SECCIONES[9]}
          </h4>
          <p>
            <Rich text={t.oral} />
          </p>
        </div>
      ) : impreso ? (
        <div className="ap-oral">
          <h4>Así lo digo en el oral</h4>
          <p>
            <Rich text={t.oral} />
          </p>
        </div>
      ) : (
        <details className="ap-oral">
          <summary>Así lo digo en el oral (1 minuto)</summary>
          <p>
            <Rich text={t.oral} />
          </p>
        </details>
      )}
      {t.repreguntas?.length ? (
        impreso ? (
          <div className="ap-rep">
            <h4>Repreguntas</h4>
            {t.repreguntas.map((r, i) => (
              <p key={i}>
                <strong>
                  <Rich text={r.q} />
                </strong>{' '}
                <Rich text={r.a} />
              </p>
            ))}
          </div>
        ) : (
          <div className="ap-rep">
            <h4>Repreguntas</h4>
            {t.repreguntas.map((r, i) => (
              <details key={i}>
                <summary>
                  <Rich text={r.q} />
                </summary>
                <p>
                  <Rich text={r.a} />
                </p>
              </details>
            ))}
          </div>
        )
      ) : null}
      <PracticaTema t={t} impreso={impreso} />
      <p className="ap-fuentes">Fuentes: {t.fuentes}</p>
    </section>
  );
}

/** Título del síndrome cuando cambia de un tema al siguiente. */
export function GrupoTitulo({ grupo }: { grupo: string }) {
  return <h2 className="ap-grupo">{grupo}</h2>;
}

export function NoOlvidar({ a, impreso }: { a: ApunteUnidad; impreso?: boolean }) {
  return (
    <section className="ap-noolvidar">
      <h3>Lo que no te podés olvidar</h3>
      <dl>
        {a.noOlvidar.map((x, i) =>
          impreso ? (
            <div key={i}>
              <dt>
                <Rich text={x.q} />
              </dt>
              <dd>
                <Rich text={x.a} />
              </dd>
            </div>
          ) : (
            <details key={i}>
              <summary>
                <Rich text={x.q} />
              </summary>
              <p>
                <Rich text={x.a} />
              </p>
            </details>
          ),
        )}
      </dl>
    </section>
  );
}

export function IntroUnidad({ a, impreso }: { a: ApunteUnidad; impreso?: boolean }) {
  if (!a.intro) return null;
  return (
    <section className="ap-tema ap-intro" id="integrar">
      <header className="ap-tema__head">
        <h3>{a.intro.titulo}</h3>
      </header>
      {a.intro.bloques.map((b, i) => (
        <Bloque key={i} b={b} impreso={impreso} />
      ))}
    </section>
  );
}
