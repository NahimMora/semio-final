// Piezas interactivas dentro de las diapositivas (solo web): simuladores y calculadoras para entender
// lo que explican los profesores. Cada una se usa con { t: 'interactivo', id } en un mazo.
import { useState, type ReactNode } from 'react';
import { Txt } from './Diapositiva';

export type InteractivoId = 'prueba-bd' | 'sindromes-tx' | 'light' | 'curb65' | 'gravedad-asma' | 'hipoxemia' | 'patrones-resp' | 'clasif-hta' | 'framingham' | 'forrester' | 'soplos'
  | 'ictericia'
  | 'child-pugh'
  | 'gasa'
  | 'hemorragia'
  | 'lcr'
  | 'cilindros'
  | 'nefro'
  | 'activa-pasiva'
  | 'facial'
  | 'weber-rinne'
  | 'romberg'
  | 'motores'
  | 'dolor-abd'
  | 'constipacion'
  | 'ruidos';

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
    case 'ictericia':
      return <Ictericia />;
    case 'child-pugh':
      return <ChildPugh />;
    case 'gasa':
      return <Gasa />;
    case 'hemorragia':
      return <Hemorragia />;
    case 'lcr':
      return <Lcr />;
    case 'cilindros':
      return <Cilindros />;
    case 'nefro':
      return <Nefro />;
    case 'activa-pasiva':
      return <ActivaPasiva />;
    case 'facial':
      return <Facial />;
    case 'weber-rinne':
      return <WeberRinne />;
    case 'romberg':
      return <Romberg />;
    case 'motores':
      return <Motores />;
    case 'dolor-abd':
      return <DolorAbd />;
    case 'constipacion':
      return <Constipacion />;
    case 'ruidos':
      return <Ruidos />;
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

/* ═════════════ ERA 2 ═════════════ */

/** Fila de opciones excluyentes. */
function Elegir<T extends string | number>({ label, ops, v, set }: { label: string; ops: [T, string][]; v: T; set: (x: T) => void }) {
  return (
    <div className="sl-int__fila">
      <span>{label}</span>
      <div className="sl-int__chips">
        {ops.map(([k, t]) => (
          <button key={String(k)} type="button" className={v === k ? 'is-on' : ''} onClick={() => set(k)}>
            {t}
          </button>
        ))}
      </div>
    </div>
  );
}

/** Chips que se prenden y apagan. */
function useChips(n: number) {
  const [on, setOn] = useState<boolean[]>(Array(n).fill(false));
  return [on, (i: number) => setOn(on.map((x, j) => (j === i ? !x : x)))] as const;
}

/* ───────────── Ictericia: orina y heces (apunte de Ortega, Argente) ───────────── */
function Ictericia() {
  const [orina, setOrina] = useState<'normal' | 'coluria'>('coluria');
  const [heces, setHeces] = useState<'hiper' | 'normo' | 'acolia'>('acolia');
  let k: string, d: string, ok: boolean | null;
  if (orina === 'normal' && heces === 'hiper') {
    k = 'Prehepática (hemólisis)';
    d = 'Sobra bilirrubina **indirecta**, que viaja unida a la albúmina y **no se filtra**: **sin coluria**. Llega mucha bilis al intestino: heces **hipercólicas**. Buscar **anemia** y **esplenomegalia**.';
    ok = null;
  } else if (orina === 'coluria' && heces === 'normo') {
    k = 'Hepática (hepatocelular)';
    d = 'Falla el hepatocito: sube también la **directa**, que es hidrosoluble y pasa a la orina (**coluria**). Hepatitis, cirrosis, fármacos, alcohol.';
    ok = null;
  } else if (orina === 'coluria' && heces === 'acolia') {
    k = 'Poshepática (obstructiva)';
    d = 'La bilis no llega al intestino: **acolia** (heces color masilla) y **coluria**, con **prurito**. Coledocolitiasis o **cáncer de cabeza de páncreas**; si la vesícula se palpa indolora, Courvoisier-Terrier.';
    ok = true;
  } else {
    k = 'No encaja';
    d = orina === 'normal' ? 'Sin coluria no hay aumento de la **directa**: no puede haber acolia por obstrucción. Revisá: sin coluria pensá en la prehepática (heces hipercólicas).' : 'La coluria indica bilirrubina **directa** alta; las heces hipercólicas son de la hemólisis, que no da coluria.';
    ok = false;
  }
  return (
    <Marco titulo="¿qué ictericia es?">
      <Elegir label="Orina" v={orina} set={setOrina} ops={[['normal', 'Normal'], ['coluria', 'Coluria']]} />
      <Elegir label="Heces" v={heces} set={setHeces} ops={[['hiper', 'Hipercólicas'], ['normo', 'Normocólicas'], ['acolia', 'Acólicas']]} />
      <Veredicto ok={ok}>
        <b>{k}</b>: <Txt text={d} />
      </Veredicto>
    </Marco>
  );
}

/* ───────────── Child-Pugh (apunte de Ortega) ───────────── */
const CHILD: [string, string[]][] = [
  ['Bilirrubina', ['< 2 mg/dl', '2–3', '> 3']],
  ['Albúmina', ['> 3,5 g/dl', '2,8–3,5', '< 2,8']],
  ['Tiempo de Quick', ['> 70 %', '40–70 %', '< 40 %']],
  ['Encefalopatía', ['Ausente', 'I–II', 'III–IV']],
  ['Ascitis', ['Ausente', 'Leve', 'Moderada']],
];
function ChildPugh() {
  const [p, setP] = useState<number[]>([1, 1, 1, 1, 1]);
  const t = p.reduce((a, b) => a + b, 0);
  const clase = t <= 6 ? 'A: compensada' : t <= 9 ? 'B: descompensada reversible' : 'C: indicación de trasplante';
  return (
    <Marco titulo="Child-Pugh (BATEA)">
      {CHILD.map(([n, ops], i) => (
        <Elegir key={n} label={n} v={p[i]} set={(x) => setP(p.map((y, j) => (j === i ? x : y)))} ops={ops.map((o, j) => [j + 1, `${o} · ${j + 1}`] as [number, string])} />
      ))}
      <Veredicto ok={t >= 10 ? true : t >= 7 ? false : null}>
        <b>{t} puntos</b> → Child <b>{clase}</b> (A ≤ 6 · B 7–9 · C 10–15)
      </Veredicto>
    </Marco>
  );
}

/* ───────────── GASA (apunte de Ortega pp. 399–400, Argente) ───────────── */
function Gasa() {
  const [as, setAs] = useState(3.2);
  const [al, setAl] = useState(1.0);
  const [pmn, setPmn] = useState(100);
  const g = Math.round((as - al) * 10) / 10;
  const alto = g >= 1.1;
  return (
    <Marco titulo="GASA y PBE">
      <div className="sl-int__grid">
        <Num label="Albúmina sérica" v={as} set={setAs} min={1.5} max={5} step={0.1} suf=" g/dl" />
        <Num label="Albúmina del líquido" v={al} set={setAl} min={0.1} max={4} step={0.1} suf=" g/dl" />
        <Num label="PMN en el líquido" v={pmn} set={setPmn} min={0} max={1000} step={10} suf=" /mm³" />
      </div>
      <Veredicto ok={alto ? null : true}>
        GASA = {as.toFixed(1).replace(".", ",")} − {al.toFixed(1).replace(".", ",")} = <b>{g.toFixed(1).replace('.', ',')}</b>:{' '}
        {alto ? <>≥ 1,1 → <b>hipertensión portal</b> (certeza cercana al 97 %)</> : <>&lt; 1,1 → peritoneo <b>inflamado o tumoral</b> (carcinomatosis, tuberculosis)</>}
        {pmn >= 250 && <> · <b>PMN ≥ 250/mm³: peritonitis bacteriana espontánea</b></>}
      </Veredicto>
    </Marco>
  );
}

/* ───────────── Hemorragia digestiva: gravedad (Argente cuadro 42-9-1) ───────────── */
const HD = [
  { k: 'Parámetros normales', p: '0–15 %', v: 'hasta ~700 mL' },
  { k: 'Ortostatismo positivo (TAS ↓ > 20 o TAD ↓ > 10)', p: '15–20 %', v: '700–1000 mL' },
  { k: 'Taquicardia en reposo', p: '20–25 %', v: '1000–1250 mL' },
  { k: 'TAS < 100 mmHg', p: '> 30 %', v: '~1500 mL (grave)' },
  { k: 'Signos de shock (hipotensión, FC > 120, oliguria, deterioro del sensorio)', p: '> 40 % (masiva)', v: '~2000 mL o más' },
];
function Hemorragia() {
  const [i, setI] = useState(0);
  const [sitio, setSitio] = useState<'hematemesis' | 'melena' | 'hematoquecia'>('melena');
  const S = {
    hematemesis: 'Siempre **alta** (por encima del ángulo de Treitz): roja si es inmediata, en **borra de café** si estuvo en contacto con el ácido.',
    melena: 'En general **alta**: heces negras y fétidas por degradación bacteriana de la hemoglobina (**≥ 50 mL** según Argente). El **ciego** también puede darla.',
    hematoquecia: 'En general **baja**: colon izquierdo **rojo rutilante**, derecho **rojo oscuro**. En el **10–15 %** es alta, con pérdida **≥ 1000 mL** o tránsito acelerado (gravísimo).',
  } as const;
  return (
    <Marco titulo="hemorragia digestiva: cuánto y dónde">
      <div className="sl-int__chips">
        {HD.map((h, j) => (
          <button key={h.k} type="button" className={i === j ? 'is-on' : ''} onClick={() => setI(j)}>
            {h.k}
          </button>
        ))}
      </div>
      <Veredicto ok={i >= 3 ? true : i >= 1 ? false : null}>
        Pérdida estimada: <b>{HD[i].p}</b> de la volemia ({HD[i].v}). El hematocrito inicial <b>no</b> lo refleja.
      </Veredicto>
      <Elegir label="Cómo se ve" v={sitio} set={setSitio} ops={[['hematemesis', 'Hematemesis'], ['melena', 'Melena'], ['hematoquecia', 'Hematoquecia']]} />
      <Veredicto ok={null}>
        <Txt text={S[sitio]} />
      </Veredicto>
    </Marco>
  );
}

/* ───────────── LCR (Argente cuadro 66-2-1) ───────────── */
function Lcr() {
  const [asp, setAsp] = useState<'claro' | 'turbio'>('turbio');
  const [cel, setCel] = useState<'pocas' | 'linfo' | 'pmn'>('pmn');
  const [glu, setGlu] = useState<'normal' | 'baja'>('baja');
  const [clo, setClo] = useState<'normal' | 'bajos'>('normal');
  let k: string, d: string, ok: boolean | null;
  if (asp === 'claro' && cel === 'pocas' && glu === 'normal' && clo === 'normal') {
    k = 'Normal'; d = 'Cristal de roca, < 5 linfocitos/mm³, proteínas 10–45 mg/dL, glucosa ~50 % de la glucemia.'; ok = null;
  } else if (asp === 'turbio' && cel === 'pmn' && glu === 'baja') {
    k = 'Bacteriana (supurada)'; d = 'Turbio, **polimorfonucleares** (50 a > 100 000), proteínas **100–10 000**, glucosa **< 50** (hasta 0). Urgencia: tratamiento empírico ya.'; ok = true;
  } else if (asp === 'claro' && cel === 'linfo' && glu === 'baja' && clo === 'bajos') {
    k = 'Tuberculosa'; d = 'Claro, a veces con **«velo de novia»**; **linfocitos**, glucosa **< 50** y **cloruros bajos**.'; ok = false;
  } else if (asp === 'claro' && cel === 'linfo' && glu === 'normal') {
    k = 'Viral'; d = 'Claro, **linfocitos** (hasta 1500), proteínas 50–200, **glucosa normal**.'; ok = false;
  } else {
    k = 'Combinación atípica'; d = 'No coincide con un patrón del cuadro 66-2-1. Pistas: la **glucosa baja** separa bacteriana y TBC de la viral; los **cloruros bajos** y el velo de novia, a la TBC.'; ok = null;
  }
  return (
    <Marco titulo="¿qué LCR es?">
      <Elegir label="Aspecto" v={asp} set={setAsp} ops={[['claro', 'Claro'], ['turbio', 'Turbio']]} />
      <Elegir label="Células" v={cel} set={setCel} ops={[['pocas', '< 5'], ['linfo', 'Linfocitos'], ['pmn', 'Polimorfonucleares']]} />
      <Elegir label="Glucosa" v={glu} set={setGlu} ops={[['normal', 'Normal'], ['baja', 'Baja (< 50)']]} />
      <Elegir label="Cloruros" v={clo} set={setClo} ops={[['normal', 'Normales'], ['bajos', 'Bajos']]} />
      <Veredicto ok={ok}>
        <b>{k}</b>: <Txt text={d} />
      </Veredicto>
    </Marco>
  );
}

/* ───────────── Cilindros (apunte de examen renal) ───────────── */
const CIL = [
  { k: 'Hialinos', d: 'Escasos pueden ser **normales**: ejercicio, fiebre.' },
  { k: 'Hemáticos', d: '**Glomerulonefritis** (síndrome nefrítico): patognomónicos de hematuria glomerular.' },
  { k: 'Leucocitarios', d: '**Pielonefritis** o nefritis intersticial: la infección está en el **riñón**, no en la vejiga.' },
  { k: 'Granulosos y epiteliales', d: '**Necrosis tubular aguda**.' },
  { k: 'Anchos y céreos', d: '**Insuficiencia renal crónica** (túbulos dilatados, flujo lento).' },
  { k: 'Grasos (cuerpos ovales grasos)', d: 'Sedimento **nefrótico** («cruz de Malta» con luz polarizada).' },
];
function Cilindros() {
  const [i, setI] = useState(1);
  return (
    <Marco titulo="¿qué cuenta el cilindro?">
      <div className="sl-int__chips">
        {CIL.map((c, j) => (
          <button key={c.k} type="button" className={i === j ? 'is-on' : ''} onClick={() => setI(j)}>
            {c.k}
          </button>
        ))}
      </div>
      <Veredicto ok={i === 0 ? null : true}>
        <b>{CIL[i].k}</b>: <Txt text={CIL[i].d} />
      </Veredicto>
    </Marco>
  );
}

/* ───────────── Nefrótico vs nefrítico (Ortega pp. 440–444) ───────────── */
const NEF: [string, 'o' | 'i'][] = [
  ['Proteinuria > 3,5 g/24 h', 'o'],
  ['Albúmina < 3 g/dl', 'o'],
  ['Edema intenso, anasarca', 'o'],
  ['Hiperlipidemia', 'o'],
  ['Orina espumosa', 'o'],
  ['Cuerpos ovales grasos', 'o'],
  ['Hematuria dismórfica', 'i'],
  ['Cilindros hemáticos', 'i'],
  ['HTA', 'i'],
  ['Oliguria, orina oscura', 'i'],
  ['Edema de párpados leve', 'i'],
  ['Faringitis o impétigo previos', 'i'],
];
function Nefro() {
  const [on, tog] = useChips(NEF.length);
  const o = NEF.filter((x, i) => on[i] && x[1] === 'o').length;
  const n = NEF.filter((x, i) => on[i] && x[1] === 'i').length;
  return (
    <Marco titulo="¿nefrótico o nefrítico?">
      <div className="sl-int__chips">
        {NEF.map(([t], i) => (
          <button key={t} type="button" className={on[i] ? 'is-on' : ''} onClick={() => tog(i)}>
            {t}
          </button>
        ))}
      </div>
      <Veredicto ok={o + n === 0 ? null : n > o}>
        {o + n === 0 ? (
          'Marcá los hallazgos del paciente.'
        ) : o === n ? (
          <>Hay rasgos de los dos en igual número: definí con la <b>proteinuria</b> (&gt; 3,5 g = nefrótico) y el <b>sedimento</b> (cilindros hemáticos = nefrítico).</>
        ) : o > n ? (
          <><b>Síndrome nefrótico</b>: el filtro deja pasar proteínas. Adulto: <b>membranosa</b>; niño: <b>cambios mínimos</b>; secundaria más común: <b>diabetes</b>.</>
        ) : (
          <><b>Síndrome nefrítico</b>: el capilar se inflama y filtra menos. Causa típica: <b>glomerulonefritis postestreptocócica</b> (C3 ↓, ASTO ↑).</>
        )}
      </Veredicto>
    </Marco>
  );
}

/* ───────────── Activa vs pasiva (apunte de SOMA) ───────────── */
function ActivaPasiva() {
  const [a, setA] = useState(false);
  const [p, setP] = useState(true);
  const r = a && p ? ['Normal', 'Movilidad activa y pasiva completas.', null] : !a && !p ? ['Causa articular', 'Si la articulación está trabada, **ni el paciente ni el médico** la mueven: artritis, artrosis, anquilosis, derrame.', true] : !a && p ? ['Causa neurológica o tendinosa', 'La articulación está bien (el médico la mueve), pero el paciente no: **paresia** o **rotura tendinosa** (manguito rotador).', false] : ['No encaja', 'Si el paciente la mueve solo, el médico también debería poder: revisá si hay dolor o defensa voluntaria.', null];
  return (
    <Marco titulo="activa contra pasiva">
      <Elegir label="Activa (paciente)" v={a ? 1 : 0} set={(x) => setA(x === 1)} ops={[[1, 'Completa'], [0, 'Limitada']]} />
      <Elegir label="Pasiva (médico)" v={p ? 1 : 0} set={(x) => setP(x === 1)} ops={[[1, 'Completa'], [0, 'Limitada']]} />
      <Veredicto ok={r[2] as boolean | null}>
        <b>{r[0] as string}</b>: <Txt text={r[1] as string} />
      </Veredicto>
    </Marco>
  );
}

/* ───────────── Facial central vs periférica (Ortega, Argente) ───────────── */
function Facial() {
  const [frente, setFrente] = useState(true);
  const [ojo, setOjo] = useState(true);
  const periferica = !frente;
  return (
    <Marco titulo="parálisis facial: ¿central o periférica?">
      <Elegir label="¿Arruga la frente?" v={frente ? 1 : 0} set={(x) => setFrente(x === 1)} ops={[[1, 'Sí, se salva'], [0, 'No']]} />
      <Elegir label="¿Cierra el ojo?" v={ojo ? 1 : 0} set={(x) => setOjo(x === 1)} ops={[[1, 'Sí'], [0, 'No (se ve la esclerótica)']]} />
      <Veredicto ok={periferica}>
        {periferica ? (
          <><b>Periférica</b> (Bell): se cortó el nervio → <b>toda la hemicara homolateral</b>{!ojo && <>; no puede cerrar el ojo y queda a la vista la esclerótica: <b>signo de Bell</b></>}.</>
        ) : (
          <><b>Central</b> (ACV): solo la <b>mitad inferior contralateral</b>; la frente se salva porque su núcleo recibe <b>los dos hemisferios</b>.{!ojo && <> (Si no cierra el ojo, revisá: eso es periférico.)</>}</>
        )}
      </Veredicto>
    </Marco>
  );
}

/* ───────────── Weber y Rinne (apunte de pares, Argente) ───────────── */
function WeberRinne() {
  const [w, setW] = useState<'centro' | 'izq' | 'der'>('der');
  const [r, setR] = useState<'pos' | 'neg'>('neg');
  let k: string, d: string, ok: boolean | null;
  if (w === 'centro' && r === 'pos') { k = 'Audición normal'; d = 'Weber no lateraliza y Rinne positivo (la vía aérea dura más que la ósea).'; ok = null; }
  else if (w === 'der' && r === 'neg') { k = 'Hipoacusia de conducción derecha'; d = 'El Weber **lateraliza al oído enfermo** y la vía ósea supera a la aérea: **Rinne negativo**.'; ok = true; }
  else if (w === 'izq' && r === 'pos') { k = 'Hipoacusia de percepción derecha'; d = 'El Weber **lateraliza al oído sano** y el Rinne sigue **positivo** (aérea > ósea).'; ok = false; }
  else { k = 'No encaja'; d = 'Con el oído derecho como el enfermo: conducción = Weber a la **derecha** + Rinne **negativo**; percepción = Weber a la **izquierda** (sano) + Rinne **positivo**.'; ok = null; }
  return (
    <Marco titulo="Weber y Rinne (el paciente oye menos con el oído derecho)">
      <Elegir label="Weber (vértex)" v={w} set={setW} ops={[['izq', '← Izquierdo'], ['centro', 'No lateraliza'], ['der', 'Derecho →']]} />
      <Elegir label="Rinne derecho" v={r} set={setR} ops={[['pos', 'Positivo (aérea > ósea)'], ['neg', 'Negativo (ósea > aérea)']]} />
      <Veredicto ok={ok}>
        <b>{k}</b>: <Txt text={d} />
      </Veredicto>
    </Marco>
  );
}

/* ───────────── Romberg (Argente, apunte de examen neurológico) ───────────── */
function Romberg() {
  const [ab, setAb] = useState(true);
  const [ce, setCe] = useState<'firme' | 'cae' | 'lado'>('cae');
  let k: string, d: string, ok: boolean | null;
  if (!ab) { k = 'Romberg negativo · ataxia cerebelosa'; d = 'Ya es **inestable con los ojos abiertos**: la vista no compensa al cerebelo, y al cerrarlos no empeora. Base amplia, marcha ebria, dismetría.'; ok = false; }
  else if (ce === 'firme') { k = 'Normal'; d = 'Estable con los ojos abiertos y cerrados.'; ok = null; }
  else if (ce === 'cae') { k = 'Romberg positivo · ataxia cordonal posterior'; d = 'La vista compensaba la falta de **sensibilidad profunda** (Goll y Burdach): al sacarla, cae. Marcha taloneante mirando el piso, **sin vértigo**.'; ok = true; }
  else { k = 'Romberg positivo · ataxia vestibular'; d = 'Cae **hacia el lado del laberinto enfermo**; al interrogatorio, **vértigo**.'; ok = true; }
  return (
    <Marco titulo="Romberg">
      <Elegir label="Ojos abiertos" v={ab ? 1 : 0} set={(x) => setAb(x === 1)} ops={[[1, 'Estable'], [0, 'Ya inestable']]} />
      {ab && <Elegir label="Ojos cerrados" v={ce} set={setCe} ops={[['firme', 'Sigue firme'], ['cae', 'Oscila y cae'], ['lado', 'Cae hacia un lado']]} />}
      <Veredicto ok={ok}>
        <b>{k}</b>: <Txt text={d} />
      </Veredicto>
    </Marco>
  );
}

/* ───────────── Síndromes motores (apunte de síndromes neurológicos) ───────────── */
const MOT: [string, ('pir' | 'seg' | 'ext' | 'cer')[]][] = [
  ['Espasticidad (navaja)', ['pir']],
  ['Hiperreflexia, clonus', ['pir']],
  ['Babinski', ['pir']],
  ['Atrofia', ['seg']],
  ['Fasciculaciones', ['seg']],
  ['Arreflexia', ['seg']],
  ['Hipotonía', ['seg', 'cer']],
  ['Rigidez en rueda dentada', ['ext']],
  ['Temblor de reposo', ['ext']],
  ['Bradicinesia', ['ext']],
  ['Dismetría', ['cer']],
  ['Temblor intencional', ['cer']],
  ['Adiadococinesia', ['cer']],
];
const MOT_N = { pir: 'Piramidal (1.ª motoneurona)', seg: '2.ª motoneurona', ext: 'Extrapiramidal (Parkinson)', cer: 'Cerebeloso' } as const;
function Motores() {
  const [on, tog] = useChips(MOT.length);
  const c = { pir: 0, seg: 0, ext: 0, cer: 0 };
  MOT.forEach(([, s], i) => on[i] && s.forEach((x) => c[x]++));
  const orden = (Object.keys(c) as (keyof typeof c)[]).sort((a, b) => c[b] - c[a]);
  const top = orden[0];
  const empate = c[orden[1]] === c[top];
  return (
    <Marco titulo="¿qué síndrome motor es?">
      <div className="sl-int__chips">
        {MOT.map(([t], i) => (
          <button key={t} type="button" className={on[i] ? 'is-on' : ''} onClick={() => tog(i)}>
            {t}
          </button>
        ))}
      </div>
      <Veredicto ok={c[top] === 0 || empate ? null : top === 'pir' || top === 'ext'}>
        {c[top] === 0 ? 'Marcá los hallazgos del examen.' : empate ? <>Todavía no alcanza: la <b>hipotonía</b> es de la 2.ª motoneurona y del cerebelo. Sumá reflejos, trofismo o pruebas de coordinación.</> : <><b>{MOT_N[top]}</b></>}
      </Veredicto>
    </Marco>
  );
}

/* ───────────── Dolor abdominal visceral o somático (Merlín, Argente) ───────────── */
function DolorAbd() {
  const [loc, setLoc] = useState<'difuso' | 'preciso'>('difuso');
  const [mov, setMov] = useState<'inquieto' | 'quieto'>('inquieto');
  const vis = loc === 'difuso' && mov === 'inquieto';
  const som = loc === 'preciso' && mov === 'quieto';
  return (
    <Marco titulo="¿visceral o somático?">
      <Elegir label="Localización" v={loc} set={setLoc} ops={[['difuso', 'Difuso, en la línea media'], ['preciso', 'Localizado, preciso']]} />
      <Elegir label="El paciente" v={mov} set={setMov} ops={[['inquieto', 'Inquieto, con náuseas y sudor'], ['quieto', 'Quieto: le duele moverse']]} />
      <Veredicto ok={som ? true : vis ? false : null}>
        {vis ? <><b>Visceral</b>: nace en el órgano (distensión, isquemia, inflamación). En la apendicitis es el comienzo, <b>periumbilical</b>.</> : som ? <><b>Somático</b>: el peritoneo parietal está irritado. En la apendicitis, cuando el dolor <b>migra a la FID</b>: pensar en peritonitis.</> : <>Rasgos mezclados: puede ser la <b>transición</b> de visceral a somático (como en la apendicitis).</>}
      </Veredicto>
    </Marco>
  );
}

/* ───────────── Constipación: signos de alarma (Argente, Ortega) ───────────── */
const ALARMA = ['Mayor de 50 años', 'Pérdida de peso', 'Anemia', 'Sangre en la materia fecal', 'Comienzo reciente, agudo y persistente', 'Antecedente familiar de cáncer de colon', 'Síntomas neurológicos'];
function Constipacion() {
  const [on, tog] = useChips(ALARMA.length);
  const n = on.filter(Boolean).length;
  return (
    <Marco titulo="constipación: ¿hay alarma?">
      <div className="sl-int__chips">
        {ALARMA.map((t, i) => (
          <button key={t} type="button" className={on[i] ? 'is-on' : ''} onClick={() => tog(i)}>
            {t}
          </button>
        ))}
      </div>
      <Veredicto ok={n > 0}>
        {n > 0 ? <><b>{n} signo{n > 1 ? 's' : ''} de alarma</b> → descartar causa orgánica: <b>colonoscopia</b> (cáncer de colon).</> : <>Sin signos de alarma: lo más probable es dieta pobre en fibra, fármacos (opioides, hierro, calcio), hipotiroidismo o funcional. Más de <b>2 años</b> de evolución da seguridad.</>}
      </Veredicto>
    </Marco>
  );
}

/* ───────────── Ruidos hidroaéreos (Ortega p. 358, Argente) ───────────── */
function Ruidos() {
  const [n, setN] = useState(12);
  const r = n === 0 ? ['Silencio abdominal', 'El intestino se paralizó: **íleo paralítico**. Señal de alarma de **peritonitis**.', true] : n > 30 ? ['Aumentados («de lucha»)', 'El intestino empuja contra un **obstáculo**: intensos, metálicos, con cólico. **Íleo mecánico** (obstrucción).', false] : n < 5 ? ['Disminuidos', 'Por debajo de lo normal (5–30 por minuto): seguir auscultando y buscar signos peritoneales.', null] : ['Normales', '**5 a 30 por minuto**, suaves, sin dolor.', null];
  return (
    <Marco titulo="ruidos hidroaéreos">
      <Num label="Ruidos por minuto" v={n} set={setN} min={0} max={45} />
      <Veredicto ok={r[2] as boolean | null}>
        <b>{r[0] as string}</b>: <Txt text={r[1] as string} />
      </Veredicto>
    </Marco>
  );
}
