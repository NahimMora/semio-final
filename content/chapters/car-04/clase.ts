import type { SourceRef } from '@/types';
import type { Diapositiva, Mazo, PlanClase } from '@/clase/tipos';

/*
 * car-04 · Diapositivas interactivas: hipertensión arterial e insuficiencia cardíaca (reemplazan al video, 02/12/2026).
 * Fuentes: apunte de Ortega pp. 169–170 y 176–195, Argente cap. 30-2 (cuadro 30-2-7), Merlín PDF 4 (IC) y 5 (HTA),
 * apunte de Marcelo (HTA, IC), preguntas reales de finales (Rocha, De la Vega).
 */
const L = (p: string): SourceRef => ({ src: 'libro', p });
const ARG = (p: string): SourceRef => ({ src: 'argente-libro', p });
const MER = (note: string): SourceRef => ({ src: 'merlin', note });
const MAR = (note: string): SourceRef => ({ src: 'marcelo', note });

const diapos: Diapositiva[] = [
  // ─────────────── HTA ───────────────
  {
    id: 'c4-hta',
    sec: 'hta',
    titulo: 'HTA: la asesina silenciosa',
    etapas: ['alteracion', 'mecanismo', 'signo'],
    bloques: [
      { t: 'def', term: 'HTA', text: 'Aumento **sostenido** de la PA **≥ 140 / ≥ 90 mmHg**, confirmado en tomas repetidas. **95 % primaria**, 5 % secundaria.', tono: 'rose' },
      {
        t: 'cadena',
        en: 1,
        pasos: [
          { k: 'alteracion', text: 'PA = **gasto × resistencia**: sal, obesidad, **SRAA**, simpático, endotelio (endotelina ↑, NO ↓).' },
          { k: 'mecanismo', text: 'Años de presión alta: la arteria se engrosa y el **VI se hipertrofia** para vencer la poscarga.' },
          { k: 'signo', text: 'Sin síntomas… hasta el **daño de órgano blanco**: corazón, cerebro, riñón, retina, arterias.' },
        ],
      },
    ],
    voz: [
      'La hipertensión es la elevación sostenida de la presión, 140 de máxima o 90 de mínima o más, confirmada en varias tomas. En el 95 % no tiene una causa única: es la primaria o esencial.',
      'La presión es gasto cardíaco por resistencia periférica. La sal, la obesidad, el sistema renina-angiotensina-aldosterona, el simpático y un endotelio que hace menos óxido nítrico la elevan. Durante años eso engrosa las arterias e hipertrofia el ventrículo izquierdo, sin dar síntomas: por eso es la asesina silenciosa. Se descubre al medirla… o cuando ya dañó el corazón, el cerebro, el riñón, la retina o las arterias.',
    ],
    refs: [L('176–178'), MAR('HTA')],
  },
  {
    id: 'c4-toma',
    sec: 'hta',
    titulo: 'Cómo se toma la presión',
    bloques: [
      {
        t: 'secuencia',
        flechas: true,
        items: [
          { ico: 'reloj', t: 'Reposo 5 min', d: 'Sentado, espalda apoyada, **brazo a la altura del corazón**' },
          { ico: 'mano', t: 'Manguito', d: 'Tamaño adecuado, **2–4 cm sobre el pliegue**' },
          { ico: 'corazon', t: 'Palpatorio', d: 'Inflar hasta que **desaparece el radial**, +20–30 mmHg' },
          { ico: 'oreja', t: 'Auscultatorio', d: 'Desinflar **2–3 mmHg/s**: **Korotkoff I = PAS**, **V = PAD**' },
        ],
      },
      { t: 'clave', en: 1, text: '**2 tomas** separadas 1–2 min, **ambos brazos** la primera vez; confirmar en otra consulta o con **MAPA/AMPA**. El palpatorio evita el **agujero auscultatorio**.', tono: 'sky' },
    ],
    examen: { origen: 'final', docente: 'Dra. Rocha', texto: '«¿Cómo se toma la presión?»' },
    voz: [
      'Rocha pide la técnica. Paciente sentado, en reposo cinco minutos, con el brazo apoyado a la altura del corazón. Manguito del tamaño adecuado, desinflado, dos a cuatro centímetros por encima del pliegue del codo. Primero el método **palpatorio**: inflás mientras palpás el pulso radial hasta que desaparece, y subís 20 a 30 milímetros más. Después apoyás el estetoscopio sobre la humeral y desinflás despacio, dos o tres milímetros por segundo: el primer ruido de Korotkoff es la sistólica y la desaparición de los ruidos, la diastólica.',
      'Se hacen dos tomas, en ambos brazos la primera vez, y el diagnóstico se confirma en otra consulta o con monitoreo. El método palpatorio previo sirve para no caer en el agujero auscultatorio, que hace subestimar la sistólica.',
    ],
    refs: [L('169–170'), ARG('fig. 29-3-1')],
  },
  {
    id: 'c4-clasif',
    sec: 'hta',
    titulo: 'Tres clasificaciones de la misma presión',
    bloques: [
      { t: 'interactivo', id: 'clasif-hta' },
      { t: 'prof', en: 1, text: 'La lista de preguntas dice «New York, AHA y SAC». No hay clasificación de HTA «de New York» (la NYHA es de la IC): seguramente es la del JNC, la que trae Ortega.' },
    ],
    examen: { origen: 'final', docente: 'Dra. Rocha', texto: '«HTA: 3 clasificaciones (New York, American Heart Association, SAC)».' },
    voz: [
      'Rocha pregunta tres clasificaciones. Mové los controles: la misma toma cambia de nombre según la guía. El **JNC 7**, que es la del apunte de Ortega, llama prehipertensión a 120–139 / 80–89 e hipertensión desde 140/90. La **AHA/ACC 2017** es la más exigente: ya es hipertensión estadio 1 desde 130/80. Y la **SAC**, igual que la europea, gradúa la hipertensión en niveles 1, 2 y 3 desde 140, 160 y 180, y agrega la sistólica aislada.',
      'Ojo con el nombre: en la lista dice «New York», pero la clasificación de New York es la clase funcional de la insuficiencia cardíaca. Lo más probable es que sea la del JNC. Si te la pregunta así, aclaralo.',
    ],
    refs: [L('178'), MER('PDF 5')],
  },
  {
    id: 'c4-formas',
    sec: 'hta',
    titulo: 'Bata blanca, enmascarada, urgencia y emergencia',
    bloques: [
      {
        t: 'comparar',
        cols: [
          { titulo: 'Bata blanca', tono: 'sky', items: ['**Alta en el consultorio**', '**Normal fuera** (MAPA)', 'Estrés de la consulta'] },
          { titulo: 'Enmascarada', tono: 'rose', items: ['**Normal en el consultorio**', '**Alta en la vida diaria**', 'Pasa inadvertida: más riesgo'] },
        ],
      },
      {
        t: 'comparar',
        en: 1,
        cols: [
          { titulo: 'Urgencia', tono: 'gold', items: ['≥ 180 / ≥ 110–120', '**Sin daño agudo** de órgano blanco', 'Bajar en **24–48 h**, oral'] },
          { titulo: 'Emergencia', tono: 'red', items: ['**Con daño agudo**: ACV, EAP, SCA, disección', 'Bajar en **< 1 h**, IV', 'No más de **20–25 %** al inicio'] },
        ],
      },
    ],
    examen: { origen: 'final', docente: 'Dra. Rocha', texto: '«Bata blanca, enmascarada» · «Diferencia entre urgencia y emergencia hipertensiva».' },
    voz: [
      'En la **bata blanca** la presión está alta solo en el consultorio, por el estrés de la consulta, y es normal en el monitoreo de 24 horas. En la **enmascarada** es al revés: normal en el consultorio y alta en la vida diaria; es la más peligrosa porque nadie la detecta.',
      'En la crisis hipertensiva lo que define no es la cifra sino el **órgano blanco**. Sin daño agudo es **urgencia**: se baja en 24 a 48 horas con fármacos orales. Con daño agudo —ACV, edema agudo de pulmón, síndrome coronario, disección— es **emergencia**: se baja en menos de una hora, por vía intravenosa, pero no más del 20 a 25 % de entrada, para no provocar isquemia.',
    ],
    refs: [L('180–181'), MAR('HTA'), MER('PDF 5')],
  },

  // ─────────────── IC ───────────────
  {
    id: 'c4-compensa',
    sec: 'ic',
    titulo: 'IC: compensar para después empeorar',
    etapas: ['alteracion', 'mecanismo', 'signo'],
    bloques: [
      {
        t: 'cadena',
        pasos: [
          { k: 'alteracion', text: 'Cae el **gasto cardíaco** (isquemia, HTA, valvulopatía, miocardiopatía).' },
          { k: 'mecanismo', text: '**Frank-Starling**, **simpático** (taquicardia, vasoconstricción) y **SRAA** (retiene Na y agua): sostienen la presión…' },
          { k: 'signo', text: '…pero suben **pre- y poscarga** y **remodelan** el corazón: congestión atrás, bajo gasto adelante.' },
        ],
      },
    ],
    voz: [
      'La insuficiencia cardíaca empieza cuando cae el gasto, por un infarto, la hipertensión, una válvula o una miocardiopatía.',
      'El cuerpo compensa: más volumen de llenado para contraer más fuerte (Frank-Starling), simpático que acelera y contrae los vasos, y renina-angiotensina-aldosterona que retiene sodio y agua.',
      'Al principio funciona, pero con el tiempo esa misma compensación sobrecarga al corazón: sube la precarga y la poscarga, el ventrículo se hipertrofia y se dilata, y aparece la congestión hacia atrás y la falta de perfusión hacia adelante.',
    ],
    refs: [L('191–192'), MER('PDF 4')],
  },
  {
    id: 'c4-lados',
    sec: 'ic',
    titulo: 'La sangre se acumula detrás del ventrículo que falla',
    bloques: [
      {
        t: 'comparar',
        cols: [
          { titulo: 'Falla el izquierdo → pulmón', tono: 'sky', items: ['Disnea de esfuerzo → **ortopnea** → **DPN** → **EAP**', '**Crepitantes**, **R3**, choque desplazado, pulso alternante'] },
          { titulo: 'Falla el derecho → venas sistémicas', tono: 'rose', items: ['**Ingurgitación yugular**, **reflujo hepatoyugular**', '**Hepatomegalia**, **edemas**, ascitis', 'Causa más frecuente: **la izquierda**'] },
        ],
      },
      {
        t: 'cuadro',
        en: 1,
        compacto: true,
        head: ['', 'Aguda', 'Crónica'],
        filas: [
          ['Inicio', 'Horas/días; de novo o descompensada', 'Meses/años'],
          ['Forma típica', '**Edema agudo de pulmón**: esputo espumoso asalmonado', 'Disnea de esfuerzo progresiva'],
          ['Objetivo', 'Estabilizar ya', 'Prevenir descompensaciones'],
        ],
      },
    ],
    examen: { origen: 'final', docente: 'Dr. De la Vega', texto: '«Insuficiencia cardíaca: Framingham, clínica crónica y aguda».' },
    voz: [
      'Lo que el ventrículo no expulsa se acumula detrás. Si falla el izquierdo, en el pulmón: primero disnea de esfuerzo, después ortopnea, disnea paroxística nocturna y, en el extremo, edema agudo de pulmón; al examen, crepitantes y tercer ruido. Si falla el derecho, en las venas sistémicas: yugulares ingurgitadas, reflujo hepatoyugular, hígado grande y edemas. La causa más frecuente de falla derecha es la izquierda.',
      'De la Vega pide también la diferencia entre aguda y crónica. La aguda se instala en horas o días, de novo o por descompensación (sal, abandono del tratamiento, infección, arritmia), y su forma típica es el edema agudo de pulmón con esputo espumoso asalmonado. La crónica es progresiva, de meses o años.',
    ],
    refs: [L('190–193'), MER('PDF 4')],
  },
  {
    id: 'c4-framingham',
    sec: 'ic',
    titulo: 'Framingham: DECIRTE',
    bloques: [
      { t: 'interactivo', id: 'framingham' },
      { t: 'clave', en: 1, text: '**DECIRTE**: **D**PN · **E**stertores · **C**ardiomegalia · **I**ngurgitación yugular · **R**eflujo hepatoyugular · **T**ercer ruido · **E**dema agudo de pulmón.', tono: 'rose' },
    ],
    examen: { origen: 'final', docente: 'Dra. Rocha · Dr. De la Vega', texto: '«Criterios de Framingham (todos)».' },
    voz: [
      'Rocha pide los criterios de Framingham completos. Marcá los que encontrás: hay siete mayores y seis menores en Argente. Se diagnostica insuficiencia cardíaca con dos mayores, o un mayor y dos menores, o tres menores.',
      'Para los mayores, la regla DECIRTE: disnea paroxística nocturna, estertores, cardiomegalia, ingurgitación yugular, reflujo hepatoyugular, tercer ruido y edema agudo de pulmón. Los menores: edemas, tos nocturna, disnea de esfuerzo, hepatomegalia, taquicardia mayor de 120 y derrame pleural. Merlín y Marcelo agregan la pérdida de más de 4,5 kilos en cinco días de tratamiento y la caída de la capacidad vital.',
    ],
    refs: [ARG('cuadro 30-2-7, p. 388'), MER('PDF 4'), MAR('IC')],
  },
  {
    id: 'c4-clasif-ic',
    sec: 'ic',
    titulo: 'NYHA, estadios y Forrester',
    bloques: [
      {
        t: 'cuadro',
        compacto: true,
        head: ['NYHA', 'Estadio'],
        filas: [
          ['**I** sin limitación', '**A** riesgo, sin cardiopatía'],
          ['**II** síntomas con actividad ordinaria', '**B** cardiopatía sin síntomas'],
          ['**III** con actividad menor que la habitual', '**C** con síntomas'],
          ['**IV** en reposo', '**D** refractaria'],
        ],
      },
      { t: 'interactivo', en: 1, id: 'forrester' },
    ],
    voz: [
      'La **NYHA** mide cuánto lo limitan los síntomas, de I a IV; los **estadios** de la AHA, en qué punto de la evolución está, de A (solo factores de riesgo) a D (refractaria). Y por fracción de eyección: reducida por debajo de 40 %, de rango medio y preservada desde 50 %.',
      'En la insuficiencia cardíaca aguda se usa **Forrester**: ¿está bien perfundido, caliente, o mal perfundido, frío? ¿Está congestivo, húmedo, o seco? Probá las combinaciones: el más frecuente es el caliente y húmedo, y el más grave, el frío y húmedo, que es el shock cardiogénico.',
    ],
    refs: [L('190'), MER('PDF 4 (Forrester)'), MAR('NYHA')],
  },
];

const fisio: Mazo = {
  id: 'fisio',
  secciones: [
    { id: 'hta', label: 'HTA' },
    { id: 'ic', label: 'Insuficiencia cardíaca' },
  ],
  diapos,
};

export const clase: PlanClase = {
  mapa: { raices: [{ id: 'c4', label: 'HTA e IC', tone: 'rose', hijos: [] }] },
  fisio,
  teoria: { id: 'teoria', secciones: [], diapos: [] },
  video: undefined,
  casos: [],
  simulacroDesarrollos: [],
  anclas: {},
};
