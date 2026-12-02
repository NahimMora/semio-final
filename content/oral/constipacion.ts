import type { ApunteUnidad } from './tipos';

/*
 * Constipación — apunte para el oral.
 * Base: Merlín («Constipación») y clases de Ortega (MC digestivo, parte 6: Bristol y signos de alarma),
 * contrastados con Argente cap. 39.
 */
export const apunte: ApunteUnidad = {
  unidad: 'constipacion',
  temas: [
    {
      tema: 'constipacion',
      grupo: 'Constipación',
      titulo: 'Constipación',
      porque: [
        'Defecar requiere tres cosas: materia fecal de **buena consistencia**, un colon que la **empuje** y un recto y piso pelviano que la **evacuen**. La constipación aparece cuando falla cualquiera de las tres.',
        'Cuanto más tiempo queda la materia fecal en el colon, **más agua le absorbe**: sale dura y en bolitas (Bristol 1–2).',
      ],
      bloques: [
        { t: 'sec', n: 1 },
        { t: 'def', text: 'Impresión del paciente de una alteración de la función intestinal al evacuar. **Criterios de Roma** (constipación funcional): **dos o más** de — evacuaciones **forzadas**, materia fecal **dura**, sensación de **evacuación incompleta**, **menos de 3 evacuaciones por semana** —, con heces blandas raras sin laxantes y sin criterios de intestino irritable; en los **últimos 3 meses**, con comienzo **al menos 6 meses** antes.' },
        { t: 'sec', n: 2 },
        {
          t: 'cuadro',
          titulo: 'Clasificación',
          head: ['Tipo', 'Qué es', 'Ejemplos'],
          filas: [
            ['**Aguda**', 'Benigna y autolimitada', 'Cambio de dieta, viaje, fármacos'],
            ['**Funcional** (primaria)', 'Sin causa orgánica', 'Tránsito normal, **tránsito lento**, **disfunción del piso pelviano**'],
            ['**Secundaria** (extracolónica)', 'Colon sano; causa sistémica', '**Dieta pobre en fibra** (la más frecuente), **fármacos** (opioides, anticolinérgicos), **hipotiroidismo**, neurológicas, embarazo'],
            ['**Mecánica** (estructural)', 'Obstrucción física', '**Cáncer de colon**, estenosis, lesiones anorrectales'],
          ],
        },
        { t: 'sec', n: 3 },
        { t: 'paso', titulo: 'Por qué se produce', items: ['Defecar requiere materia fecal de **buena consistencia**, un colon que la **empuje** y un recto y **piso pelviano** que la **evacuen**: la constipación aparece cuando falla cualquiera de los tres.', 'Cuanto más tiempo queda la materia fecal en el colon, **más agua le absorbe**: sale dura y en bolitas (Bristol 1–2).'] },
        { t: 'sec', n: 4 },
        { t: 'paso', titulo: 'Anamnesis: tres preguntas básicas (Argente)', items: ['¿**Tiempo de evolución** y síntoma predominante? Lo más importante es **cuándo empezó**: un **comienzo reciente** obliga a descartar causa orgánica; más de **2 años** de evolución da seguridad.', '¿Tiene **signos de alarma**? (comienzo agudo y persistente, pérdida de peso, sangre, anemia, > 50 años, antecedente familiar de cáncer de colon, síntomas neurológicos).', '¿Empezó un **medicamento nuevo**? (opioides, anticolinérgicos, hierro, calcio, antiácidos con aluminio; abuso de laxantes).', 'Además: **dolor abdominal** (intestino irritable) o anal (**fisura**), **maniobras digitales** o posiciones raras para evacuar (**disfunción del piso pelviano**), dieta y líquidos, hipotiroidismo, diabetes, embarazo, enfermedades neurológicas, epidemiología de **Chagas**.'] },
        {
          t: 'cuadro',
          titulo: 'Escala de Bristol',
          head: ['Tipo', 'Aspecto', 'Significa'],
          filas: [
            ['**1**', 'Bolitas duras separadas', '**Constipación** (tránsito muy lento)'],
            ['**2**', 'Salchicha con grumos', '**Constipación**'],
            ['**3**', 'Salchicha con grietas', 'Normal'],
            ['**4**', 'Salchicha lisa y blanda', 'Normal (ideal)'],
            ['**5**', 'Trozos blandos de bordes definidos', 'Tendencia a diarrea'],
            ['**6**', 'Pastosa, bordes deshechos', 'Diarrea'],
            ['**7**', 'Líquida', 'Diarrea'],
          ],
        },
        { t: 'sec', n: 5 },
        { t: 'paso', titulo: 'Examen en tres focos (Argente)', items: ['**Abdomen**: distensión, timpanismo, dolor, materia fecal palpable en el colon (**fecaloma** en la FII).', '**Anorrectal**: hemorroides, prolapso, **fisuras**; reflejo cutáneo-anal (su pérdida sugiere lesión sacra); **tacto rectal** imprescindible: tono del esfínter, dolor, masas, estenosis y la respuesta al **pujo** (contracción paradójica o anismo).', '**Neurológico**.'] },
        { t: 'sec', n: 6, titulo: 'Signos de alarma' },
        { t: 'clave', titulo: 'Signos de alarma → colonoscopia', items: ['**Mayor de 50 años**.', '**Pérdida de peso**, **anemia**, **sangre** en la materia fecal.', 'Buscar un **cáncer de colon**.'] },
        { t: 'sec', n: 7 },
        { t: 'paso', titulo: 'Estudios', text: 'No se piden de rutina: según la sospecha. Laboratorio (hemograma, glucemia, **calcio**, **tiroides**) y **colonoscopia** si hay signos de alarma (Argente).' },
      ],
      oral: '«La constipación es la impresión del paciente de una alteración en la evacuación intestinal. Según los criterios de Roma, la funcional exige dos o más de: evacuaciones forzadas, heces duras, sensación de evacuación incompleta o menos de tres deposiciones por semana, durante los últimos tres meses con comienzo seis meses antes. Se clasifica en aguda; funcional o primaria, por tránsito lento o disfunción del piso pelviano; secundaria o extracolónica, por dieta pobre en fibra —la más frecuente—, fármacos como los opioides o hipotiroidismo; y mecánica, por obstrucción, como el cáncer de colon. La consistencia se describe con la escala de Bristol: los tipos 1 y 2 son constipación, 3 y 4 normales, y 5 a 7 diarrea. Los signos de alarma —más de 50 años, pérdida de peso, anemia o sangre— obligan a una colonoscopia. Al examen palpo el abdomen y hago tacto rectal.»',
      repreguntas: [
        { q: '¿Qué tipos de Bristol corresponden a constipación?', a: 'El 1 (bolitas duras) y el 2 (salchicha con grumos).' },
        { q: '¿Cuál es la causa más frecuente de constipación?', a: 'La dieta pobre en fibra (secundaria).' },
        { q: '¿Cuándo pedís una colonoscopia?', a: 'Con signos de alarma: más de 50 años, pérdida de peso, anemia o sangre.' },
        { q: 'Nombrá dos fármacos que constipan.', a: 'Opioides y anticolinérgicos.' },
      ],
      practica: {
        choice: [
          { q: 'Bristol 1–2:', opciones: ['Normal', 'Constipación', 'Diarrea', 'Esteatorrea'], ok: 1, por: '3–4 normal; 5–7 diarrea.' },
          { q: 'Signo de alarma en la constipación:', opciones: ['Edad < 30', 'Pérdida de peso, anemia o sangre en > 50 años', 'Dieta pobre en fibra', 'Sedentarismo'], ok: 1, por: 'Indican colonoscopia.' },
        ],
        desarrollo: [],
      },
      fuentes: 'Instituto Merlín, «Constipación» · Clase de Ortega, MC digestivo (parte 6) · Argente-Álvarez, cap. 39-6.',
    },
  ],
  noOlvidar: [
    { q: 'Roma', a: '≥ 2: forzada, dura, incompleta, < 3 por semana. 3 meses, comienzo 6 meses antes.' },
    { q: 'Tipos', a: 'Aguda · funcional (tránsito lento, piso pelviano) · secundaria (dieta, fármacos, hipotiroidismo) · mecánica (cáncer).' },
    { q: 'Bristol', a: '1–2 constipación · 3–4 normal · 5–7 diarrea.' },
    { q: 'Alarma', a: '> 50 años, pérdida de peso, anemia, sangre → colonoscopia.' },
  ],
};
