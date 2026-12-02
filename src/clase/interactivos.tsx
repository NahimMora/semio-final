// Piezas interactivas dentro de las diapositivas (solo web): simuladores y calculadoras para entender
// lo que explican los profesores. Cada una se usa con { t: 'interactivo', id } en un mazo.
import { useState, type ReactNode } from 'react';
import { Txt } from './Diapositiva';

export type InteractivoId = 'prueba-bd' | 'sindromes-tx' | 'light' | 'curb65' | 'gravedad-asma' | 'hipoxemia' | 'patrones-resp' | 'clasif-hta' | 'framingham' | 'forrester' | 'soplos';

export function Interactivo({ id }: { id: InteractivoId }) {
  switch (id) {
    case 'prueba-bd':
      return <PruebaBD />;
    case 'sindromes-tx':
      return <SindromesTx />;
    case 'light':
      return <Light />;
    case 'curb65':
      return <Curb65 />;
    case 'gravedad-asma':
      return <GravedadAsma />;
    case 'hipoxemia':
      return <Hipoxemia />;
    case 'patrones-resp':
      return <PatronesResp />;
    case 'clasif-hta':
      return <ClasifHta />;
    case 'framingham':
      return <Framingham />;
    case 'forrester':
      return <Forrester />;
    case 'soplos':
      return <Soplos />;
  }
}

function Marco({ titulo, children }: { titulo: string; children: ReactNode }) {
  return (
    <div className="sl-int">
      <div className="sl-int__tit">▶ Probalo · {titulo}</div>
      {children}
    </div>
  );
}

function Num({ label, v, set, min, max, step = 1, suf }: { label: string; v: number; set: (n: number) => void; min: number; max: number; step?: number; suf?: string }) {
  return (
    <label className="sl-int__num">
      <span>{label}</span>
      <input type="range" min={min} max={max} step={step} value={v} onChange={(e) => set(Number(e.target.value))} />
      <b>
        {v}
        {suf}
      </b>
    </label>
  );
}

function Veredicto({ ok, children }: { ok: boolean | null; children: ReactNode }) {
  return <div className={`sl-int__ver ${ok === null ? '' : ok ? 'is-rosa' : 'is-azul'}`}>{children}</div>;
}

/* ───────────── Espirometría + prueba broncodilatadora ───────────── */
function PruebaBD() {
  const [cvf, setCvf] = useState(4000);
  const [vef1, setVef1] = useState(2400);
  const [post, setPost] = useState(2800);
  const tiff = vef1 / cvf;
  const obstr = tiff < 0.7;
  const dif = post - vef1;
  const pct = (dif / vef1) * 100;
  const positiva = pct >= 12 && dif >= 200;
  return (
    <Marco titulo="espirometría y prueba broncodilatadora">
      <div className="sl-int__grid">
        <Num label="CVF basal" v={cvf} set={setCvf} min={2000} max={6000} step={50} suf=" mL" />
        <Num label="VEF1 basal" v={vef1} set={(n) => setVef1(Math.min(n, cvf))} min={600} max={5000} step={50} suf=" mL" />
        <Num label="VEF1 a los 15–20 min del salbutamol" v={post} set={setPost} min={600} max={5500} step={50} suf=" mL" />
      </div>
      <div className="sl-int__barra">
        <div style={{ width: `${Math.min(100, tiff * 100)}%` }} className={obstr ? 'is-azul' : 'is-rosa'} />
        <span className="sl-int__corte" style={{ left: '70%' }}>0,70</span>
      </div>
      <Veredicto ok={null}>
        Tiffeneau (VEF1/CVF) = <b>{tiff.toFixed(2)}</b> → {obstr ? <b>patrón obstructivo</b> : 'sin obstrucción (≥ 0,70)'}
      </Veredicto>
      {obstr && (
        <Veredicto ok={positiva}>
          Cambio del VEF1: <b>{dif >= 0 ? '+' : ''}{dif} mL</b> (<b>{pct.toFixed(0)} %</b>) →{' '}
          {positiva ? (
            <>
              <b>prueba POSITIVA</b> (≥ 12 % y ≥ 200 mL): obstrucción <b>reversible → asma</b>
            </>
          ) : (
            <>
              <b>prueba NEGATIVA</b>: obstrucción <b>no reversible → pensar en EPOC</b>
            </>
          )}
        </Veredicto>
      )}
    </Marco>
  );
}

/* ───────────── Síndromes según los hallazgos del examen ───────────── */
type Hallazgo = { vv: string; perc: string; aus: string; med: string };
const SX: Record<string, Hallazgo & { nombre: string }> = {
  normal: { nombre: 'Normal', vv: 'Normales', perc: 'Sonoridad', aus: 'Murmullo vesicular', med: 'Central' },
  obstructivo: { nombre: 'Obstructivo (asma, EPOC)', vv: 'Disminuidas', perc: 'Hipersonoridad', aus: 'Espiración prolongada, sibilancias', med: 'Central' },
  condensacion: { nombre: 'Condensación (neumonía)', vv: 'AUMENTADAS', perc: 'Matidez', aus: 'Soplo tubario, crepitantes', med: 'Central' },
  atelectasia: { nombre: 'Atelectasia', vv: 'Abolidas', perc: 'Matidez', aus: 'Silencio auscultatorio', med: 'Hacia el lado enfermo' },
  derrame: { nombre: 'Derrame pleural', vv: 'Abolidas (↑ en el borde)', perc: 'Matidez, columna mate', aus: 'MV abolido; soplo pleurítico y egofonía en el borde', med: 'Hacia el lado sano (si es grande)' },
  neumotorax: { nombre: 'Neumotórax', vv: 'Disminuidas o abolidas', perc: 'Hipersonoridad / timpanismo', aus: 'MV abolido; soplo anfórico', med: 'Hacia el lado sano (a tensión)' },
};
function SindromesTx() {
  const [sel, setSel] = useState('condensacion');
  const [adivina, setAdivina] = useState<string | null>(null);
  const [caso, setCaso] = useState('derrame');
  const h = SX[sel];
  const c = SX[caso];
  const otro = () => {
    const ks = Object.keys(SX).filter((k) => k !== 'normal' && k !== caso);
    setCaso(ks[Math.floor(Math.random() * ks.length)]);
    setAdivina(null);
  };
  return (
    <Marco titulo="qué encuentro en cada síndrome">
      <div className="sl-int__chips">
        {Object.entries(SX).map(([k, v]) => (
          <button key={k} type="button" className={k === sel ? 'is-on' : ''} onClick={() => setSel(k)}>
            {v.nombre}
          </button>
        ))}
      </div>
      <table className="sl-cuadro is-compacto">
        <tbody>
          <tr><th>Vibraciones vocales</th><td>{h.vv}</td></tr>
          <tr><th>Percusión</th><td>{h.perc}</td></tr>
          <tr><th>Auscultación</th><td>{h.aus}</td></tr>
          <tr><th>Mediastino</th><td>{h.med}</td></tr>
        </tbody>
      </table>
      <div className="sl-int__caso">
        <p>
          <b>¿Cuál es?</b> VV: {c.vv.toLowerCase()} · percusión: {c.perc.toLowerCase()} · {c.aus.toLowerCase()} · mediastino: {c.med.toLowerCase()}.
        </p>
        <div className="sl-int__chips">
          {Object.entries(SX)
            .filter(([k]) => k !== 'normal')
            .map(([k, v]) => (
              <button key={k} type="button" disabled={adivina !== null} className={adivina === null ? '' : k === caso ? 'is-ok' : k === adivina ? 'is-mal' : ''} onClick={() => setAdivina(k)}>
                {v.nombre}
              </button>
            ))}
        </div>
        {adivina && (
          <Veredicto ok={adivina === caso}>
            {adivina === caso ? '¡Bien!' : `Era ${c.nombre}.`}{' '}
            <button type="button" className="sl-int__link" onClick={otro}>Otro caso →</button>
          </Veredicto>
        )}
      </div>
    </Marco>
  );
}

/* ───────────── Criterios de Light ───────────── */
function Light() {
  const [pp, setPp] = useState(2.5);
  const [ps, setPs] = useState(7);
  const [lp, setLp] = useState(120);
  const [ls, setLs] = useState(200);
  const [lsn, setLsn] = useState(250);
  const c1 = pp / ps > 0.5;
  const c2 = lp / ls > 0.6;
  const c3 = lp > (2 / 3) * lsn;
  const ex = c1 || c2 || c3;
  return (
    <Marco titulo="criterios de Light">
      <div className="sl-int__grid">
        <Num label="Proteínas pleurales" v={pp} set={setPp} min={0.5} max={6} step={0.1} suf=" g/dL" />
        <Num label="Proteínas séricas" v={ps} set={setPs} min={4} max={9} step={0.1} suf=" g/dL" />
        <Num label="LDH pleural" v={lp} set={setLp} min={20} max={1500} step={10} suf=" UI" />
        <Num label="LDH sérica" v={ls} set={setLs} min={100} max={600} step={10} suf=" UI" />
        <Num label="Límite superior normal de LDH" v={lsn} set={setLsn} min={180} max={300} step={5} suf=" UI" />
      </div>
      <ul className="sl-int__lista">
        <li className={c1 ? 'is-si' : ''}>Proteínas P/S = {(pp / ps).toFixed(2)} {c1 ? '> 0,5 ✔' : '≤ 0,5'}</li>
        <li className={c2 ? 'is-si' : ''}>LDH P/S = {(lp / ls).toFixed(2)} {c2 ? '> 0,6 ✔' : '≤ 0,6'}</li>
        <li className={c3 ? 'is-si' : ''}>LDH pleural {lp} {c3 ? '>' : '≤'} 2/3 del límite ({Math.round((2 / 3) * lsn)}) {c3 ? '✔' : ''}</li>
      </ul>
      <Veredicto ok={ex}>
        {ex ? (
          <>
            <b>EXUDADO</b>: cumple al menos un criterio → pleura enferma (neumonía, TBC, cáncer, TEP…)
          </>
        ) : (
          <>
            <b>TRASUDADO</b>: ningún criterio → problema de presiones (IC, nefrótico, cirrosis)
          </>
        )}
      </Veredicto>
    </Marco>
  );
}

/* ───────────── CURB-65 ───────────── */
const CURB = [
  ['C', 'Confusión nueva'],
  ['U', 'Urea > 7 mmol/L (≈ 42 mg/dL)'],
  ['R', 'Frecuencia respiratoria ≥ 30'],
  ['B', 'TAS < 90 o TAD ≤ 60'],
  ['65', 'Edad ≥ 65 años'],
];
function Curb65() {
  const [on, setOn] = useState<boolean[]>([false, false, false, false, false]);
  const n = on.filter(Boolean).length;
  const donde = n <= 1 ? 'bajo riesgo → tratamiento ambulatorio' : n === 2 ? 'riesgo intermedio → internación en sala' : n === 3 ? 'alto riesgo → internación' : 'muy alto riesgo → internación, considerar UTI';
  return (
    <Marco titulo="CURB-65">
      <div className="sl-int__chips">
        {CURB.map(([l, d], i) => (
          <button key={l} type="button" className={on[i] ? 'is-on' : ''} onClick={() => setOn(on.map((x, j) => (j === i ? !x : x)))}>
            <b>{l}</b> · {d}
          </button>
        ))}
      </div>
      <Veredicto ok={n >= 2}>
        Puntaje <b>{n}</b>: {donde}
      </Veredicto>
    </Marco>
  );
}

/* ───────────── Gravedad del asma crónica (Argente cuadro 36-1-2) ───────────── */
const NIVELES = ['Intermitente', 'Persistente leve', 'Persistente moderada', 'Persistente grave'];
function GravedadAsma() {
  const [dia, setDia] = useState(0);
  const [noche, setNoche] = useState(0);
  const [vef, setVef] = useState(85);
  const [vari, setVari] = useState(15);
  const nV = vef >= 80 ? 0 : vef > 60 ? 2 : 3;
  const nVar = vari < 20 ? 0 : vari <= 30 ? 1 : 2;
  const nivel = Math.max(dia, noche, nV, nVar);
  const opDia = ['< 1 vez/semana', '> 1/semana, no diarios', 'Diarios, β2 diario', 'Continuos'];
  const opNoche = ['≤ 2 veces/mes', '> 2 veces/mes', '> 1 vez/semana', 'Frecuentes'];
  return (
    <Marco titulo="¿qué gravedad tiene este asma?">
      <div className="sl-int__fila">
        <span>Síntomas diurnos</span>
        <div className="sl-int__chips">
          {opDia.map((o, i) => (
            <button key={o} type="button" className={dia === i ? 'is-on' : ''} onClick={() => setDia(i)}>{o}</button>
          ))}
        </div>
      </div>
      <div className="sl-int__fila">
        <span>Síntomas nocturnos</span>
        <div className="sl-int__chips">
          {opNoche.map((o, i) => (
            <button key={o} type="button" className={noche === i ? 'is-on' : ''} onClick={() => setNoche(i)}>{o}</button>
          ))}
        </div>
      </div>
      <div className="sl-int__grid">
        <Num label="VEF1 o PEF (% del teórico)" v={vef} set={setVef} min={30} max={110} suf=" %" />
        <Num label="Variabilidad del PEF" v={vari} set={setVari} min={0} max={50} suf=" %" />
      </div>
      <Veredicto ok={nivel >= 2}>
        <b>{NIVELES[nivel]}</b> — se clasifica por la característica <b>más grave</b> (alcanza una sola).
      </Veredicto>
    </Marco>
  );
}

/* ───────────── Mecanismos de hipoxemia ───────────── */
const MEC: { k: string; co2: string; grad: string; o2: string; ej: string }[] = [
  { k: '↓ PO2 inspirada', co2: '↓', grad: 'Normal', o2: 'Mejora', ej: 'Altura, minas' },
  { k: 'Hipoventilación', co2: '↑', grad: 'Normal', o2: 'Mejora', ej: 'Sedantes, miastenia, cifoescoliosis' },
  { k: 'Difusión', co2: '↓', grad: '↑', o2: 'Mejora', ej: 'Fibrosis (en ejercicio)' },
  { k: 'Shunt', co2: '↓ o normal', grad: '↑', o2: 'NO mejora', ej: 'Neumonía, edema, atelectasia' },
  { k: 'Alteración V/Q', co2: '↓ o normal', grad: '↑', o2: 'Mejora', ej: 'EPOC, asma, TEP' },
];
function Hipoxemia() {
  const [i, setI] = useState(3);
  const m = MEC[i];
  return (
    <Marco titulo="los 5 mecanismos de hipoxemia">
      <div className="sl-int__chips">
        {MEC.map((x, j) => (
          <button key={x.k} type="button" className={j === i ? 'is-on' : ''} onClick={() => setI(j)}>{x.k}</button>
        ))}
      </div>
      <table className="sl-cuadro is-compacto">
        <tbody>
          <tr><th>PaCO2</th><td>{m.co2}</td></tr>
          <tr><th>Gradiente A-a</th><td>{m.grad}</td></tr>
          <tr><th>Respuesta al O2</th><td><Txt text={m.o2 === 'NO mejora' ? '**NO mejora**: la sangre no pasa por alvéolos ventilados' : m.o2} /></td></tr>
          <tr><th>Ejemplos</th><td>{m.ej}</td></tr>
        </tbody>
      </table>
    </Marco>
  );
}

/* ───────────── Patrones respiratorios (trazado de la amplitud en el tiempo) ───────────── */
type Patron = { k: string; d: string; causa: string; f: (t: number) => number };
const PATRONES: Patron[] = [
  { k: 'Normal', d: '16–24 rpm, regular; inspiración : espiración : pausa = 3 : 2 : 1', causa: 'Sano', f: (t) => 0.45 * Math.sin(t * 2.2) },
  {
    k: 'Cheyne-Stokes',
    d: 'Amplitud creciente → decreciente → apnea de 10–30 s (transición gradual)',
    causa: 'Insuficiencia cardíaca grave, ACV, meningitis, encefalitis',
    f: (t) => {
      const c = t % 16;
      if (c > 11) return 0;
      return Math.sin((c / 11) * Math.PI) * 0.9 * Math.sin(t * 3.2);
    },
  },
  {
    k: 'Biot',
    d: 'Respiraciones de igual profundidad cortadas BRUSCAMENTE por apneas de duración variable',
    causa: 'Lesión bulbar: meningitis (característico), HTE',
    f: (t) => {
      const cortes = [0, 4.2, 7.1, 11.8, 14.6, 20];
      for (let i = 0; i < cortes.length - 1; i += 2) if (t % 20 >= cortes[i] && t % 20 < cortes[i + 1]) return 0.55 * Math.sin(t * 3.2);
      return 0;
    },
  },
  {
    k: 'Kussmaul',
    d: 'Inspiración amplia y profunda, pausa, espiración corta y quejumbrosa, pausa larga',
    causa: 'Acidosis metabólica: cetoacidosis diabética, uremia',
    f: (t) => {
      const c = t % 5;
      if (c < 1.6) return Math.sin((c / 1.6) * (Math.PI / 2)) * 0.95;
      if (c < 2.1) return 0.95;
      if (c < 2.7) return 0.95 * (1 - (c - 2.1) / 0.6);
      return 0;
    },
  },
];
function PatronesResp() {
  const [i, setI] = useState(1);
  const p = PATRONES[i];
  const W = 600;
  const H = 120;
  const pts: string[] = [];
  for (let x = 0; x <= W; x += 2) {
    const t = (x / W) * 40;
    pts.push(`${x},${(H / 2 - p.f(t) * (H / 2 - 8)).toFixed(1)}`);
  }
  return (
    <Marco titulo="patrones respiratorios">
      <div className="sl-int__chips">
        {PATRONES.map((x, j) => (
          <button key={x.k} type="button" className={j === i ? 'is-on' : ''} onClick={() => setI(j)}>
            {x.k}
          </button>
        ))}
      </div>
      <svg viewBox={`0 0 ${W} ${H}`} className="sl-int__traza" role="img" aria-label={`Trazado de ${p.k}`}>
        <line x1="0" x2={W} y1={H / 2} y2={H / 2} className="eje" />
        <polyline key={p.k} points={pts.join(' ')} className="onda" pathLength={1} />
      </svg>
      <Veredicto ok={null}>
        <b>{p.k}</b>: {p.d}. <br />
        <span>Pensar en: {p.causa}.</span>
      </Veredicto>
    </Marco>
  );
}

/* ───────────── HTA: una toma en las tres clasificaciones ───────────── */
function ClasifHta() {
  const [pas, setPas] = useState(146);
  const [pad, setPad] = useState(88);
  const jnc = pas >= 160 || pad >= 100 ? 'Estadio II' : pas >= 140 || pad >= 90 ? 'Estadio I' : pas >= 120 || pad >= 80 ? 'Prehipertensión' : 'Normal';
  const aha = pas >= 140 || pad >= 90 ? 'HTA estadio 2' : pas >= 130 || pad >= 80 ? 'HTA estadio 1' : pas >= 120 ? 'Elevada' : 'Normal';
  const sac =
    pas >= 140 && pad < 90
      ? pas >= 180 ? 'HTA sistólica aislada (nivel 3)' : pas >= 160 ? 'HTA sistólica aislada (nivel 2)' : 'HTA sistólica aislada (nivel 1)'
      : pas >= 180 || pad >= 110 ? 'HTA nivel 3' : pas >= 160 || pad >= 100 ? 'HTA nivel 2' : pas >= 140 || pad >= 90 ? 'HTA nivel 1' : pas >= 130 || pad >= 85 ? 'Limítrofe (normal alta)' : pas >= 120 || pad >= 80 ? 'Normal' : 'Óptima';
  const crisis = pas >= 180 || pad >= 120;
  return (
    <Marco titulo="la misma toma en las tres clasificaciones">
      <div className="sl-int__grid">
        <Num label="Sistólica" v={pas} set={setPas} min={90} max={230} suf=" mmHg" />
        <Num label="Diastólica" v={pad} set={setPad} min={50} max={140} suf=" mmHg" />
      </div>
      <table className="sl-cuadro is-compacto">
        <tbody>
          <tr><th>JNC 7 (Ortega)</th><td>{jnc}</td></tr>
          <tr><th>AHA / ACC 2017</th><td>{aha}</td></tr>
          <tr><th>SAC / ESC</th><td>{sac}</td></tr>
        </tbody>
      </table>
      {crisis && <Veredicto ok>Cifras de <b>crisis hipertensiva</b>: ¿hay daño agudo de órgano blanco? Sí → <b>emergencia</b> (descenso &lt; 1 h, IV) · No → <b>urgencia</b> (24–48 h, oral).</Veredicto>}
    </Marco>
  );
}

/* ───────────── Framingham ───────────── */
const FR_MAY = ['Disnea paroxística nocturna', 'Ingurgitación yugular', 'Estertores (crepitantes)', 'Cardiomegalia', 'Edema agudo de pulmón', 'Tercer ruido', 'Reflujo hepatoyugular'];
const FR_MEN = ['Edemas de miembros inferiores', 'Tos nocturna', 'Disnea de esfuerzo', 'Hepatomegalia', 'Taquicardia > 120', 'Derrame pleural'];
function Framingham() {
  const [may, setMay] = useState<boolean[]>(FR_MAY.map(() => false));
  const [men, setMen] = useState<boolean[]>(FR_MEN.map(() => false));
  const M = may.filter(Boolean).length;
  const m = men.filter(Boolean).length;
  const ic = M >= 2 || (M >= 1 && m >= 2) || m >= 3;
  const tog = (arr: boolean[], set: (a: boolean[]) => void, i: number) => set(arr.map((x, j) => (j === i ? !x : x)));
  return (
    <Marco titulo="criterios de Framingham">
      <div className="sl-int__fila">
        <span>Mayores ({M})</span>
        <div className="sl-int__chips">
          {FR_MAY.map((c, i) => (
            <button key={c} type="button" className={may[i] ? 'is-on' : ''} onClick={() => tog(may, setMay, i)}>{c}</button>
          ))}
        </div>
      </div>
      <div className="sl-int__fila">
        <span>Menores ({m})</span>
        <div className="sl-int__chips">
          {FR_MEN.map((c, i) => (
            <button key={c} type="button" className={men[i] ? 'is-on' : ''} onClick={() => tog(men, setMen, i)}>{c}</button>
          ))}
        </div>
      </div>
      <Veredicto ok={ic}>
        {ic ? (
          <><b>Cumple criterios de IC</b> ({M} mayores + {m} menores).</>
        ) : (
          <>Todavía <b>no</b> alcanza: hacen falta 2 mayores, 1 mayor + 2 menores, o 3 menores (Argente).</>
        )}
      </Veredicto>
    </Marco>
  );
}

/* ───────────── Forrester ───────────── */
const FORR = [
  { k: 'I · caliente y seco', d: 'Buena perfusión, sin congestión: compensado.' },
  { k: 'II · caliente y húmedo', d: 'Congestión con buena perfusión: disnea, ortopnea, crepitantes, edemas. **El más frecuente**. → diuréticos, vasodilatadores.' },
  { k: 'III · frío y seco', d: 'Hipoperfusión sin congestión: frialdad, fatiga, oliguria, hipotensión. → volumen con cuidado, inotrópicos.' },
  { k: 'IV · frío y húmedo', d: 'Congestión + bajo gasto: disnea intensa, EAP, extremidades frías, oliguria, confusión, hipotensión. **El más grave** (shock cardiogénico).' },
];
function Forrester() {
  const [frio, setFrio] = useState(false);
  const [humedo, setHumedo] = useState(true);
  const i = (frio ? 2 : 0) + (humedo ? 1 : 0);
  return (
    <Marco titulo="perfiles de Forrester (IC aguda)">
      <div className="sl-int__chips">
        <button type="button" className={!frio ? 'is-on' : ''} onClick={() => setFrio(false)}>Perfusión buena (caliente)</button>
        <button type="button" className={frio ? 'is-on' : ''} onClick={() => setFrio(true)}>Hipoperfusión (frío)</button>
      </div>
      <div className="sl-int__chips">
        <button type="button" className={!humedo ? 'is-on' : ''} onClick={() => setHumedo(false)}>Sin congestión (seco)</button>
        <button type="button" className={humedo ? 'is-on' : ''} onClick={() => setHumedo(true)}>Congestión (húmedo)</button>
      </div>
      <Veredicto ok={i === 3 ? true : null}>
        <b>{FORR[i].k}</b>: <Txt text={FORR[i].d} />
      </Veredicto>
    </Marco>
  );
}

/* ───────────── Soplos: momento × mecanismo ───────────── */
const SOPLOS = [
  { k: 'Estenosis aórtica', d: '**Sistólico eyectivo**, romboidal, rudo · foco **aórtico** (2.º EID) → **cuello** · R2 ↓, R4 · pulso **parvus et tardus** · frémito.' },
  { k: 'Insuficiencia mitral', d: '**Holosistólico** en meseta · **punta** → **axila** · R1 ↓, R3 · choque desplazado y amplio.' },
  { k: 'Estenosis mitral', d: '**Diastólico**: **rolido** grave · **punta**, sin irradiación · **campana** en **Pachón** · R1 intenso, **chasquido de apertura**, refuerzo presistólico (no en FA).' },
  { k: 'Insuficiencia aórtica', d: '**Diastólico aspirativo**, decreciente · **3.º–4.º EII (Erb)** · **sentado, inclinado, en espiración** · pulso saltón, presión diferencial amplia.' },
];
function Soplos() {
  const [diast, setDiast] = useState(false);
  const [vuelve, setVuelve] = useState(false);
  // sístole: estrecha = EAo, vuelve = IM · diástole: estrecha = EM, vuelve = IAo
  const so = SOPLOS[(diast ? 2 : 0) + (vuelve ? 1 : 0)];
  return (
    <Marco titulo="¿qué válvula falla?">
      <div className="sl-int__chips">
        <button type="button" className={!diast ? 'is-on' : ''} onClick={() => setDiast(false)}>En sístole (entre R1 y R2)</button>
        <button type="button" className={diast ? 'is-on' : ''} onClick={() => setDiast(true)}>En diástole (después de R2)</button>
      </div>
      <div className="sl-int__chips">
        <button type="button" className={!vuelve ? 'is-on' : ''} onClick={() => setVuelve(false)}>Pasa por una válvula estrecha</button>
        <button type="button" className={vuelve ? 'is-on' : ''} onClick={() => setVuelve(true)}>Vuelve por una válvula que no cierra</button>
      </div>
      <Veredicto ok={diast ? true : null}>
        <b>{so.k}</b>: <Txt text={so.d} />
        {diast && <> · <b>Todo soplo diastólico es patológico.</b></>}
      </Veredicto>
    </Marco>
  );
}
