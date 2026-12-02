import type { ApunteUnidad } from './tipos';

const ROCHA = 'Dra. Rocha';
const VEGA = 'Dr. De la Vega';
const ORTEGA = 'Dr. Ortega';

/*
 * Cabeza y cuello — apunte para el oral.
 * Base: Califano cap. 2 «Semiotecnia de cabeza y cuello», Merlín «Historia clínica» p. 8, apunte de Ortega «Tiroides» pp. 323–325;
 * contrastados con Argente cap. 20 (TCS), 22 (Sistema linfático, pp. 195–196) y 25 (Cabeza: ojo rojo, cuadro 25-2).
 */
export const apunte: ApunteUnidad = {
  unidad: 'cabeza-cuello',
  temas: [
    {
      tema: 'ef-cabeza',
      grupo: 'Cabeza',
      titulo: 'Exploración física del cráneo, ojos, oído, nariz y boca',
      porque: [
        'Se examina con los **cuatro métodos** como cualquier región: se mira, se palpa, se percute y se ausculta. La clave es saber **qué buscar** en cada estructura.',
        'Los **puntos dolorosos** de los senos se exploran comparando ambos lados: es positivo si el dolor es **desproporcionado** a la presión.',
      ],
      bloques: [
        { t: 'sec', n: 1, titulo: 'Qué se busca en cada parte' },
        {
          t: 'cuadro',
          titulo: 'Qué se busca en cada parte',
          head: ['Región', 'Inspección', 'Palpación, percusión y auscultación'],
          filas: [
            ['**Cráneo**', 'Forma, tamaño, deformidades, implantación del pelo, alopecias', 'Protrusiones, depresiones, **suturas**, consistencia; percusión (dolor); soplos'],
            ['**Cara**', 'Forma, **simetría**, piel, circulación, **facies**', 'Arteria **temporal**, puntos dolorosos (**senos**, supraorbitario, trigeminales), **articulación temporomandibular**, **parótida**'],
            ['**Ojos**', 'Párpados, **conjuntivas** (palidez, ictericia en la esclerótica), córnea, **pupilas** (2–4 mm, iguales, redondas)', '**Tensión endoocular**; reflejos pupilares; fondo de ojo (II par)'],
            ['**Oído**', 'Forma e implantación del pabellón', '**Punto preauricular** (trago); percusión de la **mastoides**; Weber y Rinne (VIII par)'],
            ['**Nariz**', 'Forma, tamaño, fosas nasales, **aleteo nasal**', 'Puntos de los senos **maxilares y frontales**'],
            ['**Boca**', 'Labios, **lengua**, dientes, mucosa yugal, encías, **amígdalas**, velo del paladar, orofaringe', 'Conductos de **Stenon** y **Wharton** (cálculos), piso de la boca; percusión dentaria'],
          ],
        },
        { t: 'sec', n: 2, titulo: 'Maniobras' },
        {
          t: 'cuadro',
          titulo: 'Maniobras de Califano',
          head: ['Maniobra', 'Cómo', 'Positiva'],
          filas: [
            ['**Punto sinomaxilar**', 'Presionar con un dedo debajo de la órbita, al costado de la nariz, comparando ambos lados', 'Dolor desproporcionado: **sinusitis maxilar**'],
            ['**Punto preauricular**', 'Presionar delante del **trago**', 'Dolor (o llanto en el niño): **otitis**'],
            ['**Tensión endoocular**', 'Ojos cerrados mirando hacia abajo: deprimir el globo con ambos índices', 'Muy duro: **glaucoma**'],
            ['**Conducto de Stenon**', 'Índice dentro de la boca y pulgar afuera, un través de dedo debajo del arco cigomático', 'Cálculo salival (parótida)'],
            ['**Conducto de Wharton**', 'Índice en el piso de la boca y pulgar por fuera', 'Cálculo salival (submaxilar)'],
            ['**Arteria temporal**', 'Pulpejos sobre su trayecto, del preauricular a la región supraorbitaria', 'Dura, dolorosa, sin pulso: arteritis'],
          ],
        },
        { t: 'maniobras', ids: ['boca-orofaringe', 'reflejos-pupilares', 'fondo-de-ojo'] },
        { t: 'maniobras', ids: ['cabeza-ojos-nariz', 'oido-otoscopia'] },
      ],
      oral: '«El examen de la cabeza se hace con inspección, palpación, percusión y auscultación, región por región. En el cráneo miro forma, tamaño y deformidades y palpo las suturas. En la cara evalúo la simetría y la facies, palpo la arteria temporal, la articulación temporomandibular, la parótida y los puntos dolorosos de los senos, comparando ambos lados. En los ojos miro párpados, conjuntivas —palidez en la anemia, ictericia en la esclerótica—, córnea y pupilas, que normalmente miden 2 a 4 milímetros y son iguales; exploro la tensión endoocular y los reflejos pupilares. En el oído, el pabellón, el punto preauricular y la mastoides. En la nariz, la forma, las fosas y el aleteo nasal. Y en la boca, labios, lengua, dientes, mucosas, amígdalas y orofaringe, y palpo los conductos de Stenon y Wharton.»',
      repreguntas: [
        { q: '¿Dónde buscás la ictericia y dónde la palidez en el ojo?', a: 'La ictericia en la esclerótica; la palidez de la anemia en la conjuntiva tarsal (bajando el párpado inferior).' },
        { q: '¿Cómo explorás un seno maxilar?', a: 'Presionando debajo de la órbita, al costado de la nariz, comparando con el otro lado: positivo si el dolor es desproporcionado.' },
        { q: '¿Qué es la anisocoria?', a: 'Pupilas de distinto tamaño.' },
      ],
      practica: {
        choice: [
          { q: 'En la exploración de la cabeza se empieza por:', opciones: ['Auscultación', 'Inspección', 'Percusión', 'Palpación profunda'], ok: 1, por: 'Inspección y palpación son los métodos principales.' },
        ],
        desarrollo: [
          { q: 'Qué evaluás en cráneo, ojos, oído, nariz y boca.', a: 'Ver el cuadro «Qué se busca en cada parte».' },
          { q: 'Maniobras de Califano de la cabeza.', a: 'Ver el cuadro de maniobras.' },
        ],
      },
      fuentes: 'Baré-Califano, cap. 2 · Argente-Álvarez, cap. 25.',
    },
    {
      tema: 'ojo-rojo',
      grupo: 'Cabeza',
      titulo: 'Síndrome de ojo rojo',
      porque: [
        'El rojo es la **dilatación de los vasos** del ojo. Donde está la inyección dice qué tan profundo es el problema: **periférica** (conjuntival) = superficial; **alrededor del iris** (periquerática o ciliar) = profundo.',
        'Lo superficial (conjuntivitis) **no toca la visión ni la pupila**. Lo profundo (iridociclitis, glaucoma) da **dolor, baja de la visión y pupila alterada**: esos son los que no se pueden pasar por alto.',
      ],
      bloques: [
        { t: 'sec', n: 1 },
        { t: 'def', text: 'Enrojecimiento del ojo por dilatación vascular o sangrado; uno de los motivos de consulta más frecuentes. Importa diferenciar lo **leve** (conjuntivitis, hemorragia subconjuntival) de lo **grave** (glaucoma agudo, iridociclitis).' },
        { t: 'sec', n: 6, titulo: 'Diagnóstico diferencial' },
        {
          t: 'cuadro',
          titulo: 'Diagnóstico diferencial',
          head: ['', 'Conjuntivitis', 'Iridociclitis (uveítis anterior)', 'Glaucoma agudo', 'Hemorragia subconjuntival'],
          filas: [
            ['**Dolor**', 'No (ardor, picazón)', 'Moderado', '**Intenso**', 'No'],
            ['**Secreción**', '**Sí** (serosa a mucopurulenta)', 'No', 'No', 'No'],
            ['**Visión**', 'Normal', 'Regular o mala', '**Mala**', 'Normal'],
            ['**Pupila**', 'Normal', '**Miosis**', '**Midriasis**', 'Normal'],
            ['**Inyección**', '**Periférica** (conjuntival)', 'Alrededor del iris', 'Alrededor del iris', 'Mancha roja homogénea, bien delimitada'],
            ['**Otros**', 'Ganglio preauricular (viral)', 'Hipopion (pus en cámara anterior)', '**Náuseas y vómitos**, córnea turbia, ojo duro', 'Asintomática, se reabsorbe sola'],
          ],
          marca: 3,
        },
        { t: 'ojo', text: 'Las dos **graves** son el **glaucoma agudo** (dolor intenso, midriasis, ojo duro, vómitos) y la **iridociclitis** (dolor, miosis): requieren derivación urgente al oftalmólogo.' },
        { t: 'final', docente: ORTEGA, q: 'Síndrome del ojo rojo.', a: 'Definición (enrojecimiento por dilatación vascular o sangrado) → diferenciar lo **leve** (**conjuntivitis**: inyección periférica, sin dolor ni baja de visión, con secreción; **hemorragia subconjuntival**) de lo **grave** (**iridociclitis** y **glaucoma agudo**: inyección **periquerática**, **dolor**, **baja de la visión** y **pupila alterada** — miosis en la iridociclitis, midriasis, ojo duro, náuseas y vómitos en el glaucoma). Ver el cuadro del diagnóstico diferencial.' },
      ],
      oral: '«El síndrome de ojo rojo es el enrojecimiento del ojo por dilatación vascular o sangrado. Lo importante es diferenciar lo leve de lo grave. La conjuntivitis da inyección periférica, con secreción y ardor, sin dolor, con visión y pupila normales. La hemorragia subconjuntival es una mancha roja bien delimitada, asintomática. En cambio, la iridociclitis da dolor moderado, inyección alrededor del iris, baja de la visión y miosis; y el glaucoma agudo da dolor intenso, visión mala, midriasis, ojo duro a la palpación y náuseas y vómitos. Inyección periférica indica un proceso superficial; alrededor del iris, uno profundo.»',
      repreguntas: [
        { q: '¿Qué te hace pensar que un ojo rojo es grave?', a: 'Dolor intenso, baja de la visión, pupila alterada (miosis o midriasis) e inyección alrededor del iris.' },
      ],
      practica: {
        choice: [
          { q: 'Signo de alarma en un ojo rojo:', opciones: ['Secreción', 'Baja de la visión y dolor', 'Picazón', 'Inyección periférica'], ok: 1, por: 'Orientan a iridociclitis o glaucoma agudo.' },
          { q: 'Inyección periquerática:', opciones: ['Conjuntivitis', 'Proceso profundo (iridociclitis, glaucoma)', 'Hemorragia subconjuntival', 'Normal'], ok: 1, por: 'La periférica es superficial.' },
        ],
        desarrollo: [
          { q: 'Diagnóstico diferencial del ojo rojo.', a: 'Conjuntivitis, iridociclitis, glaucoma agudo, hemorragia subconjuntival (cuadro).' },
        ],
      },
      fuentes: 'Argente-Álvarez, cap. 25 (cuadro 25-2).',
    },
    {
      tema: 'ef-tcs-ganglios',
      grupo: 'Ganglios y tejido celular subcutáneo',
      titulo: 'Exploración del tejido celular subcutáneo y los ganglios linfáticos',
      porque: [
        'El **TCS** es la grasa debajo de la piel: aísla, es reserva de energía y deja que la piel se deslice. Se altera su **cantidad** (obesidad, caquexia), se **llena de líquido** (edema), de **aire** (enfisema) o aparecen **nódulos**.',
        'Un ganglio normal es chico, blando, móvil e indoloro. Si está **duro, fijo y grande** el proceso **rompió la cápsula**: pensar en **neoplasia**. Si está **doloroso**, se distendió rápido la cápsula: pensar en **infección**.',
      ],
      bloques: [
        { t: 'sec', n: 1, titulo: 'Tejido celular subcutáneo' },
        {
          t: 'paso',
          titulo: 'Tejido celular subcutáneo',
          items: [
            'Se explora con **inspección y palpación**: **trofismo y distribución** (obesidad, adelgazamiento, caquexia; giba dorsal del Cushing), **signos de inflamación** (celulitis), **edema** (Godet), **nódulos** (lipoma, eritema nudoso: nódulos rojos, calientes y dolorosos en la cara anterior de las piernas) y **enfisema subcutáneo**.',
            '**Enfisema subcutáneo**: aire en el TCS; a la palpación da **crepitación** (como pisar nieve). Por herida, **neumotórax** o gangrena gaseosa.',
          ],
        },
        { t: 'sec', n: 2, titulo: 'Grupos ganglionares y técnica' },
        {
          t: 'paso',
          titulo: 'Grupos ganglionares',
          text: 'Cabeza y cuello: **occipitales, pre y retroauriculares, submentonianos, submaxilares, cadena yugular (anterior) y espinal (posterior), supraclaviculares** · **axilares** · **epitrocleares** · **inguinales**.',
        },
        {
          t: 'paso',
          titulo: 'Técnica',
          items: [
            'Paciente **sentado**; el examinador por **detrás** (o adelante). Pulpejos de índice, medio y anular, con **presión suave** y **movimientos circulares**.',
            'Con una mano se **flexiona la cabeza** hacia el lado que se palpa para relajar los músculos.',
            '**Valsalva** ayuda a palpar los supraclaviculares. Los **epitrocleares palpables** suelen ser patológicos.',
          ],
        },
        { t: 'sec', n: 3, titulo: 'Caracteres semiológicos' },
        {
          t: 'cuadro',
          titulo: 'Caracteres semiológicos',
          head: ['', 'Normal', 'Patológico'],
          filas: [
            ['**Tamaño y forma**', 'Ovoides, **0,5–1 cm** (inguinales hasta 2 cm)', '**> 2 cm**, redondos; masa > 10 cm'],
            ['**Consistencia**', '**Blanda, elástica**', '**Pétrea** (metástasis) · **firme, «goma de borrar»** (linfoma)'],
            ['**Sensibilidad**', 'Indoloros', '**Dolorosos**: infección (o crecimiento rápido)'],
            ['**Movilidad**', '**Móviles**', '**Adheridos** entre sí, a la piel o a planos profundos: neoplasia'],
            ['**Piel**', 'Normal', 'Roja, edema, supuración, fístula'],
          ],
        },
        { t: 'ojo', text: 'Siempre buscar también **hígado y bazo**: adenopatías + **esplenomegalia** orientan a mononucleosis, linfoma o leucemia. El **ganglio de Virchow** (supraclavicular izquierdo) sugiere un cáncer abdominal.' },
        { t: 'maniobras', ids: ['ganglios-supraclaviculares'] },
        { t: 'sec', n: 4, titulo: 'Para la Dra. Rocha y los finales' },
        {
          t: 'cuadro',
          titulo: 'Todos los ganglios (Ortega pp. 54–56) — pregunta de la Dra. Rocha',
          head: ['Grupo', 'Dónde', 'Qué drenan'],
          filas: [
            ['**Occipitales**', 'Entre la protuberancia occipital externa y la mastoides', 'Cuero cabelludo'],
            ['**Mastoideos** (retroauriculares)', 'Detrás de la oreja, sobre la mastoides', 'Pabellón, CAE, región temporal'],
            ['**Preauriculares**', 'Delante del trago', 'Párpados y conjuntivas, región temporal, CAE'],
            ['**Submaxilares**', 'Debajo del maxilar inferior', 'Lengua, glándula submaxilar, labios, mucosa yugal, encías'],
            ['**Submentonianos**', 'Debajo de la unión de los maxilares', 'Labio inferior, piso de la boca, punta de la lengua'],
            ['**Cervicales anteriores** (yugulares)', 'Borde anterior del ECM', '2/3 posteriores de la lengua, amígdalas, parótida, laringe, tiroides'],
            ['**Cervicales posteriores**', 'Borde posterior del ECM, delante del trapecio', 'Cuero cabelludo, MMSS, región pectoral'],
            ['**Cervicales profundos**', 'Debajo del ECM, siguiendo la yugular interna', '—'],
            ['**Supraclaviculares**', 'Detrás de la inserción clavicular del ECM', 'Cabeza, MMSS, tórax, mama, **cavidades torácica y abdominal** (izquierdo: **Virchow**)'],
            ['**Epitrocleares**', 'Sobre el epicóndilo, entre bíceps y tríceps', 'Mitad cubital del antebrazo y mano; **si se palpan, suelen ser patológicos**'],
            ['**Axilares**', 'Entre pectorales, parrilla costal, subescapular, dorsal ancho y brazo', 'MMSS, pared torácica, **mama**'],
            ['**Inguinales**', 'Horizontales (ligamento inguinal) y verticales (safena)', 'MMII, pared abdominal, genitales externos, periné, glúteo, ano'],
            ['*Profundos*', 'Hiliares, mediastínicos, intraabdominales, retroperitoneales, pelvianos', 'No evaluables al examen (imágenes)'],
          ],
        },
        {
          t: 'cuadro',
          titulo: 'Ganglio neoplásico vs inflamatorio — pregunta de la Dra. Rocha',
          head: ['', 'Inflamatorio / infeccioso', 'Neoplásico'],
          filas: [
            ['Edad', 'Jóvenes (**60 %** de las adenomegalias son infecciosas o reactivas)', 'Más frecuente desde los **40–50 años**'],
            ['Instalación', 'Rápida', 'Progresiva'],
            ['Sensibilidad', '**Doloroso**', '**Indoloro**'],
            ['Consistencia', 'Blanda o firme, elástica', '**Pétrea** (metástasis) · **gomosa**, «goma de borrar» (linfoma)'],
            ['Movilidad', '**Móvil**', '**Adherido** entre sí, a la piel o a planos profundos'],
            ['Piel', 'Roja, caliente; puede supurar (fístula)', 'Normal o infiltrada'],
            ['Contexto', 'Foco infeccioso en el territorio que drena; fiebre', 'Pérdida de peso, sudoración nocturna, tumor primario; **Virchow**'],
          ],
        },
        { t: 'final', docente: ROCHA, q: 'Diferencia entre ganglio neoplásico e inflamatorio. Nombrar todos los ganglios.', a: 'Empezar por los **caracteres semiológicos** (tamaño, forma, consistencia, sensibilidad, movilidad, piel) y el cuadro: el **inflamatorio** es doloroso, de instalación rápida, blando o elástico y móvil, con piel roja y un foco en su territorio; el **neoplásico** es **indoloro**, **duro o pétreo** (metástasis) o **gomoso** (linfoma) y **adherido**. Después recorrer los grupos **de arriba abajo**: occipitales, mastoideos, preauriculares, submaxilares, submentonianos, cervicales anteriores y posteriores, supraclaviculares, epitrocleares, axilares e inguinales (y los profundos, que no se palpan).' },
        { t: 'final', docente: ORTEGA, q: 'Ganglio de Virchow.', a: 'Ganglio **supraclavicular izquierdo** agrandado (**signo de Troisier**): **metástasis de un adenocarcinoma** intraabdominal o pelviano (**gástrico**, gastrointestinal, ovario). Se explica porque el **conducto torácico**, que drena la linfa del abdomen, desemboca en la **vena innominada** en la región supraclavicular izquierda (Ortega). Se busca con el paciente sentado, examinador detrás, y **Valsalva** para hacerlo más accesible.' },
        { t: 'final', docente: VEGA, q: 'Poliadenopatía.', a: 'Adenomegalias en **varias regiones** ganglionares (generalizada), a diferencia de la localizada, que orienta a un problema de su territorio de drenaje. Un ganglio crece por (Ortega): **proliferación linfocitaria reactiva**, **infiltración inflamatoria** (infecciones), **proliferación neoplásica** de linfocitos o macrófagos (**linfomas**, leucemias), **metástasis** o **depósito** (enfermedades de depósito). Causas de poliadenopatía: **mononucleosis** y otras virosis (hepatitis viral, HIV), **linfomas** Hodgkin y no Hodgkin, leucemias, **LES**, TBC. Siempre buscar **hígado y bazo**. Diferenciar de lo que **simula** un ganglio: glándulas salivales, quistes tiroglosos o branquiales, hioides, bocio nodular, lipomas, hernia crural, cola de Spence.' },
      ],
      oral: '«El tejido celular subcutáneo se explora con inspección y palpación: su trofismo y distribución, signos de inflamación, edema con la fóvea, nódulos y enfisema subcutáneo, que da crepitación. Los ganglios se palpan con el paciente sentado y el examinador por detrás, con los pulpejos y movimientos circulares, recorriendo los grupos: occipitales, pre y retroauriculares, submentonianos, submaxilares, cadenas yugular y espinal, supraclaviculares, axilares, epitrocleares e inguinales. De cada uno describo tamaño, consistencia, sensibilidad, movilidad y la piel. El ganglio normal mide 0,5 a 1 centímetro, es blando, indoloro y móvil. Un ganglio doloroso sugiere infección; duro, pétreo y adherido, neoplasia.»',
      repreguntas: [
        { q: '¿Qué sugiere un ganglio duro, adherido e indoloro?', a: 'Metástasis: el proceso superó la cápsula del ganglio.' },
        { q: '¿Qué es el ganglio de Virchow?', a: 'Un ganglio supraclavicular izquierdo agrandado, que sugiere una neoplasia abdominal (gástrica).' },
        { q: '¿Cómo reconocés un enfisema subcutáneo?', a: 'A la palpación crepita, como pisar nieve: aire en el TCS (neumotórax, trauma, gangrena gaseosa).' },
      ],
      practica: {
        choice: [
          { q: 'Ganglio de Virchow:', opciones: ['Axilar derecho', 'Supraclavicular izquierdo', 'Epitroclear', 'Preauricular'], ok: 1, por: 'Por la desembocadura del conducto torácico.' },
          { q: 'Ganglio pétreo, indoloro y adherido:', opciones: ['Reactivo', 'Metástasis', 'Infección aguda', 'Normal'], ok: 1, por: 'El linfoma es gomoso.' },
          { q: 'Ganglios que, si se palpan, suelen ser patológicos:', opciones: ['Inguinales', 'Epitrocleares', 'Submaxilares', 'Cervicales'], ok: 1, por: 'Los inguinales normales pueden medir hasta 2 cm.' },
          { q: 'Los preauriculares drenan:', opciones: ['Lengua', 'Párpados y conjuntivas', 'Mama', 'Miembro inferior'], ok: 1, por: 'Conjuntivitis: adenopatía preauricular.' },
        ],
        desarrollo: [
          { q: 'Nombrá todos los grupos ganglionares y su territorio.', a: 'Ver el cuadro de Ortega.' },
          { q: 'Técnica de palpación de los ganglios del cuello.', a: 'Sentado, detrás, pulpejos, movimientos circulares, flexión de la cabeza, Valsalva.' },
          { q: 'Ganglio neoplásico vs inflamatorio.', a: 'Dolor, consistencia, movilidad, edad, contexto.' },
          { q: 'Poliadenopatía: causas y conducta.', a: 'Reactivas, infecciosas, linfomas, LES; buscar hígado y bazo.' },
        ],
      },
      fuentes: 'Argente-Álvarez, cap. 20 y cap. 22 (pp. 195–196) · Baré-Califano, cap. 2 · Instituto Merlín, «Historia clínica» p. 8.',
    },
    {
      tema: 'ef-cuello-tiroides',
      grupo: 'Cuello y tiroides',
      titulo: 'Exploración física del cuello y la glándula tiroides',
      porque: [
        'La tiroides **asciende al tragar** porque está unida a la laringe: por eso se palpa **haciendo tragar** al paciente, y así se distingue de otras masas del cuello.',
        'Normalmente **no se ve ni se palpa** con claridad. Si se agranda es un **bocio** (difuso o nodular); su consistencia orienta a la causa.',
      ],
      bloques: [
        { t: 'sec', n: 1, titulo: 'Cuello' },
        {
          t: 'paso',
          titulo: 'Cuello: qué se evalúa',
          items: [
            '**Inspección**: forma, simetría, movimientos, **latidos arteriales** y **pulso venoso** (ingurgitación yugular), tráquea en la línea media, masas.',
            '**Palpación**: ganglios, glándulas salivales, **tiroides**, tráquea, **carótidas** (una por vez, comparando), hueco supraesternal.',
            '**Auscultación**: **carótidas** (soplos), tiroides, hueco supraesternal.',
          ],
        },
        { t: 'sec', n: 2, titulo: 'Tiroides: técnica' },
        {
          t: 'cuadro',
          titulo: 'Tiroides: cómo se explora',
          head: ['Paso', 'Cómo', 'Qué busco'],
          filas: [
            ['**Inspección**', 'Sentado, cuello en leve **hiperextensión**, médico adelante; **hacerle tragar**', 'Bocio, asimetría, nódulos; ingurgitación al levantar los brazos (**signo de Pemberton**: bocio que ocupa el estrecho torácico)'],
            ['**Palpación posterior** (De Quervain)', 'Médico **por detrás**: pulgares en la nuca, dedos sobre los lóbulos; **hacer tragar** (sorbos de agua)', 'Forma, **tamaño**, **consistencia**, superficie, **movilidad**, dolor'],
            ['**Palpación anterior** (Lahey, Crile)', 'Por **delante**: se desplaza la tráquea con una mano y se palpa el lóbulo con la otra', 'Cada lóbulo por separado'],
            ['**Auscultación**', 'Campana sobre los lóbulos', '**Soplo** y frémito: hiperfunción (**Graves-Basedow**)'],
          ],
        },
        { t: 'sec', n: 3, titulo: 'Tiroides: qué describo' },
        {
          t: 'cuadro',
          titulo: 'Consistencia de la tiroides',
          head: ['Consistencia', 'Pensar en'],
          filas: [
            ['Blanda, elástica', 'Normal; bocio simple, Graves'],
            ['Semidura', 'Nodular; Hashimoto'],
            ['Muy dura o **pétrea**', '**Cáncer**, tiroiditis de Riedel'],
            ['**Dolorosa**', 'Tiroiditis aguda o subaguda; hemorragia de un nódulo'],
          ],
        },
        { t: 'ojo', text: 'Lo que **asciende al tragar** es tiroides (o un nódulo del **conducto tirogloso**, en la línea media, a veces en la región submandibular). Un ganglio no se mueve con la deglución.' },
        { t: 'maniobras', ids: ['cuello-carotidas', 'tiroides-palpacion'] },
        { t: 'sec', n: 4, titulo: 'Facies tiroideas y preguntas de final' },
        {
          t: 'cuadro',
          titulo: 'Facies: hipertiroidismo vs hipotiroidismo (Ortega) — pregunta de la Dra. Rocha',
          head: ['', 'Hipertiroidismo', 'Hipotiroidismo (mixedematosa)'],
          filas: [
            ['Cara', '**Enrojecida**, piel húmeda, caliente y rubicunda, **sudoración**', 'Infiltrada (mucopolisacáridos), **piel seca, gruesa, fría y pálida**'],
            ['Ojos', '**Exoftalmia**, retracción del párpado superior, lagoftalmía, falta de parpadeo y de convergencia, temblor palpebral', '**Ojos chicos y hundidos**, edema palpebral'],
            ['Pelo y cejas', 'Pelo **fino**, alopecia', 'Pelo **grueso y quebradizo**; **signo de Levi**: caída del **tercio externo de la ceja**'],
            ['Nariz, labios, lengua', 'Nariz afilada', 'Nariz ancha, **labios gruesos**, **seudomacroglosia**'],
            ['Expresión', 'Mirada brillante, inquieta', '**Lentitud** intelectual, expresión apática'],
            ['Cuello', 'Delgado, latidos arteriales, **bocio** (soplo y frémito en Graves)', '**Bocio**'],
          ],
        },
        { t: 'final', docente: ROCHA, q: 'Tiroides: cómo palparla. ¿Cómo diferenciás un hipertiroideo de un hipotiroideo por la facies?', a: '**Inspección** con el cuello en leve hiperextensión, **haciendo tragar**. **Palpación** con el paciente **sentado**, haciéndolo tragar: **anterior** (Lahey, Crile) o **posterior** (De Quervain); evaluar tamaño, forma, consistencia, superficie, movilidad, sensibilidad y **craqueo traqueal**. **Auscultación**: soplo en el Graves. **Facies**: cuadro (hiper: enrojecida, húmeda, exoftalmia; hipo: mixedematosa, piel seca y fría, signo de Levi, macroglosia).' },
        { t: 'final', docente: ORTEGA, q: 'Maniobras de Lahey, Crile y De Quervain.', a: 'Según la lista de preguntas de Ortega y su apunte (p. 324): **Lahey** — abordaje **anterior**: con **una mano** se fija o desplaza la glándula y con la **otra** se palpa el lóbulo. **Crile** — abordaje **anterior**: con una mano se **desplaza la tráquea** hacia el lado opuesto y se palpa el lóbulo con la otra. **De Quervain** — abordaje **posterior**: el examinador detrás del paciente palpa **con las dos manos** (pulgares en la nuca, dedos sobre los lóbulos), haciendo tragar. *El apunte de Ortega solo nombra el abordaje de cada una; la técnica detallada sale de la lista de preguntas y de Califano.*' },
        { t: 'final', docente: VEGA, q: 'Describir las maniobras de cervical y tiroides.', a: '**Cuello**: inspección (forma, simetría, latidos, ingurgitación yugular, tráquea), palpación de **ganglios** (sentado, examinador detrás, pulpejos, flexión de la cabeza hacia el lado explorado, Valsalva para los supraclaviculares), glándulas salivales, **tráquea** y **carótidas de a una**; auscultación de carótidas. **Tiroides**: Lahey, Crile y De Quervain haciendo tragar; auscultación (soplo).' },
      ],
      oral: '«En el cuello evalúo por inspección forma, simetría, latidos arteriales, el pulso venoso y la posición de la tráquea; palpo ganglios, glándulas salivales, tiroides, tráquea y las carótidas de a una, y ausculto las carótidas. La tiroides se inspecciona con el cuello en leve hiperextensión pidiéndole que trague, porque asciende con la deglución. Para palparla me ubico por detrás, maniobra de De Quervain, con los pulgares en la nuca y los dedos sobre los lóbulos, y le hago tragar; o por delante, con las maniobras de Lahey o Crile, desplazando la tráquea para palpar cada lóbulo. Describo forma, tamaño, consistencia, superficie, movilidad y dolor, y ausculto buscando soplos, que indican hiperfunción como en el Graves-Basedow.»',
      repreguntas: [
        { q: '¿Por qué hacés tragar al paciente?', a: 'Porque la tiroides está unida a la laringe y asciende con la deglución: así se la identifica y se la diferencia de otras masas.' },
        { q: '¿Qué es el signo de Pemberton?', a: 'Ingurgitación yugular y congestión facial al levantar ambos brazos, por un bocio que ocupa el estrecho superior del tórax.' },
        { q: '¿Qué significa un soplo tiroideo?', a: 'Aumento del flujo sanguíneo por hiperfunción, como en la enfermedad de Graves-Basedow.' },
      ],
      practica: {
        choice: [
          { q: 'Maniobra posterior de la tiroides:', opciones: ['Lahey', 'Crile', 'De Quervain', 'Pemberton'], ok: 2, por: 'Lahey y Crile son anteriores.' },
          { q: 'Signo de Levi:', opciones: ['Exoftalmia', 'Caída del tercio externo de la ceja', 'Temblor palpebral', 'Retracción palpebral'], ok: 1, por: 'Hipotiroidismo (facies mixedematosa).' },
          { q: 'Soplo tiroideo:', opciones: ['Hipotiroidismo', 'Graves-Basedow', 'Cáncer', 'Normal'], ok: 1, por: 'Hiperflujo por hiperfunción.' },
          { q: 'Masa cervical que asciende al tragar:', opciones: ['Ganglio', 'Tiroides o quiste tirogloso', 'Lipoma', 'Glándula submaxilar'], ok: 1, por: 'Unida a la laringe.' },
        ],
        desarrollo: [
          { q: 'Explicá la exploración completa de la tiroides.', a: 'Inspección, palpación anterior y posterior tragando, auscultación.' },
          { q: 'Facies hipertiroidea vs hipotiroidea.', a: 'Ver el cuadro.' },
          { q: 'Lahey, Crile y De Quervain.', a: 'Anteriores (fijar/desplazar tráquea) y posterior con dos manos.' },
        ],
      },
      fuentes: 'Apunte de Ortega, «Tiroides» pp. 323–325 · Baré-Califano, cap. 2 (fig. 2-11).',
    },
  ],
  noOlvidar: [
    { q: 'Pupilas normales', a: '2–4 mm, centradas, redondas, iguales; reaccionan a la luz y a la acomodación.' },
    { q: 'Ictericia y palidez en el ojo', a: 'Ictericia: esclerótica. Palidez: conjuntiva tarsal.' },
    { q: 'Ojo rojo grave', a: 'Glaucoma agudo (dolor intenso, midriasis, ojo duro, vómitos) e iridociclitis (dolor, miosis).' },
    { q: 'Inyección periférica vs periquerática', a: 'Periférica (conjuntival): superficial. Alrededor del iris: profundo.' },
    { q: 'Ganglio normal', a: '0,5–1 cm, blando, indoloro, móvil.' },
    { q: 'Ganglio neoplásico', a: 'Duro o pétreo, adherido, indoloro, > 2 cm.' },
    { q: 'Ganglio de Virchow', a: 'Supraclavicular izquierdo: neoplasia abdominal.' },
    { q: 'Enfisema subcutáneo', a: 'Crepitación a la palpación: aire en el TCS.' },
    { q: 'Tiroides', a: 'Asciende al tragar. De Quervain (posterior), Lahey y Crile (anterior). Pemberton. Soplo = hiperfunción.' },
    { q: 'Tiroides pétrea', a: 'Cáncer o tiroiditis de Riedel.' },
  ],
};
