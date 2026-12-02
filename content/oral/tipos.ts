import type { Inline } from '@/types';

/**
 * APUNTE PARA EL ORAL. Un solo dato que se ve en la web y sale en el PDF.
 * Orden = el orden en que se le responde al profesor. Sin fisiopatología extensa (eso va en «Para entenderlo»).
 */
export type BloqueOral =
  /** Definición: la primera frase de la respuesta. */
  | { t: 'def'; text: Inline }
  /** Paso numerado de la respuesta (1. Definición, 2. Clasificación…): título + texto y/o lista. */
  | { t: 'paso'; titulo: string; text?: Inline; items?: Inline[]; ordenada?: boolean }
  /** Cuadro comparativo. `marca` resalta una columna. */
  | { t: 'cuadro'; titulo?: string; head: string[]; filas: Inline[][]; marca?: number }
  /** Para memorizar tal cual: tríadas, criterios, valores. */
  | { t: 'clave'; titulo: string; items: Inline[] }
  /** Trampa frecuente o diferencia entre fuentes que importa para responder. */
  | { t: 'ojo'; text: Inline }
  /** Ejemplo clínico concreto. */
  | { t: 'ejemplo'; text: Inline }
  /** Maniobras de la biblioteca (con su fragmento de video). */
  | { t: 'maniobras'; ids: string[] }
  /** Ilustración propia (src/oral/Ilustraciones.tsx). */
  | { t: 'ilustracion'; id: string; pie?: string }
  /** Encabezado de uno de los 9 pasos obligatorios (SECCIONES). `titulo` reemplaza el nombre por defecto. */
  | { t: 'sec'; n: NumSeccion; titulo?: string }
  /** Pregunta REAL de un final anterior, respondida en su lugar. `docente`: quién la toma (solo si la fuente lo dice). */
  | { t: 'final'; docente: string; q: Inline; a: Inline }
  /** Valores para memorizar en grilla de dos columnas (parámetro → valor). */
  | { t: 'valores'; titulo?: string; filas: [Inline, Inline][] }
  /** Pasos de un procedimiento con tiempos (espirometría, toracocentesis…). */
  | { t: 'procedimiento'; titulo: string; pasos: Inline[]; interpreta?: Inline[] };

export type NumSeccion = 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9;

/** Orden obligatorio de cada patología (pedido de la usuaria, 02/12). */
export const SECCIONES: Record<NumSeccion, string> = {
  1: 'Definición',
  2: 'Etiología y factores de riesgo',
  3: 'Fisiopatología',
  4: 'Clínica: síntomas, signos y tríadas',
  5: 'Examen físico',
  6: 'Clasificación, estadios y gravedad',
  7: 'Diagnóstico y estudios complementarios',
  8: 'Tratamiento',
  9: 'Cómo empiezo en el oral',
};

/** Choice con corrección: `ok` es el índice de la opción correcta. */
export interface Choice {
  q: Inline;
  opciones: Inline[];
  ok: number;
  por: Inline;
}

/** Práctica independiente de cada tema. Las preguntas reales de finales salen de los bloques `final` + `finales`. */
export interface Practica {
  choice: Choice[];
  /** 4–5 preguntas de desarrollo u oral, con la respuesta esperada. */
  desarrollo: { q: Inline; a: Inline }[];
  /** Preguntas reales de finales que no tienen un bloque `final` propio en el desarrollo. */
  finales?: { q: Inline; docente: string; a: Inline }[];
}

export interface ApunteTema {
  /** Id del tema central (temas.ts). */
  tema: string;
  /** Síndrome al que pertenece (obstructivo, pleural…): agrupa los temas en la página y el PDF. */
  grupo?: string;
  /** Práctica del tema: choice, desarrollo, finales reales. */
  practica?: Practica;
  titulo: string;
  /** Los porqués, en pocas líneas numeradas (como en los resúmenes de referencia). */
  porque?: Inline[];
  bloques: BloqueOral[];
  /** Respuesta de un minuto, como se dice frente al profesor. */
  oral: Inline;
  /** Repreguntas probables, con respuesta corta. */
  repreguntas?: { q: Inline; a: Inline }[];
  /** Una línea al final: libro, capítulo, página. */
  fuentes: string;
}

export interface ApunteUnidad {
  unidad: string;
  /** Lo que integra toda la unidad (p. ej., el cuadro comparativo de los síndromes), antes de los temas. */
  intro?: { titulo: string; bloques: BloqueOral[] };
  temas: ApunteTema[];
  /** «Lo que no te podés olvidar»: pregunta → respuesta corta. */
  noOlvidar: { q: Inline; a: Inline }[];
}
