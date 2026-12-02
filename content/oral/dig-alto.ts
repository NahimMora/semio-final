import type { ApunteUnidad } from './tipos';

/*
 * Digestivo alto y hemorragia digestiva — apunte para el oral.
 * Base: Merlín («Disfagia», «Náuseas y vómitos», «Síndrome esofágico», «Síndrome pilórico», «Síndrome ulceroso»,
 * «Gastritis», «Dispepsia», «Hemorragia digestiva») y apunte de Ortega («Síndromes del aparato digestivo» pp. 368–376
 * y «Hemorragias digestivas» pp. 389–392), contrastados con Argente cap. 39 y 42.
 */
export const apunte: ApunteUnidad = {
  unidad: 'dig-alto',
  intro: {
    titulo: 'Motivos de consulta digestivos',
    bloques: [
      {
        t: 'cuadro',
        titulo: 'Motivos de consulta (clase de Ortega y Merlín)',
        head: ['Motivo', '¿Bolillero?', 'Dónde / lo mínimo'],
        marca: 1,
        filas: [
          ['**Disfagia**', '**Sí**', 'En esta unidad.'],
          ['Dispepsia y pirosis', 'No (entra en «síntomas digestivos altos»)', '**Dispepsia**: dolor o malestar del abdomen **superior** (del ombligo hacia arriba). **Pirosis**: **ardor retroesternal**.'],
          ['**Náuseas y vómitos**', '**Sí**', 'En esta unidad.'],
          ['**Síntomas y signos digestivos altos**', '**Sí**', 'En esta unidad.'],
          ['**Dolor abdominal agudo**', '**Sí**', 'Unidad **Abdomen agudo y peritonitis**.'],
          ['Diarrea', 'No', '**Aguda** < 2 semanas (casi siempre intoxicación alimentaria), **persistente** 2–4 semanas, **crónica** > 4 semanas.'],
          ['**Constipación**', '**Sí**', 'Unidad **Constipación**.'],
          ['Anorrectales', 'No', 'Merlín: dolor, hemorragia, secreción, **prurito**, **pujo**, **tenesmo**, incontinencia.'],
          ['**Ictericia**', '**Sí**', 'Unidad **Ictericia, cirrosis, HTP y ascitis**. Ortega: «no me saben ictericia… lo van a bochar».'],
        ],
      },
    ],
  },
  temas: [
    {
      tema: 'disfagia',
      grupo: 'Motivos de consulta digestivos altos',
      titulo: 'Disfagia',
      porque: [
        'Tragar tiene dos tiempos: la **transferencia** (boca y faringe → esófago, voluntaria y rápida) y el **transporte** (a lo largo del esófago, por peristaltismo). Si falla el primero, el alimento se va a la **vía aérea**: tos y aspiración. Si falla el segundo, el bolo **se traba en el pecho**.',
        'Un **obstáculo** (tumor, estenosis) deja pasar los líquidos y traba los **sólidos**, cada vez más. Un problema **motor** (acalasia) traba **sólidos y líquidos** desde el principio.',
      ],
      bloques: [
        { t: 'def', text: 'Dificultad para trasladar los alimentos sólidos o líquidos **de la boca al estómago**. Es un síntoma de causa orgánica: no se desestima.' },
        {
          t: 'cuadro',
          head: ['', 'Orofaríngea (alta, de transferencia)', 'Esofágica (baja, de transporte)'],
          filas: [
            ['Cuándo', 'Al **iniciar** la deglución', '**Después** de iniciarla'],
            ['Dónde la siente', 'Garganta', '**Hueco supraesternal**, retroesternal o epigastrio'],
            ['Acompaña', '**Tos**, atragantamiento, **regurgitación nasal**, disfonía; **neumonía aspirativa**', 'Dolor torácico, regurgitación tardía, odinofagia'],
            ['Causas', '**Neuromusculares**: ACV, Parkinson, ELA, miastenia; Zenker', 'Obstructivas o motoras (abajo)'],
          ],
        },
        {
          t: 'cuadro',
          titulo: 'Disfagia esofágica',
          head: ['', 'Obstructiva (mecánica)', 'Motora (funcional)'],
          filas: [
            ['Alimentos', '**Sólidos**', '**Sólidos y líquidos** desde el comienzo'],
            ['Evolución', '**Progresiva**, continua', 'Intermitente, impredecible'],
            ['Causas', '**Cáncer de esófago**, estenosis péptica, anillo de Schatzki, compresión extrínseca', '**Acalasia**, espasmo esofágico difuso, **esclerodermia**'],
          ],
        },
        { t: 'ojo', text: '**Odinofagia** = dolor al tragar (inflamación: esofagitis, cándida). **Globo histérico** = sensación de garganta ocupada **sin relación con la ingesta**: no es disfagia.' },
      ],
      oral: '«La disfagia es la dificultad para trasladar los alimentos de la boca al estómago. Se clasifica en orofaríngea o de transferencia, que aparece al iniciar la deglución, con tos, atragantamiento y regurgitación nasal, y puede dar neumonía aspirativa, por causas neuromusculares como el ACV, el Parkinson o la miastenia; y esofágica o de transporte, que aparece después de iniciada la deglución y se siente retroesternal. La esofágica puede ser obstructiva, para sólidos y progresiva, como en el cáncer de esófago o la estenosis péptica, o motora, para sólidos y líquidos desde el comienzo, como en la acalasia. Se diferencia de la odinofagia, que es dolor al tragar, y del globo histérico.»',
      repreguntas: [
        { q: '¿Qué te orienta a una disfagia orofaríngea?', a: 'Aparece al iniciar la deglución, con tos, atragantamiento o regurgitación nasal.' },
        { q: 'Disfagia progresiva para sólidos en un hombre mayor fumador: ¿qué pensás?', a: 'Obstructiva: cáncer de esófago.' },
        { q: '¿Qué disfagia es para líquidos y sólidos desde el principio?', a: 'La motora: acalasia.' },
      ],
      practica: {
        choice: [
          { q: 'Disfagia para sólidos, progresiva:', opciones: ['Acalasia', 'Obstructiva (cáncer)', 'Orofaríngea', 'Funcional'], ok: 1, por: 'Sólidos y líquidos desde el inicio: motora (acalasia).' },
          { q: 'Disfagia orofaríngea:', opciones: ['Retroesternal, tardía', 'Al iniciar la deglución, con tos y aspiración', 'Solo con líquidos fríos', 'Con pirosis'], ok: 1, por: 'Neuromuscular.' },
        ],
        desarrollo: [],
      },
      fuentes: 'Instituto Merlín, «Disfagia» · Apunte de Ortega, p. 368 · Argente-Álvarez, cap. 39.',
    },
    {
      tema: 'vomitos',
      grupo: 'Motivos de consulta digestivos altos',
      titulo: 'Náuseas y vómitos',
      porque: [
        'El vómito es un **reflejo** coordinado por el centro del vómito del tronco: lo pueden disparar el **tubo digestivo**, el **oído interno**, el **SNC** (hipertensión endocraneana), tóxicos y fármacos. Por eso hay que buscar la causa también **fuera del abdomen**.',
        'El **contenido** y el **horario** dicen hasta dónde llegó la comida: sin digerir (esófago), digerido horas después (píloro), bilioso (más allá del píloro), fecaloide (obstrucción baja).',
      ],
      bloques: [
        {
          t: 'cuadro',
          titulo: 'Definiciones',
          head: ['Término', 'Qué es'],
          filas: [
            ['**Vómito**', 'Expulsión **violenta** del contenido gástrico por la boca'],
            ['**Náusea**', 'Deseo inminente de vomitar'],
            ['**Arcadas**', 'Contracciones que preceden al vómito **sin expulsión**'],
            ['**Regurgitación**', 'Retorno a la boca **sin esfuerzo ni náuseas**'],
            ['**Rumiación**', 'Regurgitación seguida de nueva masticación y deglución'],
          ],
        },
        {
          t: 'cuadro',
          titulo: 'Clasificación',
          head: ['Según', 'Tipos'],
          filas: [
            ['**Contenido**', '**Alimenticio** (sin digerir: esófago; parcialmente digerido: **pilórico**) · **bilioso** · **hemático** (hematemesis, «borra de café») · **fecaloide** (obstrucción baja)'],
            ['**Horario**', '**Matinal** (embarazo, uremia, alcohol, **HTE en chorro**) · posprandial inmediato · **horas después** (**obstrucción pilórica**)'],
          ],
        },
        { t: 'paso', titulo: 'Complicaciones', items: ['**Mallory-Weiss**: desgarro de la unión esofagogástrica → **hematemesis** tras vómitos intensos (alcohólicos).', '**Boerhaave**: **rotura** del esófago → mediastinitis.', '**Aspiración** (neumonía), **deshidratación**, **hipopotasemia** y alcalosis.'] },
      ],
      oral: '«El vómito es la expulsión violenta del contenido gástrico por la boca; la náusea es el deseo inminente de vomitar. Se diferencia de la regurgitación, que es sin esfuerzo ni náuseas, y de la rumiación. Lo clasifico por su contenido —alimenticio, bilioso, hemático o fecaloide— y por su horario —matinal en el embarazo, la uremia o la hipertensión endocraneana, que es en chorro, y tardío en la obstrucción pilórica—. Busco síntomas asociados que orienten la causa, que puede ser digestiva, del sistema nervioso, vestibular, tóxica o metabólica. Sus complicaciones son el Mallory-Weiss, el Boerhaave, la aspiración, la deshidratación y la hipopotasemia.»',
      repreguntas: [
        { q: '¿Qué diferencia el vómito de la regurgitación?', a: 'El vómito es violento y con náuseas; la regurgitación es sin esfuerzo.' },
        { q: '¿Qué es el síndrome de Mallory-Weiss?', a: 'Desgarro de la mucosa de la unión esofagogástrica por vómitos intensos: hematemesis.' },
        { q: '¿Qué vómito es típico de la hipertensión endocraneana?', a: 'En chorro, sin náuseas previas, a menudo matinal.' },
      ],
      practica: {
        choice: [
          { q: 'Vómito con alimentos de horas antes y chapoteo en ayunas:', opciones: ['Gastritis', 'Estenosis pilórica', 'Embarazo', 'HTE'], ok: 1, por: 'Peristaltismo visible.' },
          { q: 'Mallory-Weiss:', opciones: ['Úlcera duodenal', 'Desgarro esofagogástrico por vómitos', 'Várices', 'Cáncer gástrico'], ok: 1, por: 'Da hematemesis.' },
        ],
        desarrollo: [],
      },
      fuentes: 'Instituto Merlín, «Náuseas y vómitos» · Argente-Álvarez, cap. 39.',
    },
    {
      tema: 'digestivo-alto',
      grupo: 'Motivos de consulta digestivos altos',
      titulo: 'Síntomas digestivos altos y síndromes esofágico y pilórico',
      porque: [
        'El **esfínter esofágico inferior** impide que el ácido suba. Si se relaja (o hay hernia hiatal), el ácido quema el esófago: **pirosis**; empeora **acostado** y después de comer, porque se pierde el efecto de la gravedad.',
        'Si el **píloro** se cierra, el estómago no se vacía: se llena, lucha (peristaltismo visible), se agota (chapoteo) y termina vomitando la comida **horas después**.',
      ],
      bloques: [
        {
          t: 'cuadro',
          titulo: 'Síntomas',
          head: ['Síntoma', 'Qué es'],
          filas: [
            ['**Pirosis**', 'Ardor **retroesternal** que asciende desde el epigastrio; empeora con comidas y decúbito, mejora con antiácidos (**ERGE**)'],
            ['**Regurgitación**', 'Contenido gástrico a la boca sin esfuerzo'],
            ['**Dispepsia**', 'Dolor o malestar en el **epigastrio**: plenitud posprandial, saciedad precoz'],
            ['**Hematemesis**', 'Vómito de sangre: **sangrado alto**'],
          ],
        },
        { t: 'paso', titulo: 'Síndrome esofágico', text: 'Cinco síntomas: **disfagia, pirosis, dolor torácico, regurgitación y odinofagia**. Causas: **ERGE** (la pirosis es el síntoma más común), esofagitis, **acalasia** (disfagia motora, regurgitación), **cáncer de esófago** (disfagia progresiva), várices.' },
        { t: 'paso', titulo: 'Síndrome pilórico', items: ['Obstrucción del píloro que impide el vaciamiento gástrico. Causa principal: **úlcera péptica** (cicatrización); también tumores.', '**Vómitos** de alimentos de comidas anteriores (4–6 h después), saciedad precoz, pérdida de peso.', 'Examen: **peristaltismo gástrico visible** (al principio) y **chapoteo o bazuqueo** en ayunas (atonía).', 'Se confirma con un residuo gástrico aumentado por sonda y **endoscopia**.'] },
      ],
      oral: '«Los síntomas digestivos altos son la disfagia, la pirosis —ardor retroesternal que empeora con las comidas y el decúbito y es típico del reflujo—, la regurgitación, la dispepsia, las náuseas y vómitos y la hematemesis. El síndrome esofágico reúne disfagia, pirosis, dolor torácico, regurgitación y odinofagia; sus causas son el reflujo, la esofagitis, la acalasia y el cáncer. El síndrome pilórico es la obstrucción del píloro, sobre todo por úlcera péptica: el estómago no se vacía y aparecen vómitos de alimentos ingeridos horas antes, saciedad precoz y pérdida de peso; al examen hay peristaltismo gástrico visible y chapoteo en ayunas.»',
      repreguntas: [
        { q: '¿Por qué la pirosis empeora acostado?', a: 'Se pierde el efecto de la gravedad que mantiene el ácido en el estómago.' },
        { q: '¿Cuál es la causa más frecuente del síndrome pilórico?', a: 'La úlcera péptica (estenosis cicatrizal).' },
        { q: '¿Qué es el chapoteo gástrico y qué indica en ayunas?', a: 'Ruido de líquido al deprimir el epigastrio: estómago que retiene contenido (síndrome pilórico, atonía).' },
      ],
      practica: {
        choice: [
          { q: 'Pirosis:', opciones: ['Dolor epigástrico que calma con la comida', 'Ardor retroesternal que asciende desde el epigastrio', 'Dificultad para tragar', 'Dolor al tragar'], ok: 1, por: 'Típica del reflujo; empeora con comidas y el decúbito.' },
          { q: 'Síndrome pilórico:', opciones: ['Vómitos biliosos precoces', 'Vómitos de alimentos de horas antes, chapoteo en ayunas, peristaltismo visible', 'Disfagia orofaríngea', 'Hematemesis'], ok: 1, por: 'El estómago no se vacía y lucha.' },
        ],
        desarrollo: [],
      },
      fuentes: 'Instituto Merlín, «Síndrome esofágico», «Síndrome pilórico» y «Dispepsia» · Apunte de Ortega, pp. 368–369 y 375–376 · Argente-Álvarez, cap. 42-1 y 42-3.',
    },
    {
      tema: 'ulcera-gastritis',
      grupo: 'Úlcera y hemorragia',
      titulo: 'Úlcera péptica y gastritis',
      porque: [
        'La mucosa resiste el ácido gracias a una **barrera** (moco, bicarbonato, flujo sanguíneo, **prostaglandinas**). La úlcera aparece cuando se rompe el equilibrio: **más agresión** (ácido) o **menos defensa**.',
        'Los dos grandes culpables: **Helicobacter pylori** (inflama el antro y aumenta el ácido) y los **AINE/aspirina** (bloquean las prostaglandinas que protegen la mucosa).',
      ],
      bloques: [
        { t: 'def', text: '**Úlcera**: pérdida de sustancia que **supera la muscular de la mucosa**. Más frecuente en el **duodeno** (1.ª porción) que en el estómago (curvatura menor del antro).' },
        {
          t: 'cuadro',
          titulo: 'Clínica',
          head: ['', 'Úlcera duodenal', 'Úlcera gástrica'],
          filas: [
            ['Dolor', '**Epigástrico** urente, «hambre dolorosa»; **calma con la comida** y antiácidos; **nocturno**', 'Menos relacionado con la comida; puede empeorar al comer'],
            ['Otros', 'Pacientes más jóvenes', 'Mayores; **anorexia y pérdida de peso**'],
          ],
        },
        { t: 'paso', titulo: 'Diagnóstico', text: 'El examen físico aporta poco (punto epigástrico). **Endoscopia** con biopsia (elección). H. pylori: **test de ureasa** en la biopsia, histología; **prueba del aliento** (para controlar la erradicación), serología.' },
        { t: 'clave', titulo: 'Complicaciones', items: ['**Hemorragia** (la más frecuente y grave): hematemesis, melena.', '**Perforación**: dolor epigástrico brusco, **abdomen en tabla**, **Jobert** (pérdida de la matidez hepática), neumoperitoneo.', '**Síndrome pilórico** (estenosis).'] },
        {
          t: 'cuadro',
          titulo: 'Gastritis',
          head: ['Tipo', 'Características'],
          filas: [
            ['**Erosiva** (aguda)', '**AINE**, aspirina, alcohol, estrés grave: puede sangrar'],
            ['**Tipo A** (fúndica, autoinmune)', 'Cuerpo y fondo; **atrófica**, **anemia perniciosa**, aclorhidria; riesgo de cáncer'],
            ['**Tipo B** (antral)', '**H. pylori**; antro; en general asintomática o con dispepsia'],
          ],
        },
      ],
      oral: '«La úlcera péptica es una pérdida de sustancia que supera la muscular de la mucosa, por desequilibrio entre los factores agresivos, como el ácido, y los defensivos, como el moco, el bicarbonato y las prostaglandinas. Sus causas principales son el Helicobacter pylori y los AINE. Es más frecuente en el duodeno. Se manifiesta con dolor epigástrico urente, que en la duodenal calma con la comida y es nocturno, y en la gástrica se acompaña de anorexia y pérdida de peso. El diagnóstico es por endoscopia con biopsia, y el Helicobacter se busca con ureasa o prueba del aliento. Sus complicaciones son la hemorragia, la perforación, con abdomen en tabla y signo de Jobert, y la estenosis pilórica. La gastritis es la inflamación de la mucosa: erosiva por AINE o alcohol, tipo A autoinmune del cuerpo con anemia perniciosa, y tipo B antral por Helicobacter.»',
      repreguntas: [
        { q: '¿Por qué los AINE producen úlcera?', a: 'Inhiben la ciclooxigenasa y bajan las prostaglandinas que protegen la mucosa (y dañan en forma local).' },
        { q: '¿Cómo se manifiesta una úlcera perforada?', a: 'Dolor epigástrico brusco intenso, abdomen en tabla, signo de Jobert y neumoperitoneo.' },
        { q: '¿Qué gastritis se asocia con anemia perniciosa?', a: 'La tipo A, autoinmune, del cuerpo y fondo.' },
      ],
      practica: {
        choice: [
          { q: 'Úlcera duodenal:', opciones: ['Duele al comer', 'Calma con la comida', 'Sin relación', 'Solo con AINE'], ok: 1, por: 'Causas: H. pylori y AINE.' },
          { q: 'Gastritis A:', opciones: ['Antral por H. pylori', 'Autoinmune del cuerpo (anemia perniciosa)', 'Por AINE', 'Por alcohol'], ok: 1, por: 'La B es antral por H. pylori.' },
        ],
        desarrollo: [],
      },
      fuentes: 'Instituto Merlín, «Síndrome ulceroso» y «Gastritis» · Apunte de Ortega, pp. 370–374 · Argente-Álvarez, cap. 42-2.',
    },
    {
      tema: 'hd',
      grupo: 'Úlcera y hemorragia',
      titulo: 'Hemorragia digestiva alta y baja',
      porque: [
        'El **ángulo de Treitz** separa la alta de la baja. La sangre que pasa tiempo en el intestino es **digerida por las bacterias** y se vuelve **negra** (melena): por eso la melena orienta a un sangrado **alto**, y la sangre roja por el ano a uno **bajo**.',
        'Lo primero no es dónde sangra sino **cuánto**: los signos vitales estiman la pérdida. El hematocrito **tarda horas** en bajar, porque al principio se pierden plasma y glóbulos rojos en igual proporción.',
      ],
      bloques: [
        { t: 'sec', n: 1 },
        { t: 'def', text: 'Pérdida de sangre por el **tubo digestivo**. El **ángulo de Treitz** la divide en **alta** (esófago, estómago, duodeno) y **baja** (yeyuno, íleon, colon, recto y ano). La **alta** es una de las **emergencias** digestivas más frecuentes; su incidencia sigue alta por el uso de **AINE** y la prevalencia de ***H. pylori***.' },
        { t: 'cuadro', titulo: 'Cómo se manifiesta (Argente)', head: ['Signo', 'Qué es', 'Origen'], filas: [['**Hematemesis**', 'Vómito de sangre: **roja** si es inmediato, «en **borra de café**» si estuvo en contacto con el ácido', 'Siempre **alto** (también el aspirado nasogástrico con sangre o borra de café)'], ['**Melena**', 'Heces **negras**, alquitranadas, **fétidas**, por degradación bacteriana de la hemoglobina; requiere **≥ 50 mL** y tiempo de tránsito', '**Alto** en general; rara vez intestino delgado o colon derecho con tránsito lento'], ['**Hematoquecia**', 'Heces sanguinolentas o sangre pura', '**Bajo**; en el **10–15 %** es alto con pérdida **≥ 1000 mL** o tránsito acelerado (gravísimo)'], ['**Anemia ferropénica**', 'Sangrado crónico imperceptible', 'Causa común en hombres y mujeres posmenopáusicas']] },
        { t: 'ojo', text: 'Merlín da **100–200 mL** como volumen mínimo para la melena; **Argente** dice **50 mL**. Respondé con Argente.' },
        { t: 'sec', n: 2 },
        { t: 'cuadro', titulo: 'Causas', head: ['', 'HD alta', 'HD baja'], filas: [['Más frecuentes', '**Úlcera péptica** gástrica o duodenal (**> 60 %**; AINE, *H. pylori*), **gastritis erosiva**, **várices esofágicas** (cirrosis), **Mallory-Weiss**, esofagitis, cáncer', '**Divertículos** y **angiodisplasia** (> 60–65 años), **hemorroides** y fisuras, **EII** (Crohn, colitis ulcerosa), cáncer de colon, colitis isquémica, **divertículo de Meckel** y pólipos (jóvenes)'], ['Por edad', '—', '**> 65 años**: angiodisplasia y divertículos · **< 45 años**: hemorroides, fisuras, EII, Meckel']] },
        { t: 'paso', titulo: 'Varicosa vs no varicosa', items: ['**Varicosa**: várices esofágicas o gástricas por **hipertensión portal** en el cirrótico; **peor pronóstico** y mayor mortalidad.', '**No varicosa**: úlcera péptica, gastritis, Mallory-Weiss.'] },
        { t: 'clave', titulo: 'Síndrome de Mallory-Weiss', items: ['Desgarros **longitudinales** de la mucosa de la **unión gastroesofágica** por **vómitos o tos** violentos.', 'Tríada que da Merlín: **hematemesis + alcoholismo + vómitos recurrentes**; también trastornos de la conducta alimentaria.'] },
        { t: 'sec', n: 3 },
        { t: 'paso', titulo: 'Mecanismos', items: ['**AINE**: inhiben las **prostaglandinas** que protegen y renuevan la mucosa gástrica → el ácido la erosiona → úlcera que sangra.', '**Várices**: la presión portal dilata las anastomosis portosistémicas del esófago, que se rompen.', 'El **hematocrito inicial no refleja la pérdida**: se pierden plasma y glóbulos rojos en igual proporción (baja horas después, por hemodilución).', 'La **taquicardia** es compensadora: el corazón late más para sostener la perfusión.'] },
        { t: 'sec', n: 4 },
        { t: 'cuadro', titulo: 'Anamnesis: qué preguntar (Argente, Merlín)', head: ['Dato', 'Qué sugiere'], filas: [['**AINE o aspirina**', 'Úlcera o gastritis erosiva'], ['**Pirosis o dolor epigástrico** previos', 'Gastritis o úlcera gastroduodenal sangrante'], ['**Alcohol**, cirrosis', '**Várices** por hipertensión portal, gastritis'], ['**Anticoagulantes**', 'Hay que **revertir** la anticoagulación (vitamina K, plasma fresco congelado)'], ['Hepatopatía, insuficiencia renal crónica, neoplasias', 'Alteran la hemostasia'], ['**Vómitos** violentos previos', 'Mallory-Weiss'], ['Dolor abdominal (HD baja)', 'Con dolor: EII, **isquemia mesentérica** · sin dolor: angiodisplasia, divertículos'], ['Constipación nueva y pérdida de peso en el anciano', '**Cáncer de colon**'], ['Sangre roja al final de la deposición, en el papel', '**Hemorroides**, fisura anal']] },
        { t: 'paso', titulo: 'Color según el origen en la HD baja (pregunta de examen según Merlín)', text: 'Colon **izquierdo**: sangre **roja rutilante** · colon **derecho**: **rojo oscuro**, mezclada con la materia fecal · **ciego**: puede dar **melena**.' },
        { t: 'sec', n: 5 },
        { t: 'paso', titulo: 'Examen físico', items: ['**Signos vitales** primero: TA, FC, **ortostatismo**, **diuresis**, **estado mental** y color de la piel estiman la pérdida.', 'Signos de **hepatopatía crónica** e **hipertensión portal** (orientan a várices).', '**Tacto rectal** siempre: confirma melena o hematoquecia y busca hemorroides, masas y fisuras.', '**Sonda nasogástrica** con aspirado: **sangre roja** = hemorragia **activa** alta; **borra de café** = alta que **cesó**; **líquido claro no la descarta** (15 %: sangrado duodenal con píloro competente, o ya cesó).'] },
        { t: 'procedimiento', titulo: 'Ortostatismo en cinco pasos (Argente)', pasos: ['Paciente en **decúbito supino**.', 'Esperar **al menos 2 minutos**.', 'Medir **FC y TA**.', 'Pedirle que se ponga **de pie**.', 'Repetir las mediciones a los **minutos 1, 3 y 5**.'], interpreta: ['**Hipotensión ortostática**: la sistólica cae **≥ 20 mmHg** o la diastólica **≥ 10 mmHg**, o aparecen mareos o lipotimia.', 'El **aumento de la FC ≥ 30 lpm** al pararse es más útil: para pérdidas > 600 mL tiene **97 % de sensibilidad y 96 % de especificidad**.'] },
        { t: 'sec', n: 6 },
        { t: 'cuadro', titulo: 'Gravedad según los parámetros vitales (Argente, cuadro 42-9-1) — pregunta de examen', head: ['Parámetros', '% de volemia perdida', 'Volumen aproximado (clase de Merlín)'], filas: [['Normales', '**0–15 %**', 'hasta ~700 mL'], ['**Ortostatismo** positivo (TAS ↓ > 20 o TAD ↓ > 10)', '**15–20 %**', '700–1000 mL'], ['**Taquicardia en reposo**', '**20–25 %**', '1000–1250 mL'], ['**TAS < 100 mmHg**', '**> 30 %**', '~1500 mL (grave)'], ['**Signos de shock** (hipotensión, FC > 120, oliguria o anuria, deterioro del sensorio)', '**> 40 %** (masiva)', '~2000 mL o más']], marca: 0 },
        { t: 'ojo', text: 'La hematemesis suele implicar **más sangrado** que la melena sola. La **HD baja** suele ser **menos grave**: el **80 %** se detiene sola y requiere menos transfusiones.' },
        { t: 'sec', n: 7 },
        { t: 'paso', titulo: 'Estudios', items: ['**Endoscopia alta** (diagnóstica y terapéutica) en la HD alta; **colonoscopia** en la baja, con el paciente **estable**. Si no aparece el origen: estudio del intestino delgado; si es masiva, **arteriografía**.', 'Laboratorio: **hemograma**, plaquetas, **tiempo de protrombina** y KPTT, glucemia, **urea y creatinina** (la urea sube en la HD alta), **grupo y factor** para transfundir.'] },
        { t: 'sec', n: 8 },
        { t: 'paso', titulo: 'Conducta inicial (clase de Merlín; para orientarse)', items: ['**Internar** siempre. En el inestable, la **estabilización** precede al diagnóstico («reanimación»).', 'La «**triple vía**» de la clase: **sonda nasogástrica** (lavado y aspirado), **vía venosa** para reponer volumen (cristaloides, luego sangre) y **sonda vesical** para medir la **diuresis**.', 'Revertir la anticoagulación; **Glasgow < 8**: asegurar la vía aérea.'] },
      ],
      oral: '«La hemorragia digestiva se divide por el ángulo de Treitz en alta y baja. Se manifiesta como hematemesis, siempre alta; melena, heces negras y fétidas que en general indican sangrado alto; y hematoquecia, sangre roja por el ano, de origen bajo. Lo primero es evaluar la gravedad con los signos vitales: frecuencia cardíaca, presión, ortostatismo, diuresis y estado mental, que la clasifican en clases I a IV; el hematocrito tarda horas en bajar. La alta se debe sobre todo a úlcera péptica, gastritis, várices y Mallory-Weiss, y se estudia con endoscopia en las primeras 24 horas. La baja, a divertículos y angiodisplasia en mayores, hemorroides, fisuras, enfermedad inflamatoria y cáncer, y se estudia con colonoscopia. Siempre hago tacto rectal.»',
      repreguntas: [
        { q: '¿Por qué la melena es negra?', a: 'Las bacterias degradan la hemoglobina durante el tránsito: indica sangrado alto en general.' },
        { q: '¿Por qué el hematocrito inicial no refleja la pérdida?', a: 'Se pierden plasma y glóbulos rojos en igual proporción; baja a las 8–24 h por hemodilución.' },
        { q: '¿Cuál es la causa más frecuente de HDA?', a: 'La úlcera péptica.' },
        { q: '¿Qué datos indican una hemorragia grave?', a: 'FC ≥ 120, PAS < 100, oliguria, confusión, ortostatismo.' },
      ],
      practica: {
        choice: [
          { q: 'Límite entre HD alta y baja:', opciones: ['Píloro', 'Ángulo de Treitz', 'Válvula ileocecal', 'Cardias'], ok: 1, por: 'Hematemesis y melena: alta.' },
          { q: 'Primer paso ante una HD:', opciones: ['Endoscopia', 'Evaluar gravedad (signos vitales)', 'Colonoscopia', 'Biopsia'], ok: 1, por: 'Después localizar.' },
          { q: 'Causa más frecuente de HDA:', opciones: ['Várices', 'Úlcera péptica', 'Mallory-Weiss', 'Cáncer'], ok: 1, por: 'HDB en mayores: divertículos y angiodisplasia.' },
        ],
        desarrollo: [],
      },
      fuentes: 'Instituto Merlín, «Hemorragia digestiva» (PDF y clase grabada) · Apunte de Ortega, pp. 389–392 · Argente-Álvarez, cap. 42-9 (cuadro 42-9-1).',
    },
  ],
  noOlvidar: [
    { q: 'Disfagia orofaríngea vs esofágica', a: 'Al iniciar, con tos y aspiración (neuromuscular) vs después, retroesternal.' },
    { q: 'Obstructiva vs motora', a: 'Sólidos y progresiva (cáncer) vs sólidos y líquidos desde el inicio (acalasia).' },
    { q: 'Vómito vs regurgitación', a: 'Violento con náuseas vs sin esfuerzo.' },
    { q: 'Vómito pilórico', a: 'Alimentos de horas antes; chapoteo en ayunas, peristaltismo visible.' },
    { q: 'Mallory-Weiss', a: 'Desgarro esofagogástrico por vómitos → hematemesis.' },
    { q: 'Úlcera', a: 'H. pylori y AINE. Duodenal: calma con la comida. Complicaciones: hemorragia, perforación (Jobert), estenosis.' },
    { q: 'Gastritis A vs B', a: 'A autoinmune del cuerpo (anemia perniciosa) · B antral por H. pylori.' },
    { q: 'HD', a: 'Treitz. Hematemesis y melena (≥ 50 mL): alta. Hematoquecia: baja (alta si ≥ 1000 mL). Primero la gravedad (signos vitales).' },
    { q: 'Gravedad de la HD (Argente)', a: 'Normal 0–15 % · ortostatismo 15–20 % · taquicardia en reposo 20–25 % · TAS < 100 > 30 % · shock > 40 %.' },
    { q: 'Causas', a: 'HDA: úlcera. HDB: divertículos y angiodisplasia en mayores.' },
  ],
};
