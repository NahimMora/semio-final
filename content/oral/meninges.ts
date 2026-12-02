import type { ApunteUnidad } from './tipos';

const VEGA = 'Dr. De la Vega';

/*
 * Síndrome meníngeo, HTE, LCR y cefaleas — apunte para el oral.
 * Base: apunte de Ortega («Síndrome de hipertensión endocraneana» pp. 498–501, «Síndrome meníngeo» pp. 502–503)
 * y clases de Ortega (Síndromes del SN 5–7, repaso del 26/10, MC neurología 1–2), con Merlín
 * («Semiología del sistema nervioso»: signos de alarma de las cefaleas).
 */
export const apunte: ApunteUnidad = {
  unidad: 'meninges',
  temas: [
    {
      tema: 'sx-meningeo',
      grupo: 'Síndrome meníngeo y LCR',
      titulo: 'Síndrome meníngeo',
      porque: [
        'Las meninges inflamadas **duelen al estirarse**. Flexionar la nuca o la pierna estira las raíces y las meninges: el paciente se **defiende contrayendo** los músculos (rigidez de nuca) o **flexionando las rodillas** para aflojarlas (Kernig, Brudzinski).',
      ],
      bloques: [
        { t: 'sec', n: 1 },
        { t: 'def', text: 'Trastorno **irritativo de las leptomeninges** y del tejido nervioso vecino (por eso, en sentido amplio, síndrome **meningoencefalítico**). Tiene tres componentes (Argente): un **síndrome de hipertensión endocraneana** de intensidad variable, **alteraciones del LCR** y manifestaciones por **irritación o compresión** de estructuras nerviosas.' },
        { t: 'sec', n: 2 },
        { t: 'cuadro', titulo: 'Causas (Argente)', head: ['Grupo', 'Causas'], filas: [['**Inflamatorias** (las más frecuentes: **virales y bacterianas**)', 'Bacterias: ***S. pneumoniae*** (el principal según Merlín), ***N. meningitidis***, *H. influenzae* (Merlín), *Listeria*, micobacterias, espiroquetas · virus: enterovirus, herpes · hongos: *Cryptococcus* · parásitos: toxoplasma, cisticerco'], ['**No inflamatorias**', '**Hemorrágicas** (hipertensión, **aneurismas**, diátesis, trauma) y **neoplásicas** (carcinomatosis meníngea)']] },
        { t: 'cuadro', titulo: 'Meningitis, meningismo y reacción meníngea', head: ['', 'Clínica', 'LCR'], filas: [['**Meningitis**', 'Sí', '**Alterado**'], ['**Meningismo**', 'Sí (leve: contraste o fármacos intratecales, golpe de calor)', '**Normal**'], ['**Reacción meníngea**', 'No', '**Alterado** (procesos vecinos: absceso, mastoiditis, sinusitis)']] },
        { t: 'sec', n: 3 },
        { t: 'paso', titulo: 'Por qué aparecen los signos', items: ['Las meninges inflamadas **duelen al estirarse**: flexionar la nuca o elevar la pierna las estira y el paciente se defiende **contrayendo** (rigidez) o **flexionando las rodillas** para aflojarlas (Kernig, Brudzinski).', 'Las bacterias **capsuladas** (neumococo, meningococo, *H. influenzae*) suelen llegar desde una **infección respiratoria** previa (Merlín: ~75 % la tuvo).', 'Las contracturas **descienden** de la nuca al dorso, los miembros inferiores y por último el **abdomen**: si toma el abdomen, el cuadro es **grave** (Merlín).'] },
        { t: 'sec', n: 4 },
        { t: 'paso', titulo: 'Síntomas', items: ['Comienzo **brusco** con **fiebre** alta, malestar, escalofríos.', '**Cefalea** muy intensa (a veces con **grito meníngeo**), generalizada, a predominio frontooccipital, que empeora con lo mismo que la HTE; **fotofobia** y **sonofobia** (algoacusia).', '**Vómitos** en chorro; raquialgias (dolor dorsal por las contracturas).', 'Si hay compromiso encefálico: somnolencia, delirio, **convulsiones**, déficit focal o de pares (III, IV, VI, VII) hasta en el **25 %**, coma.'] },
        { t: 'ojo', text: 'Tríada: **Argente** dice **fiebre, rigidez de nuca y deterioro del sensorio**; Merlín la da como **fiebre, cefalea y rigidez de nuca** (algunos docentes cambian la rigidez por vómito en chorro). Solo el **44 %** tiene el cuadro típico, pero el **95 %** tiene al menos **dos** de: fiebre, rigidez de nuca, cefalea y deterioro del sensorio.' },
        { t: 'sec', n: 5 },
        { t: 'cuadro', titulo: 'Contracturas (Argente; Merlín pide decirlas en este orden)', head: ['Signo', 'Qué se ve'], filas: [['**Rigidez de nuca**', 'No puede tocar el pecho con el mentón sin **abrir la boca** (**signo de Lewinsohn**); la flexión pasiva duele. Extrema: **opistótonos**'], ['**Rigidez del raquis**', 'Se sienta rígido apoyándose en las manos por detrás (**signo del trípode**); se lo puede levantar «en bloque» tomándolo de la nuca'], ['**Miembros inferiores**', 'Flexión de los muslos + decúbito lateral = **actitud en gatillo de fusil**'], ['**Pared abdominal**', '**Vientre en batea** (retraído, contraído, sin dolor a la palpación)'], ['Cara (raro)', 'Trismus, risa sardónica']] },
        { t: 'cuadro', titulo: 'Signos de irritación meníngea (Argente)', head: ['Signo', 'Cómo', 'Positivo'], filas: [['**Kernig 1**', 'Decúbito dorsal; un brazo bajo la espalda lo **sienta pasivamente** mientras la otra mano **sostiene las rodillas**', '**Flexiona las rodillas** pese a la presión'], ['**Kernig 2**', 'Decúbito dorsal; **elevar un miembro inferior extendido** tomándolo del talón', 'A cierta altura **flexiona la rodilla**'], ['**Brudzinski 1** (nuca)', 'Una mano en la nuca y otra en el pecho; **flexionar la cabeza** con decisión', '**Flexión simultánea de las rodillas**; si además se **dilatan las pupilas**: **signo de Flatau**'], ['**Brudzinski 2** (contralateral)', 'Flexionar una pierna sobre el muslo y el muslo sobre la pelvis', 'El **otro miembro imita** la flexión']] },
        { t: 'maniobras', ids: ['rigidez-nuca', 'kernig-brudzinski'] },
        { t: 'paso', titulo: 'Otros hallazgos', items: ['**Hiperestesia** cutánea y muscular.', 'Trastornos **cardiorrespiratorios**: **bradicardia**, ritmos como **Cheyne-Stokes**.', 'Signos oculares: ptosis, estrabismo, diplopía, midriasis.', 'El **edema de papila es raro**: si aparece, pensar en **absceso** cerebral o empiema subdural.'] },
        { t: 'sec', n: 6, titulo: 'Formas particulares' },
        { t: 'paso', titulo: 'Según la edad (Argente)', items: ['**Niños**: pocos signos meníngeos; predominan **convulsiones y vómitos**.', '**Ancianos** o consumidos: **obnubilación**, poca fiebre, sin gran cefalea ni rigidez (y la rigidez pierde valor por la artrosis cervical).'] },
        { t: 'sec', n: 7 },
        { t: 'paso', titulo: 'Diagnóstico', items: ['Es una **urgencia**: ante sospecha de meningitis bacteriana, **punción lumbar en los primeros 30 minutos** y tratamiento empírico inmediato (Argente).', 'Si hay **signos de foco**: tratamiento empírico, **TC** primero y después la punción si no hay masa.', 'El **LCR** es el estudio más útil (ver «Examen del LCR»). En la historia, preguntar por las **vacunas** (neumococo, *H. influenzae*, meningococo) (Merlín).'] },
        { t: 'ojo', text: 'Ortega: «Siempre pregunto: ¿cuál es la diferencia entre meningitis, meningismo y reacción meníngea?», y las maniobras de **Kernig y Brudzinski** «como el Padre Nuestro». Merlín: hay que decir **posición del paciente, dónde me pongo, qué hago y cuándo es positivo**.' },
        { t: 'final', docente: VEGA, q: 'Signos meníngeos.', a: 'Contexto: **síndrome meníngeo** (irritación de las meninges: infección, hemorragia subaracnoidea, tumores). **Contracturas**: **rigidez de nuca**, signo del **trípode**, actitud en **gatillo de fusil**. **Signos de irritación**: **Kernig** (Argente, dos variantes: al **sentarlo** pasivamente flexiona las rodillas pese a la presión de la mano; o al **elevar el miembro extendido** por el talón, a cierta altura se **flexiona la rodilla**) y **Brudzinski** (al flexionar la nuca, flexiona las rodillas). Cerrar con meningitis vs meningismo vs reacción meníngea (según clínica y LCR).' },
      ],
      oral: '«El síndrome meníngeo es el conjunto de signos y síntomas por irritación de las meninges, por infección, hemorragia subaracnoidea o tumores. Se manifiesta con cefalea intensa con fotofobia, vómitos y, si es infeccioso, fiebre; la tríada de la meningitis en el adulto es fiebre, rigidez de nuca y cefalea. Al examen hay contracturas —rigidez de nuca, trípode, actitud en gatillo de fusil— y signos de irritación meníngea: Kernig, el paciente flexiona las rodillas al sentarlo, y Brudzinski, flexiona las rodillas al flexionarle la nuca. La meningitis tiene clínica y LCR alterado; el meningismo, clínica con LCR normal; y la reacción meníngea, LCR alterado sin clínica.»',
      repreguntas: [
        { q: '¿Qué diferencia meningismo de meningitis?', a: 'El meningismo tiene la clínica pero el LCR es normal.' },
        { q: '¿Cómo se explora el Brudzinski?', a: 'Flexionando la nuca: es positivo si flexiona las rodillas.' },
      ],
      practica: {
        choice: [
          { q: 'Brudzinski:', opciones: ['Flexión de rodillas al flexionar la nuca', 'Dolor al elevar la pierna extendida', 'Rigidez en rueda dentada', 'Babinski bilateral'], ok: 0, por: 'Kernig: flexiona las rodillas al sentarlo.' },
          { q: 'Meningismo:', opciones: ['Clínica con LCR alterado', 'Clínica meníngea con LCR normal', 'LCR alterado sin clínica', 'Hemorragia subaracnoidea'], ok: 1, por: 'La reacción meníngea es LCR alterado sin clínica.' },
          { q: 'Tríada de la meningitis del adulto:', opciones: ['Fiebre, rigidez de nuca, cefalea', 'Fiebre, convulsiones, coma', 'Cefalea, vómitos, papiledema', 'Fiebre, rash, artritis'], ok: 0, por: 'Cefalea, vómitos y papiledema: hipertensión endocraneana.' },
        ],
        desarrollo: [],
      },
      fuentes: 'Apunte de Ortega, pp. 502–503 · Clases de Ortega, repaso del 26/10 (32:15) y Síndromes del SN 6 (33:28) · Instituto Merlín, clases grabadas «Nervioso» partes 2 y 3 · Argente-Álvarez, cap. 66-2.',
    },
    {
      tema: 'hte',
      grupo: 'Hipertensión endocraneana',
      titulo: 'Hipertensión endocraneana',
      porque: [
        'El cráneo es una **caja rígida** con tres contenidos: **cerebro (80 %), sangre (10 %) y LCR (10 %)** (Monro-Kellie). Si uno crece (tumor, hemorragia, edema), los otros deben achicarse; cuando ya no pueden, **sube la presión**.',
        'La presión se transmite a la **vaina del nervio óptico** (edema de papila) y estira el **VI par**, que tiene un recorrido largo (diplopía). Si sigue subiendo, el cerebro **se hernia**.',
      ],
      bloques: [
        { t: 'sec', n: 1 },
        { t: 'def', text: 'Conjunto de síntomas y signos por el **aumento de la presión del LCR dentro del cráneo** (Argente). Ortega da la cifra: presión intracraneal **> 15 mmHg** (20 cm H2O; normal 5–15).' },
        { t: 'sec', n: 2 },
        { t: 'cuadro', titulo: 'Causas (Argente; la clase de Merlín sigue el mismo esquema)', head: ['Grupo', 'Ejemplos'], filas: [['**Lesiones expansivas** de crecimiento rápido', '**Tumores** (primarios o metástasis de pulmón, mama, riñón), **abscesos** (toxoplasma en el HIV), granulomas, quistes, **hemorragias**, aneurismas'], ['**Obstrucción del flujo de LCR**', '**Hidrocefalias**, meningitis con bloqueo, fracturas de cráneo'], ['**Congestión venosa** cerebral', 'Meningitis, meningoencefalitis, **edema cerebral** (trauma, anoxia), encefalopatía hipertensiva, trombosis venosa']] },
        { t: 'paso', titulo: 'Hipertensión endocraneana benigna (seudotumor cerebral)', text: 'Mismo cuadro **sin causa** demostrable; **mujeres jóvenes obesas**, a veces por corticoides, anticonceptivos, vitamina A o tetraciclinas. Se diagnostica por exclusión; puede dejar secuela visual. Merlín agrega que en la práctica la causa más frecuente es el **traumatismo craneoencefálico**.' },
        { t: 'sec', n: 3 },
        { t: 'paso', titulo: 'Fisiopatología (Argente)', items: ['El cráneo es **rígido** (continente) y tiene tres contenidos: **encéfalo, sangre y LCR** (Monro-Kellie). Si uno crece, solo la sangre y el LCR pueden desplazarse (hacia el canal espinal); cuando se agota esa compensación, **sube la presión**.', '**Presión de perfusión cerebral = PAM − PIC**: si la PIC sube, el cerebro se defiende **subiendo la presión arterial** (reflejo de Cushing); el flujo cae en serio con PPC < 40 mmHg.', 'El **LCR** se forma en los **plexos coroideos**, circula por los ventrículos y los orificios de Luschka y Magendie, y se **reabsorbe en las vellosidades aracnoideas** (~150 mL, se renueva 3–4 veces por día).', 'La presión se transmite a la **vaina del nervio óptico** (edema de papila) y estira el **VI par** sobre el peñasco (diplopía).'] },
        { t: 'ojo', text: 'En la clase de Merlín se dice que el LCR «se absorbe en los ventrículos»: **no**. Se forma en los **plexos coroideos** y se reabsorbe en las **vellosidades aracnoideas** (Argente).' },
        { t: 'sec', n: 4 },
        { t: 'cuadro', titulo: 'Tríada (Argente)', head: ['Signo', 'Características'], filas: [['**Cefalea**', 'El **síntoma más frecuente** y el primero; **intensa, persistente, gravativa**, **holocefálica**, continua o intermitente; **matinal** o lo despierta; **empeora** con los cambios de posición, la **tos**, el estornudo y la defecación; **no calma con analgésicos**; alivia transitoriamente con la punción lumbar'], ['**Vómito en chorro**', 'Solo en la **mitad**; brusco, **sin esfuerzo** ni náuseas previas (a veces sí), proyectado; frecuente en tumores de **fosa posterior**'], ['**Edema de papila**', 'El hallazgo **más importante** (80 %); **bilateral**; fases **hiperémica**, **edematosa** y **atrófica**; obliga al **fondo de ojo**']] },
        { t: 'sec', n: 5 },
        { t: 'paso', titulo: 'Otros signos', items: ['**VI par**: el más lesionado → **diplopía horizontal**, estrabismo convergente (signo de **falsa localización**).', '**Bradicardia** (50–60 lpm, por acción sobre el vago), **hipertensión arterial** al comienzo y luego hipotensión, **bradipnea**, **Cheyne-Stokes**: son del cuadro grave.', 'Alteraciones psíquicas (somnolencia, estupor), mareos, acúfenos, convulsiones.', 'Visión: moscas volantes, fotopsias, oscurecimientos transitorios.'] },
        { t: 'ojo', text: '**Tríada de Cushing**: Ortega dice **HTA + bradicardia + alteraciones respiratorias**; Merlín dice **HTA + bradicardia + deterioro del sensorio**; Argente nombra los cuatro como signos comunes. Aclaralo si te lo piden. No es el síndrome de Cushing.' },
        { t: 'sec', n: 6, titulo: 'Complicación: hernias cerebrales' },
        { t: 'paso', titulo: 'Tipos', text: '**Subfalcina** (del cíngulo) · **uncal** o del lóbulo temporal (la más frecuente: **midriasis** homolateral por compresión del III, hemiparesia) · **central** transtentorial · **amigdalina** o transforaminal (bulbo en el agujero occipital: **paro cardiorrespiratorio**).' },
        { t: 'sec', n: 7 },
        { t: 'paso', titulo: 'Diagnóstico', items: ['Es **clínico**; los estudios buscan la causa.', '**TC de cerebro**: método de elección (rápida, disponible); **RM** muestra mejor lesiones isodensas y edema.', '**Punción lumbar contraindicada** con edema de papila o lesión de fosa posterior (riesgo de **enclavamiento**); si se hace, el LCR sale **en chorro** y la presión puede superar los **25 cm H2O** (normal 7–17 en decúbito lateral).'] },
        { t: 'ojo', text: 'Ortega: «La pregunta de examen que siempre suelo preguntar es ¿cuál es la **tríada de hipertensión endocraneana**?». Y «¿cuál es el par más lesionado? **El sexto**», y **qué es el efecto Cushing**. Merlín: la **cefalea** de la HTE (cómo es) «fue pregunta de examen».' },
      ],
      oral: '«La hipertensión endocraneana es el aumento de la presión intracraneal por encima de 15 milímetros de mercurio. Según la doctrina de Monro-Kellie, el cráneo contiene cerebro, sangre y LCR; si uno aumenta y los otros no compensan, sube la presión. Sus causas son tumores, hemorragias, abscesos, edema e hidrocefalia. Su tríada es cefalea, holocraneana, matinal, que empeora con la tos y el esfuerzo; vómito en chorro sin náuseas; y edema de papila bilateral, el hallazgo más importante, con fases hiperémica, edematosa y atrófica. El par más afectado es el sexto. En la HTE grave aparece el efecto Cushing: hipertensión arterial, bradicardia y alteraciones respiratorias. Su complicación son las hernias: subfalcina, uncal, con midriasis, y amigdalina, que lleva al paro cardiorrespiratorio.»',
      repreguntas: [
        { q: '¿Cuál es la tríada de la HTE?', a: 'Cefalea, vómito en chorro y edema de papila.' },
        { q: '¿Qué es el efecto Cushing?', a: 'HTA + bradicardia + alteraciones respiratorias en la HTE grave.' },
        { q: '¿Qué par se lesiona más?', a: 'El VI (motor ocular externo).' },
      ],
      practica: {
        choice: [
          { q: 'Tríada de HTE:', opciones: ['Fiebre, rigidez de nuca, cefalea', 'Cefalea, vómito en chorro, edema de papila', 'Ataxia, nistagmo, disartria', 'Ptosis, miosis, enoftalmia'], ok: 1, por: 'Par que se afecta: VI.' },
          { q: 'Tríada de Cushing:', opciones: ['HTA, bradicardia, alteración respiratoria', 'Hipotensión, taquicardia, fiebre', 'Ptosis, miosis, anhidrosis', 'Cefalea, fiebre, rigidez'], ok: 0, por: 'Signo tardío de HTE.' },
        ],
        desarrollo: [],
      },
      fuentes: 'Apunte de Ortega, pp. 498–501 · Clases de Ortega, repaso del 26/10 (19:19) y Síndromes del SN 5 (21:44) · Instituto Merlín, clases grabadas «Nervioso» partes 1 y 2 · Argente-Álvarez, cap. 66-1.',
    },
    {
      tema: 'lcr',
      grupo: 'Síndrome meníngeo y LCR',
      titulo: 'Examen del líquido cefalorraquídeo',
      bloques: [
        { t: 'sec', n: 1, titulo: 'Qué es y cómo se obtiene' },
        { t: 'paso', titulo: 'El LCR', text: 'Se forma en los **plexos coroideos**, circula por ventrículos y espacio subaracnoideo y se reabsorbe en las **vellosidades aracnoideas**. Función de **protección (amortiguación) y nutrición** del neuroeje (Merlín: «pregunta de examen que no saben responder»).' },
        { t: 'procedimiento', titulo: 'Punción lumbar (Argente)', pasos: ['**Antes**: **fondo de ojo** (edema de papila) y, si hay signos de foco, **TC**.', 'Paciente en reposo, en **decúbito lateral**; técnica **aséptica** con guantes estériles; evitar el Valsalva.', 'Medir la presión: normal **7–17 cm H2O** acostado; el líquido sale **gota a gota** (en chorro si hay HTE).', 'Extraer ~10 mL en **tres tubos numerados** (por lo menos dos): los primeros para **físico-químico y citológico**, el último para **bacteriología**; enviarlos enseguida a temperatura ambiente.'], interpreta: ['**Prueba de los tres tubos**: si la sangre **se aclara** del primero al último es punción **traumática**; si es igual en todos, **hemorragia subaracnoidea**. **Xantocromía** (amarillo): sangrado de días o proteínas > 80 mg/dL.'] },
        { t: 'sec', n: 2, titulo: 'Contraindicaciones (pregunta de examen)' },
        { t: 'cuadro', head: ['Absolutas (Argente)', 'Relativas (clase de Merlín)'], filas: [['**Edema de papila** / HTE', '**Inestabilidad cardiorrespiratoria**'], ['**Lesión expansiva de fosa posterior** (con o sin edema de papila): enclavamiento', '**Embarazo**'], ['**Hemorragia cerebral** (se diagnostica por imagen)', 'Paciente en **coma**'], ['**Infección** o angioma de la piel en el sitio de punción', '—'], ['**Diátesis hemorrágica**, **plaquetas < 50 000**, RIN > 1,4, heparina en las últimas 24 h; cirugía o trauma lumbar previo', '—']] },
        { t: 'sec', n: 3, titulo: 'Interpretación' },
        { t: 'cuadro', titulo: 'Patrones del LCR (Argente, cuadro 66-2-1)', head: ['', 'Aspecto', 'Proteínas (mg/dL)', 'Glucosa', 'Cloruros', 'Células/mm³'], filas: [['**Normal**', '**Cristal de roca**; no coagula', '10–45', '~**50 %** de la glucemia', 'Normales', '< 5, **linfocitos**'], ['**Bacteriana** (supurada)', '**Turbio**, purulento', '**100–10 000**', '**< 50** (hasta 0)', 'Normales o bajos', '50 a > 100 000, **polimorfonucleares**'], ['**Viral**', 'Claro', '50–200', '**Normal**', 'Normales', 'Hasta 1500, **linfocitos**'], ['**Tuberculosa**', 'Claro, a veces con **«velo de novia»**', '50–2000', '**< 50**', '**Bajos**', '50–1500, **linfocitos**']], marca: 0 },
        { t: 'paso', titulo: 'Detalles que se preguntan', items: ['**Velo de novia** (red o **signo de Mya**): retículo de fibrina que flota al mover el tubo; más común en la **tuberculosa** (Merlín lo compara con la nata de la leche).', 'La **glucorraquia** es ~la **mitad** de la glucemia: hay que medir la glucemia al mismo tiempo (una glucorraquia «normal» en un hiperglucémico está baja).', '**Pleocitosis**: leve hasta 10 (reacciones meníngeas por procesos vecinos), moderada hasta 50, intensa > 50 (infecciones).', '**Proteínas > 1000 mg/dL**: bloqueo del espacio subaracnoideo (síndrome de **Nonne-Froin**, disociación albúmino-citológica).', 'Además: Gram, tinta china (*Cryptococcus*), cultivo, **PCR** (tuberculosis) y **ADA** para la meningitis tuberculosa.'] },
        { t: 'ojo', text: 'Ortega: «Decirme **tres contraindicaciones** para hacer una punción lumbar» y «cómo se ve el LCR en una meningitis **supurada, viral y tuberculosa**: lo tienen que saber como el Padre Nuestro». Merlín: lo mismo, sobre todo la **tuberculosa** (la preguntan Rocha y Ortega).' },
      ],
      oral: '«El LCR se obtiene por punción lumbar, previo fondo de ojo. Está contraindicada en la hipertensión endocraneana con edema de papila por el riesgo de enclavamiento, en las lesiones de fosa posterior, con infección de la piel en el sitio de punción y con trastornos de la coagulación. El LCR normal es claro, como cristal de roca. En la meningitis bacteriana es turbio, con neutrófilos, glucosa baja y proteínas altas; en la viral es claro, con linfocitos y glucosa normal; y en la tuberculosa es claro, con linfocitos, glucosa baja, proteínas altas y cloruros bajos.»',
      repreguntas: [
        { q: 'Decime tres contraindicaciones de la punción lumbar.', a: 'HTE con edema de papila, infección cutánea en el sitio, diátesis hemorrágica (o lesión de fosa posterior).' },
        { q: 'LCR claro, linfocitos, glucosa baja y cloruros bajos: ¿qué meningitis?', a: 'Tuberculosa.' },
      ],
      practica: {
        choice: [
          { q: 'LCR turbio, PMN, glucosa baja:', opciones: ['Viral', 'Bacteriana', 'TBC', 'Normal'], ok: 1, por: 'TBC: linfocitos, glucosa y cloruros bajos.' },
          { q: 'Contraindicación de la punción lumbar:', opciones: ['Fiebre', 'HTE con edema de papila', 'Cefalea', 'Rigidez de nuca'], ok: 1, por: 'También fosa posterior, infección local, coagulopatía.' },
        ],
        desarrollo: [],
      },
      fuentes: 'Clases de Ortega, repaso del 26/10 (31:01, 41:26) y Síndromes del SN 7 (03:29) · Instituto Merlín, clases grabadas «Nervioso» partes 1–3 · Argente-Álvarez, cap. 66-1 y 66-2 (cuadro 66-2-1).',
    },
    {
      tema: 'cefaleas',
      grupo: 'Hipertensión endocraneana',
      titulo: 'Cefaleas',
      bloques: [
        { t: 'sec', n: 1 },
        { t: 'def', text: '**Cefalea**: dolor percibido en la **bóveda craneal**; en la práctica se excluyen los dolores faciales, linguales y faríngeos (Argente). Las crónicas son una de las causas más importantes de **incapacidad** (laboral, familiar y social), sobre todo la migraña.' },
        { t: 'sec', n: 2, titulo: 'Primarias y secundarias' },
        { t: 'paso', titulo: 'Clasificación', text: '**Primarias** (no hay una causa estructural): migraña, tensional, en racimos. **Secundarias** (hay una causa): HTE, meningitis, hemorragia, tumores; y la **neuralgia del trigémino**.' },
        { t: 'paso', titulo: 'Secundarias que hay que reconocer (Argente, cap. 63-3)', items: ['**Lesión intracraneal** (hematoma subdural, hemorragia, tumor, absceso): primero episódica y después **continua**, se le suman fotofobia, náuseas y vómitos; **empeora al inclinarse, toser o hacer fuerza** y, si es tumoral, **al despertar**.', '**Pospunción lumbar**: entre los **2 y 12 días** después; **empeora sentado o de pie y mejora acostado** (ortostática).', '**Arteritis de la temporal**: más en **mujeres** mayores; dolor superficial y constante, cuero cabelludo sensible, **claudicación mandibular**, polimialgia reumática, **VSG > 100 mm**; riesgo de **ceguera** (arteria oftálmica); se confirma con **biopsia** y se trata con **corticoides**.', '**Ocular** (pensar en **glaucoma**) y **sinusal** (frontal o maxilar, rinorrea purulenta, empeora al inclinarse).', '**Por tos o ejercicio**: 25 % tiene una anomalía intracraneal (**fosa posterior**).', '**Neuralgia del trigémino**: dolor **fulgurante**, unilateral, limitado a una rama (más la **2.ª**), alrededor de los **50 años**, desencadenado por estímulos triviales (lavarse, afeitarse, hablar, cepillarse).'] },
        { t: 'sec', n: 3, titulo: 'Por qué duele donde duele' },
        { t: 'paso', titulo: 'Inervación del dolor (Argente)', text: 'El encéfalo no duele: duelen los **vasos**, las **meninges** y los senos. Lo que está **por encima de la tienda del cerebelo** (fosas anterior y media) lo conduce el **trigémino** → dolor **frontotemporal**; lo de la **fosa posterior** lo conducen las tres primeras **raíces cervicales** y los pares **IX y X** → dolor **occipitocervical**, en el oído y la garganta.' },
        { t: 'sec', n: 4, titulo: 'Clínica de las primarias' },
        {
          t: 'cuadro',
          head: ['', 'Migraña', 'Tensional', 'En racimos (Horton)'],
          filas: [
            ['Quién', '**Mujeres**, antecedente familiar', 'Episódica o crónica (≥ 15 días por mes)', '**Hombres**'],
            ['Dónde', '**Hemicraneal**', '**Bilateral, en vincha**', '**Periorbitaria** unilateral'],
            ['Cómo', '**Pulsátil**, moderada a severa, empeora con la actividad', '**Opresiva**, leve a moderada', 'Muy intensa, nocturna, hasta 3 h'],
            ['Acompaña', 'Náuseas, vómitos, **foto y sonofobia**; con o sin **aura** (5–60 min)', 'Sin vegetativos', '**Ojo rojo, lagrimeo, rinorrea**, ptosis y miosis'],
          ],
        },
        { t: 'valores', titulo: 'Duración y frecuencia (Argente, cuadro 63-3-4)', filas: [['**Migraña**', '**4 a 72 horas**; comienzo a los 10–40 años'], ['**Tensional**', '**30 minutos a 7 días**; 20–50 años'], ['**En racimos**', '**30 a 120 minutos**, **1 a 8 crisis por día**, excruciante y terebrante; con **Horner**, inyección conjuntival, congestión nasal y rinorrea'], ['**Neuralgia del trigémino**', '**Hasta 2 minutos**, paroxística']] },
        { t: 'ojo', text: 'Ortega marca las **primarias** («las que deben conocer») y que la migraña «es más frecuente en mujeres»; el aura dura **más de 5 minutos**.' },
        { t: 'sec', n: 6, titulo: 'Clasificación por el tiempo de evolución' },
        { t: 'cuadro', titulo: 'Por el tiempo de evolución (clase de Merlín)', head: ['', 'Pensar en'], filas: [['**Aguda** (< 15 días) **con signos meníngeos**', 'Con **fiebre**: **meningitis**; sin fiebre: **hemorragia subaracnoidea**'], ['Aguda **con signos de foco**', '**ACV**, tumor, absceso, hematoma'], ['Aguda **sin foco ni signos meníngeos**', 'Crisis hipertensiva, sol, vasodilatadores, alcohol, fiebre'], ['**Crónica** (> 15 días)', '**Tensional** (la más frecuente), luego **migraña**']] },
        { t: 'sec', n: 7 },
        { t: 'clave', titulo: 'Signos de alarma (Merlín)', items: ['Cefalea **nueva** o que **cambia** (dolor nuevo sumado al de siempre), «la **peor** de su vida», que **no cede con analgésicos**, primera después de los **50 años**.', 'Desencadenada por **esfuerzo** o tos.', 'Con **fiebre**, somnolencia, confusión, **déficit neurológico**, trastornos visuales.', 'Examen anormal: alteración de la conciencia, **edema de papila**, anisocoria.'] },
        { t: 'paso', titulo: 'Enfoque diagnóstico (Argente)', items: ['El diagnóstico de las **primarias** es **esencialmente clínico**: anamnesis detallada (localización, duración, frecuencia, intensidad, cualidad, edad de comienzo, síntomas asociados).', 'Se pregunta en este orden: ¿hay una **señal de alerta**?, ¿mejora sola o es **progresiva** en frecuencia, duración o intensidad?, ¿es intermitente o **diaria**?, ¿qué síntomas la acompañan?', 'Argente suma a las señales de alerta el **examen neurológico anormal**, el **estado migrañoso** y necesitar **más de 4 comprimidos de analgésico por mes**. Ante una señal de alerta se estudia la causa secundaria.'] },
      ],
      oral: '«Las cefaleas se clasifican en primarias, sin causa estructural, y secundarias, con una causa como la HTE, la meningitis o una hemorragia; la neuralgia del trigémino es una de las secundarias que hay que conocer. Entre las primarias, la migraña es más frecuente en mujeres, hemicraneal, pulsátil, empeora con la actividad, con náuseas, vómitos, fotofobia y sonofobia, y puede tener aura de 5 a 60 minutos; la tensional es bilateral, en vincha, opresiva, sin síntomas vegetativos; y la cefalea en racimos es de hombres, periorbitaria, nocturna, con ojo rojo, lagrimeo y rinorrea. Los signos de alarma son una cefalea nueva o que cambia, la peor de su vida, después de los 50 años, desencadenada por esfuerzo, con fiebre o déficit neurológico, o con edema de papila al examen.»',
      repreguntas: [
        { q: '¿Cuánto dura el aura de la migraña?', a: 'Más de 5 minutos (de 5 a 60).' },
        { q: 'Nombrá tres signos de alarma de una cefalea.', a: 'Peor de su vida, comienzo después de los 50, con fiebre o déficit neurológico (también edema de papila).' },
      ],
      practica: {
        choice: [
          { q: 'Cefalea hemicraneal pulsátil con aura, en mujer:', opciones: ['Tensional', 'Migraña', 'Racimos', 'HTE'], ok: 1, por: 'Racimos: hombre, periorbitaria.' },
          { q: 'Cefalea «en vincha»:', opciones: ['Migraña', 'Tensional', 'Racimos', 'Arteritis'], ok: 1, por: 'Bilateral, opresiva.' },
        ],
        desarrollo: [],
      },
      fuentes: 'Clases de Ortega, MC neurología 1 (22:39) y 2 (02:45, 03:37) · Instituto Merlín, «Semiología del sistema nervioso» (signos de alarma) · Argente-Álvarez, cap. 63-3 (cuadros 63-3-3 y 63-3-4).',
    },
  ],
  noOlvidar: [
    { q: 'Signos meníngeos', a: 'Rigidez de nuca, Kernig, Brudzinski; gatillo de fusil.' },
    { q: 'Meningitis / meningismo / reacción', a: 'Clínica + LCR · clínica sola · LCR solo.' },
    { q: 'Tríada de HTE', a: 'Cefalea, vómito en chorro, edema de papila.' },
    { q: 'HTE: par y Cushing', a: 'VI par. Cushing: HTA + bradicardia + alteración respiratoria.' },
    { q: 'Contraindicaciones de la PL', a: 'HTE con edema de papila, fosa posterior, infección local, coagulopatía.' },
    { q: 'LCR', a: 'Bacteriana: turbio, PMN, glucosa ↓. Viral: claro, linfocitos, glucosa normal. TBC: linfocitos, glucosa ↓, cloruros ↓.' },
    { q: 'Cefaleas primarias', a: 'Migraña (mujer, hemicraneal, pulsátil, aura) · tensional (vincha) · racimos (hombre, periorbitaria).' },
  ],
};
