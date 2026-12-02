import type { ApunteUnidad } from './tipos';

const ORT_ = 'Dr. Ortega';

/*
 * Ictericia, cirrosis, hipertensión portal y ascitis — apunte para el oral.
 * Base: Merlín («Ictericia», «Cirrosis», «Hipertensión portal») y apunte de Ortega («Cirrosis e hipertensión portal»
 * pp. 393–401), con las clases de Ortega (cirrosis 2, HTP 2), contrastados con Argente cap. 13 y 42-13.
 */
export const apunte: ApunteUnidad = {
  unidad: 'higado',
  temas: [
    {
      tema: 'ictericia',
      grupo: 'Ictericia',
      titulo: 'Ictericia',
      porque: [
        'La bilirrubina sale de la **hemoglobina**. La **indirecta** (no conjugada) viaja pegada a la albúmina, **no se filtra** por el riñón; el hígado la **conjuga** y la vuelve **directa** (hidrosoluble), que se excreta por la bilis y **sí pasa a la orina**.',
        'Entonces: si sobra **indirecta** (hemólisis) no hay coluria. Si sube la **directa** (hígado enfermo u obstrucción), aparece **coluria**; y si la bilis no llega al intestino, la materia fecal queda **blanca** (acolia).',
      ],
      bloques: [
        { t: 'sec', n: 1 },
        { t: 'def', text: 'Coloración **amarilla** de piel, mucosas y **escleróticas** cuando la bilirrubina supera **2 mg/dl** (normal: total ≈ 1, directa ≈ 0,4, indirecta ≈ 0,9). Se busca en **escleróticas**, paladar blando y frenillo lingual. **Seudoictericia**: carotenos (no tiñe escleróticas).' },
        { t: 'sec', n: 2 },
        {
          t: 'cuadro',
          titulo: 'Clasificación',
          head: ['', 'Prehepática', 'Hepática (hepatocelular)', 'Poshepática (obstructiva)'],
          filas: [
            ['Bilirrubina', '**Indirecta**', 'Mixta / directa', '**Directa**'],
            ['Causas', '**Hemólisis**; Gilbert (captación)', '**Hepatitis**, cirrosis, fármacos, alcohol', '**Coledocolitiasis**, **cáncer de cabeza de páncreas**, vías biliares'],
            ['Orina', 'Normal (sin coluria)', '**Coluria**', '**Coluria**'],
            ['Heces', '**Hipercólicas**', 'Normocólicas', '**Acólicas** (masilla)'],
            ['Otros', 'Anemia, esplenomegalia', 'Compromiso del estado general', '**Prurito**, pérdida de peso (cáncer)'],
            ['Tono (Merlín)', '**Flavínica** (amarillo pálido)', '**Rubínica** (amarillo rojizo)', '**Verdínica** · melánica si es crónica'],
          ],
        },
        { t: 'paso', titulo: 'Causas según la anamnesis (Ortega, Merlín)', items: ['**Edad y sexo**: mujer > 40 años con las **4 F** (*female, forty, fat, fertile*: mujer, cuarentona, obesa, multípara) → **litiasis biliar**; embarazo del **tercer trimestre** → colestasis del embarazo o hígado graso agudo.', '**Hábitos sexuales** y drogas endovenosas → hepatitis **B y C**; **alcohol** → hepatitis alcohólica y cirrosis.', '**Fármacos** hepatotóxicos: isoniacida, rifampicina, TMP-SMX, tetraciclinas, antirretrovirales.', 'Exposición laboral a tóxicos, viajes, **contacto** con otros ictéricos (hepatitis A).'] },
        { t: 'sec', n: 3 },
        { t: 'procedimiento', titulo: 'Metabolismo de la bilirrubina y dónde falla', pasos: ['**Hemólisis** → hemoglobina → **bilirrubina indirecta** (no conjugada, liposoluble, unida a la albúmina, **no se filtra**).', 'El hepatocito la **capta** (falla en el Gilbert), la **conjuga** con ácido glucurónico (falla en el Crigler-Najjar) y la **excreta** a la bilis como **directa** (falla en el Dubin-Johnson y el Rotor).', 'La directa llega al intestino → **estercobilina** (color de las heces) y urobilinógeno.', '**Prehepática**: sobra indirecta. **Hepática**: falla el hepatocito (sube la **total**, con directa). **Poshepática**: la bilis no sale → la **directa** refluye a la sangre, pasa a la orina (**coluria**) y no llega al intestino (**acolia**).'] },
        { t: 'ojo', text: '**Kernícterus** (Ortega): en el neonato la bilirrubina **indirecta** atraviesa la barrera hematoencefálica inmadura y se deposita en los **núcleos de la base** → daño cerebral irreversible. Ej.: embarazada tratada con **sulfamidas** en el tercer trimestre.' },
        { t: 'sec', n: 4 },
        { t: 'cuadro', titulo: 'Interrogatorio dirigido (Ortega)', head: ['Dato', 'Qué orienta'], filas: [['**Comienzo brusco**', 'Hepatitis viral, drogas, **colelitiasis**'], ['**Comienzo lento, insidioso**', '**Cirrosis**, **cáncer de cabeza de páncreas**, ampuloma'], ['**Fiebre y escalofríos**', 'Hepatitis viral o alcohólica, **colelitiasis/colangitis**, tóxicos, absceso hepático'], ['**Dolor** agudo, cólico, en hipocondrio derecho y epigastrio, irradiado al dorso y hombro derecho, tras comidas grasas', '**Colelitiasis** (la más frecuente); en **hemicinturón**: pancreatitis'], ['**Prurito** (universal, palmas y plantas)', '**Colestasis** (poshepática)'], ['**Pérdida de peso**', '**Cáncer de cabeza de páncreas** (caquexia)'], ['**Orina**', 'Hemolítica: **parda con espuma blanca** · hepatocelular u obstructiva: **caoba (coluria)**'], ['**Heces**', '**Hipercólicas** (prehepática) · **normocólicas** (hepática) · **hipo/acólicas**, color masilla (poshepática)']] },
        { t: 'paso', titulo: 'Estado general', text: 'En la **obstructiva** el paciente está **«más ictérico que enfermo»**; en la **hepatocelular**, ictericia leve a moderada con **mayor compromiso del estado general** (Ortega).' },
        { t: 'clave', titulo: 'Ley de Courvoisier-Terrier', items: ['**Ictericia progresiva + pérdida de peso + vesícula palpable no dolorosa** → obstrucción **neoplásica** (cabeza de páncreas), no litiásica.'] },
        { t: 'sec', n: 5 },
        { t: 'cuadro', titulo: 'Examen físico (Ortega, Merlín)', head: ['Paso', 'Qué busco'], filas: [['**Inspección** con **luz natural**', 'Primero en **escleróticas**, conjuntivas, **paladar blando** y **frenillo lingual**; lesiones de **rascado** (colestasis); **xantelasmas** en párpados y **xantomas** en tronco y tendón de Aquiles (colestasis crónica, cirrosis biliar primaria); adenopatías generalizadas (hepatitis viral); **ganglio de Virchow** (metástasis); **hábito de Chvostek** (cirrosis): vello pubiano ginecoide en el varón, **ginecomastia**, **ascitis**, **circulación colateral**'], ['**Hígado**', '**Hepatitis viral aguda**: grande, **blando, doloroso** · **cirrosis**: **firme**, **borde filoso**, micronodular · **metástasis**: grande, **pétreo**, **macronodular**, doloroso'], ['**Bazo**', '**Esplenomegalia**: causa **hepatocelular** (hipertensión portal) o **hemolítica**'], ['**Vesícula**', 'Normalmente **no se palpa**; palpable e indolora en un ictérico = **signo de Bard y Pick**']] },
        { t: 'clave', titulo: 'Síndromes que se arman al examen (Ortega)', items: ['**Síndrome hemolítico**: bilirrubina **indirecta** + ictericia **flavínica** + **anemia** + **esplenomegalia**.', '**Síndrome de hipertensión portal**: bilirrubina directa + **cirrosis** + **ascitis** + **esplenomegalia** + **várices esofágicas**.', '**Síndrome coledociano**: ictericia obstructiva + **coluria** + **hipocolia/acolia** (ver abajo).'] },
        { t: 'sec', n: 6, titulo: 'Formas particulares: hereditarias y síndrome coledociano' },
        {
          t: 'cuadro',
          titulo: 'Hiperbilirrubinemias hereditarias (Ortega) — preguntas del Dr. Ortega',
          head: ['Síndrome', 'Defecto', 'Bilirrubina'],
          filas: [
            ['**Gilbert**', 'Alteración en la **captación** (la forma más común)', '**Indirecta**'],
            ['**Crigler-Najjar**', 'Alteración en la **conjugación**', '**Indirecta**'],
            ['**Dubin-Johnson**', 'Alteración en la **excreción**', '**Directa**'],
            ['**Rotor**', 'Alteración en la **excreción**', '**Directa**'],
          ],
        },
        { t: 'ojo', text: 'En la lista de preguntas figura «Rotor: insuficiencia hepática/cirrosis», pero en el apunte de Ortega el **Rotor** está junto al Dubin-Johnson como **alteración de la excreción** (bilirrubina directa). Usá la versión del apunte.' },
        { t: 'def', text: '**Síndrome coledociano**: conjunto de signos y síntomas por **obstrucción de la vía biliar extrahepática**. Tríada: **ictericia, coluria y acolia**, con **prurito**; puede haber dolor en hipocondrio derecho y fiebre. Laboratorio: **bilirrubina directa** y **fosfatasa alcalina** elevadas (Argente).' },
        { t: 'cuadro', titulo: 'Causas del síndrome coledociano', head: ['Benignas', 'Malignas'], filas: [['**Litiasis** (coledocolitiasis)', '**Cáncer de cabeza de páncreas**'], ['Estenosis de la vía biliar', '**Ampuloma** (ampolla de Vater)'], ['Tumores benignos, quistes de colédoco', 'Colangiocarcinoma (vía biliar)'], ['Colangitis, pancreatitis', 'Cáncer de vesícula']] },
        { t: 'paso', titulo: 'Coledocolitiasis', items: ['Pasaje de **cálculos al colédoco** con obstrucción; en el **15 %** de los pacientes con colelitiasis (Argente).', '**Secundaria** (la más común): cálculos de **colesterol** que **migran desde la vesícula** por el cístico. **Primaria**: se forman en la propia vía biliar (pigmentarios).', 'Se presenta como **colangitis** (aguda, con dolor) o como **ictericia obstructiva** indolora de curso más lento.'] },
        { t: 'clave', titulo: 'Colangitis', items: ['Infección de la vía biliar que **requiere una obstrucción previa** (con ↑ de la presión intraductal): **emergencia**. Gérmenes: *E. coli*, *Klebsiella*, enterococo, *Clostridium* (Merlín).', '**Tríada de Charcot**: **dolor en hipocondrio derecho, ictericia y fiebre** (con escalofríos).', '**Péntada de Reynolds** (Merlín): Charcot + **hipotensión** (shock) + **alteración de la conciencia**.'] },
        { t: 'ojo', text: 'Por la ley de Courvoisier: en el ictérico, **vesícula palpable indolora** sugiere **tumor**; la obstrucción por **cálculos no distiende** la vesícula porque su pared está fibrosada por la inflamación crónica (Ortega, Argente).' },
        { t: 'sec', n: 7 },
        { t: 'cuadro', titulo: 'Laboratorio (Ortega)', head: ['Grupo', 'Qué pido y qué indica'], filas: [['**Hemograma**', 'Hto ↓: hemólisis, cirrosis · **leucocitosis con neutrofilia**: hepatitis alcohólica, coledocolitiasis (colangitis) · **leucopenia con linfocitosis**: hepatitis viral · eosinofilia: fármacos'], ['**Hemólisis**', '**LDH** ↑, bilirrubina **indirecta** ↑, **reticulocitos** ↑, **haptoglobina** ↓'], ['**Necrosis hepatocelular**', '**GPT (ALT)**, más específica, y **GOT (AST)**: **GPT > GOT** → hepatitis viral; **GOT > GPT** → hepatitis **alcohólica**'], ['**Colestasis**', '**Fosfatasa alcalina**, **GGT**, 5-nucleotidasa, bilirrubina **directa** y **colesterol** ↑'], ['**Función hepática**', '**Albúmina** ↓ (normal 3,4–5,5 g/dl) con hipergammaglobulinemia; **tiempo de Quick** prolongado; factores **V** y K-dependientes (**II, VII, IX, X**)'], ['**Etiología**', 'Marcadores virales: IgM anti-VHA, **HBsAg**, anti-VHC, Epstein-Barr, CMV']] },
        { t: 'procedimiento', titulo: 'Prueba de Koller (ictérico con Quick prolongado)', pasos: ['Se da **vitamina K 10 mg/día IM durante 3 días**.', 'Se repite el tiempo de protrombina.'], interpreta: ['**Corrige** → faltaba vitamina K por falta de absorción: **colestasis** (la bilis no llega al intestino).', '**No corrige** → el hígado no sintetiza los factores: **lesión hepatocelular** (insuficiencia hepática).'] },
        { t: 'paso', titulo: 'Imágenes', text: '**Ecografía** primero (accesible, barata, alto rédito: dilatación de la vía biliar, cálculos); TAC y **colangiorresonancia**; **CPRE** (diagnóstica y terapéutica); colangiografía transparietohepática; **biopsia hepática**.' },
        { t: 'final', docente: ORT_, q: 'Ictericia: síndromes de Gilbert, Crigler-Najjar, Dubin-Johnson y Rotor. Ley de Courvoisier-Terrier. Signo de Bard y Pick.', a: 'Encuadrar en la clasificación de Ortega: **predominio indirecta** — prehepática (hemólisis) y hepática por **captación** (**Gilbert**, la más común) o **conjugación** (**Crigler-Najjar**); **predominio directa** — hepática por **excreción** (**Dubin-Johnson**, **Rotor**), colestasis intrahepática, y poshepática (obstructiva). **Courvoisier-Terrier**: «toda ictericia progresiva de varios meses con **vesícula palpable no dolorosa** y gran pérdida de peso es **cáncer de cabeza de páncreas** hasta que se demuestre lo contrario»; la litiasis no distiende la vesícula porque su pared está fibrosada. **Bard y Pick**: **vesícula palpable no dolorosa** en un paciente **ictérico** por **obstrucción mecánica** de la vía biliar (Ortega).' },
      ],
      oral: '«La ictericia es la coloración amarilla de piel, mucosas y escleróticas cuando la bilirrubina supera 2 miligramos por decilitro. La bilirrubina indirecta viaja unida a la albúmina y no se filtra; el hígado la conjuga en directa, que es hidrosoluble y pasa a la orina. Se clasifica en prehepática, por hemólisis, con bilirrubina indirecta, sin coluria y con heces hipercólicas; hepática o hepatocelular, por hepatitis, cirrosis o fármacos, con coluria; y poshepática u obstructiva, por litiasis o cáncer de páncreas, con bilirrubina directa, coluria, acolia y prurito. La ley de Courvoisier-Terrier dice que una ictericia progresiva con vesícula palpable e indolora sugiere un cáncer de cabeza de páncreas. En la anamnesis busco edad, comienzo, alcohol, fármacos, prurito y el color de la orina y las heces.»',
      repreguntas: [
        { q: '¿Por qué en la ictericia hemolítica no hay coluria?', a: 'Porque sobra bilirrubina indirecta, que viaja unida a la albúmina y no se filtra.' },
        { q: '¿Qué es la acolia y qué indica?', a: 'Heces blancas, color masilla: la bilis no llega al intestino (obstrucción).' },
        { q: '¿Qué dice la ley de Courvoisier-Terrier?', a: 'Ictericia progresiva con vesícula palpable no dolorosa: obstrucción neoplásica (cabeza de páncreas).' },
      ],
      practica: {
        choice: [
          { q: 'Síndrome de Gilbert:', opciones: ['Defecto de excreción, BD', 'Defecto de captación, BI', 'Defecto de conjugación grave', 'Obstrucción biliar'], ok: 1, por: 'Crigler-Najjar: conjugación.' },
          { q: 'Ictericia progresiva + vesícula palpable indolora + adelgazamiento:', opciones: ['Litiasis coledociana', 'Cáncer de cabeza de páncreas', 'Hepatitis', 'Hemólisis'], ok: 1, por: 'Courvoisier-Terrier.' },
          { q: 'Coluria indica aumento de:', opciones: ['Bilirrubina indirecta', 'Bilirrubina directa', 'Urobilinógeno solamente', 'Hemoglobina'], ok: 1, por: 'La directa es hidrosoluble y se filtra.' },
        ],
        desarrollo: [],
      },
      fuentes: 'Instituto Merlín, «Ictericia» (PDF y clase grabada) · apunte de Ortega, «Ictericia» pp. 10–14 · Argente-Álvarez, cap. 13 y 42-11 (síndromes vesiculares).',
    },
    {
      tema: 'cirrosis',
      grupo: 'Cirrosis e hipertensión portal',
      titulo: 'Cirrosis',
      porque: [
        'Una agresión crónica (alcohol, virus) destruye hepatocitos; el hígado se repara con **fibrosis** y **nódulos de regeneración** que deforman su arquitectura.',
        'De ahí salen dos problemas: el hígado **funciona menos** (insuficiencia: ictericia, poca albúmina, poca coagulación, encefalopatía) y la sangre **no pasa bien** a través de él (**hipertensión portal**).',
      ],
      bloques: [
        { t: 'sec', n: 1 },
        { t: 'def', text: 'Proceso **crónico y progresivo** de **fibrosis** del parénquima con **nódulos de regeneración** que distorsionan la arquitectura, con alteración de la circulación portal e **insuficiencia** del hepatocito.' },
        { t: 'sec', n: 2 },
        { t: 'paso', titulo: 'Causas', text: '**Alcohol** (cirrosis de Laennec) y **hepatitis B y C** (las principales), hígado graso no alcohólico, autoinmunes (cirrosis biliar primaria, hepatitis autoinmune), metabólicas (**hemocromatosis**, **Wilson**, déficit de alfa-1 antitripsina), congestivas (insuficiencia cardíaca, Budd-Chiari), criptogénica.' },
        { t: 'sec', n: 3 },
        { t: 'paso', titulo: 'Fisiopatología', items: ['La agresión crónica destruye hepatocitos; el hígado se repara con **fibrosis** y **nódulos de regeneración**.', 'Consecuencia 1: **insuficiencia hepatocelular** — no sintetiza (albúmina, factores de coagulación), no depura (bilirrubina, **amonio**, **estrógenos**).', 'Consecuencia 2: la fibrosis aumenta la resistencia al flujo → **hipertensión portal** (várices, esplenomegalia, ascitis).'] },
        { t: 'sec', n: 4 },
        {
          t: 'cuadro',
          titulo: 'Clínica',
          head: ['', 'Hallazgos'],
          filas: [
            ['**Compensada**', 'Asintomática o inespecífica: astenia, anorexia'],
            ['**Estigmas** (examen)', '**Arañas vasculares**, **eritema palmar**, **ginecomastia**, atrofia testicular, vello ginecoide, **hipertrofia parotídea**, **Dupuytren**, uñas blancas, hígado **firme de borde filoso**'],
            ['**Descompensada**', '**Ascitis**, **várices** (hemorragia), **encefalopatía** (asterixis, confusión), **ictericia**, PBE, síndrome hepatorrenal'],
          ],
        },
        {
          t: 'cuadro',
          titulo: 'Insuficiencia hepática (clase de Merlín)',
          head: ['', 'Qué es'],
          filas: [
            ['**Definición**', 'Incapacidad del hígado de cumplir sus funciones **metabólicas y de síntesis**; se habla de insuficiencia cuando aparece **encefalopatía**'],
            ['**Aguda**', 'Virus (hepatitis A, B, E; CMV, adenovirus), **fármacos** (**paracetamol**, rifampicina), neoplasias'],
            ['**Crónica**', '**Cirrosis**, hepatitis autoinmune, hepatitis B y C crónicas, hepatocarcinoma, drogas y alcohol'],
            ['**Lesión hepática**', '**Ictericia**, **hígado chico** (en la crónica no hay hepatomegalia sino atrofia), transaminasas ↑, **albúmina ↓**, **factores de coagulación ↓**'],
            ['**Multiorgánicas**', '**Encefalopatía**, hipertensión endocraneana (aguda), infecciones, coagulopatía'],
            ['**Metabólicas**', '**Fetor hepático**, **hipoglucemia**, hipopotasemia, hiponatremia, hipofosfatemia, **alcalosis respiratoria**'],
          ],
        },
        { t: 'paso', titulo: 'Encefalopatía hepática', text: 'Síndrome **neuropsiquiátrico** **reversible** del paciente con insuficiencia hepática y circulación **portosistémica**: el **amonio** y otras sustancias nitrogenadas que el hígado no depura (o que lo esquivan por los atajos) alteran la función de los **astrocitos**. Se ve **asterixis** (flapping), confusión, somnolencia hasta el coma.' },
        { t: 'sec', n: 6 },
        {
          t: 'cuadro',
          titulo: 'Child-Pugh (BATEA)',
          head: ['', '1 punto', '2 puntos', '3 puntos'],
          filas: [
            ['**B**ilirrubina (mg/dl)', '< 2', '2–3', '> 3'],
            ['**A**lbúmina (g/dl)', '> 3,5', '2,8–3,5', '< 2,8'],
            ['**T**iempo de Quick (%)', '> 70', '40–70', '< 40'],
            ['**E**ncefalopatía', 'Ausente', 'I–II', 'III–IV'],
            ['**A**scitis', 'Ausente', 'Leve', 'Moderada'],
          ],
          marca: 0,
        },
        { t: 'clave', titulo: 'Interpretación', items: ['**A** ≤ 6 puntos: compensada · **B** 7–9: descompensada reversible · **C** 10–15: indicación de **trasplante**.', 'Ortega lo marca en clase como lo que hay que saber «como el Padre Nuestro», junto con el GASA.'] },
      ],
      oral: '«La cirrosis es un proceso crónico y progresivo de fibrosis del parénquima con nódulos de regeneración que distorsionan la arquitectura del hígado, y lleva a la insuficiencia hepática y a la hipertensión portal. Sus causas principales son el alcohol y las hepatitis B y C; también el hígado graso, las autoinmunes y las metabólicas como la hemocromatosis y el Wilson. Puede ser compensada, casi asintomática, o descompensada, con ascitis, várices, encefalopatía e ictericia. Al examen busco los estigmas: arañas vasculares, eritema palmar, ginecomastia, atrofia testicular, hipertrofia parotídea y un hígado firme de borde filoso. Se estadifica con el Child-Pugh, con la regla BATEA: bilirrubina, albúmina, tiempo de protrombina, encefalopatía y ascitis; A hasta 6 puntos, B de 7 a 9 y C de 10 a 15, que indica trasplante.»',
      repreguntas: [
        { q: '¿Qué evalúa el Child-Pugh?', a: 'BATEA: bilirrubina, albúmina, tiempo de protrombina, encefalopatía y ascitis.' },
        { q: '¿Qué significa un Child C?', a: '10–15 puntos: cirrosis descompensada con indicación de trasplante.' },
        { q: '¿Por qué un cirrótico tiene ginecomastia y arañas vasculares?', a: 'El hígado no degrada los estrógenos (hiperestrogenismo).' },
      ],
      practica: {
        choice: [
          { q: 'Child-Pugh C:', opciones: ['≤ 6', '7–9', '10–15', '> 20'], ok: 2, por: 'BATEA; C: evaluar trasplante.' },
          { q: 'Estigma de cirrosis:', opciones: ['Xantelasma', 'Arañas vasculares', 'Exoftalmia', 'Coiloniquia'], ok: 1, por: 'Más eritema palmar, ginecomastia, Dupuytren.' },
        ],
        desarrollo: [],
      },
      fuentes: 'Instituto Merlín, «Cirrosis» y clase grabada «Patologías hepáticas» 2 · Apunte de Ortega, pp. 393–396 · Clase de Ortega, cirrosis 2 (07:04) · Argente-Álvarez, cap. 42-13.',
    },
    {
      tema: 'htp',
      grupo: 'Cirrosis e hipertensión portal',
      titulo: 'Síndrome de hipertensión portal',
      porque: [
        'La sangre del intestino y el bazo pasa por la **vena porta** al hígado. Si encuentra resistencia (la cirrosis es la causa más común), la presión sube **hacia atrás**: el **bazo** se agranda y se abren **atajos** hacia las venas cavas, que se dilatan como **várices**.',
        'Los atajos están donde el sistema porta toca al sistema cava: **esófago** (várices esofágicas), **ombligo** (cabeza de medusa) y **recto**.',
      ],
      bloques: [
        { t: 'sec', n: 1 },
        { t: 'def', text: 'Aumento sostenido de la presión portal **> 12 mmHg** (normal **8–10**). La causa más frecuente es la **cirrosis**.' },
        { t: 'sec', n: 2, titulo: 'Causas: clasificación por el sitio del obstáculo' },
        {
          t: 'cuadro',
          titulo: 'Clasificación por el sitio del obstáculo',
          head: ['Tipo', 'Ejemplos'],
          filas: [
            ['**Prehepática**', '**Trombosis de la vena porta** o esplénica'],
            ['**Intrahepática**', '**Cirrosis** (la más común)'],
            ['**Poshepática**', '**Budd-Chiari** (venas suprahepáticas), insuficiencia cardíaca derecha, pericarditis constrictiva'],
          ],
        },
        { t: 'sec', n: 4 },
        {
          t: 'cuadro',
          titulo: 'Manifestaciones',
          head: ['', 'Qué es'],
          filas: [
            ['**Circulación colateral**', 'Venas de la pared abdominal; **cabeza de medusa** periumbilical'],
            ['**Várices esofágicas**', 'Riesgo de **hemorragia digestiva alta** (la complicación más grave)'],
            ['**Esplenomegalia**', 'Con **hiperesplenismo**: pancitopenia'],
            ['**Ascitis**', 'Con GASA ≥ 1,1'],
            ['**Encefalopatía**', 'Sustancias que evitan el hígado por los atajos'],
          ],
        },
      ],
      oral: '«La hipertensión portal es el aumento sostenido de la presión de la vena porta por encima de 12 milímetros de mercurio; lo normal es 8 a 10. Se clasifica según dónde está el obstáculo en prehepática, como la trombosis portal; intrahepática, la cirrosis, que es la causa más común; y poshepática, como el Budd-Chiari o la insuficiencia cardíaca derecha. La presión se transmite hacia atrás y se abren anastomosis portosistémicas: aparecen circulación colateral en la pared, con cabeza de medusa, várices esofágicas que pueden sangrar, esplenomegalia con hiperesplenismo, ascitis y encefalopatía.»',
      repreguntas: [
        { q: '¿Cuál es el valor de la hipertensión portal?', a: 'Presión portal > 12 mmHg (normal 8–10).' },
        { q: '¿Por qué aparecen várices esofágicas?', a: 'Se dilatan las anastomosis portosistémicas del esófago para descomprimir la porta.' },
        { q: '¿Qué es el hiperesplenismo?', a: 'El bazo agrandado secuestra células: pancitopenia.' },
      ],
      practica: {
        choice: [
          { q: 'Hipertensión portal:', opciones: ['> 5 mmHg', '> 12 mmHg', '> 25 mmHg', '> 40 mmHg'], ok: 1, por: 'Intrahepática: cirrosis; poshepática: Budd-Chiari.' },
          { q: 'Consecuencia de la HTP:', opciones: ['Cabeza de medusa', 'Courvoisier', 'Murphy', 'Cullen'], ok: 0, por: 'Várices, esplenomegalia, ascitis, encefalopatía.' },
        ],
        desarrollo: [],
      },
      fuentes: 'Instituto Merlín, «Hipertensión portal» · Apunte de Ortega, pp. 397–398 · Clase de Ortega, HTP 2 · Argente-Álvarez, cap. 42-13.',
    },
    {
      tema: 'ascitis',
      grupo: 'Ascitis',
      titulo: 'Ascitis',
      porque: [
        'En la cirrosis, la presión de los **sinusoides** empuja líquido fuera del hígado más rápido de lo que la linfa lo drena, y cae a la cavidad. Además se **dilatan las arterias esplácnicas**: el riñón «cree» que falta volumen y **retiene sodio y agua**, que alimenta la ascitis.',
        'El líquido **pesa y se va a lo más bajo**: por eso hay matidez en los flancos que **se desplaza** al cambiar de lado.',
      ],
      bloques: [
        { t: 'sec', n: 1 },
        { t: 'def', text: 'Acumulación patológica de líquido en la cavidad peritoneal (**> 100 ml**). El **80 %** se debe a **hipertensión portal** (cirrosis); el resto, a enfermedades del peritoneo (cáncer, tuberculosis), insuficiencia cardíaca, síndrome nefrótico, pancreatitis.' },
        { t: 'sec', n: 5 },
        {
          t: 'cuadro',
          titulo: 'Examen',
          head: ['Paso', 'Hallazgo'],
          filas: [
            ['Inspección', 'Abdomen distendido, **flancos abombados** (en batracio), **ombligo evertido**, circulación colateral, estigmas'],
            ['Percusión', 'Matidez con **concavidad superior**; **matidez desplazable** en decúbito lateral'],
            ['**Onda ascítica**', 'Golpe en un flanco, se percibe en el otro (una mano bloquea la pared)'],
            ['**Témpano**', 'Depresión brusca: la víscera rebota como hielo en un vaso'],
          ],
        },
        { t: 'sec', n: 6, titulo: 'Complicación principal: peritonitis bacteriana espontánea' },
        { t: 'clave', titulo: 'PBE (Merlín, Ortega)', items: ['**Infección del líquido ascítico** por **translocación bacteriana** desde el intestino, **sin foco quirúrgico**: peritonitis **primaria**, **monobacteriana**. Es la complicación más importante del cirrótico con ascitis.', 'Clínica: puede ser **asintomática**, o con **fiebre**, escalofríos, **dolor abdominal** y ruidos hidroaéreos disminuidos; a veces solo empeora la encefalopatía.', 'Diagnóstico por **paracentesis**: **PMN ≥ 250/mm³** — Merlín: «se la preguntaron a varios y no la supieron responder».'] },
        { t: 'final', docente: ORT_, q: 'Ascitis.', a: 'Definición (líquido libre en el peritoneo **> 100 mL**) → causas (**80 % hipertensión portal por cirrosis**) → mecanismo (presión sinusoidal ↑ + vasodilatación esplácnica → retención renal de Na y agua) → examen: abdomen distendido, **flancos abombados**, ombligo evertido; **matidez de concavidad superior** que **se desplaza** con el decúbito; **onda ascítica** y **signo del témpano** → paracentesis y estudio del líquido (GASA).' },
      ],
      oral: '«La ascitis es la acumulación patológica de líquido en la cavidad peritoneal, más de 100 mililitros. El 80 % se debe a hipertensión portal por cirrosis: la presión sinusoidal hace que el líquido escape y la vasodilatación esplácnica hace que el riñón retenga sodio y agua. Al examen el abdomen está distendido, con flancos abombados u ombligo evertido; a la percusión hay matidez de concavidad superior que se desplaza al cambiar de decúbito; y la confirmo con la onda ascítica y el signo del témpano. Busco además estigmas de cirrosis y edemas.»',
      repreguntas: [
        { q: '¿Cómo diferenciás ascitis de un quiste de ovario gigante por percusión?', a: 'Ascitis: matidez cóncava hacia arriba y desplazable. Quiste o globo vesical: matidez convexa.' },
        { q: '¿Qué es la matidez desplazable?', a: 'La matidez de los flancos se mueve al rotar al paciente: el líquido libre se desplaza.' },
      ],
      practica: {
        choice: [
          { q: 'Causa más frecuente de ascitis:', opciones: ['Carcinomatosis', 'Hipertensión portal por cirrosis', 'TBC peritoneal', 'Insuficiencia cardíaca'], ok: 1, por: '≈ 80 %.' },
          { q: 'Matidez de la ascitis libre:', opciones: ['Convexidad superior fija', 'Concavidad superior que se desplaza con el decúbito', 'Solo periumbilical', 'Timpanismo en flancos'], ok: 1, por: 'La convexidad superior sugiere globo vesical o tumor.' },
        ],
        desarrollo: [],
      },
      fuentes: 'Apunte de Ortega, pp. 358–359 y 398–399 · Instituto Merlín, «Hipertensión portal».',
    },
    {
      tema: 'liquido-ascitico',
      grupo: 'Ascitis',
      titulo: 'Examen del líquido ascítico',
      porque: [
        'El **GASA** compara la albúmina de la sangre con la del líquido. Si el líquido salió **empujado por presión** (porta), sale **pobre en albúmina**: la diferencia es grande (≥ 1,1). Si salió por un peritoneo **inflamado o tumoral**, sale **rico en proteínas**: la diferencia es chica.',
      ],
      bloques: [
        { t: 'paso', titulo: 'Paracentesis', text: 'Punción en la **FII** (punto de **Monro**: mitad de la línea umbilicoespinal izquierda). Se pide **aspecto**, **recuento celular**, **albúmina** (con la sérica del mismo día), proteínas, cultivo y citológico.' },
        { t: 'procedimiento', titulo: 'Técnica de la paracentesis (clase de Merlín)', pasos: ['Paciente en decúbito dorsal; se elige la **fosa ilíaca izquierda**, entre el ombligo y la espina ilíaca anterosuperior («McBurney invertido» en la clase; punto de Monro).', '**Antisepsia** (iodopovidona) y **anestesia local** con lidocaína.', 'Punción con aguja y catéter; se **aspira con jeringa** para confirmar que se está en la cavidad (se puede guiar con ecografía).', 'La **primera jeringa** va al laboratorio (físico-químico, GASA, citológico, cultivo).', 'Si es **evacuadora**, se conecta una tubuladura a un recipiente. Merlín advierte no sacar grandes volúmenes de golpe (2–3 L en su clase) por el riesgo de **hipovolemia**.'], interpreta: ['Es **diagnóstica** y **terapéutica**: cuando la ascitis es a tensión y los diuréticos no alcanzan.'] },
        {
          t: 'cuadro',
          head: ['Dato', 'Interpretación'],
          filas: [
            ['**GASA ≥ 1,1 g/dl**', '**Hipertensión portal** (cirrosis, cardíaca)'],
            ['**GASA < 1,1 g/dl**', '**Otra causa**: carcinomatosis, tuberculosis, pancreatitis, nefrótico'],
            ['**PMN ≥ 250/mm³**', '**Peritonitis bacteriana espontánea**'],
            ['Predominio linfocitario', 'Tuberculosis o carcinomatosis'],
            ['Aspecto', 'Transparente (normal) · turbio (infección) · **lechoso** (quilosa: triglicéridos > 200) · hemático (neoplasia, trauma)'],
          ],
        },
        { t: 'ojo', text: 'El **GASA** es, con el Child-Pugh, lo que Ortega más insiste en que hay que saber en el final.' },
      ],
      oral: '«El líquido ascítico se obtiene por paracentesis, en general en la fosa ilíaca izquierda, y se estudia su aspecto, el recuento celular, la albúmina, las proteínas, el cultivo y la citología. El dato clave es el gradiente de albúmina sérica-ascítica, el GASA: si es mayor o igual a 1,1 la ascitis se debe a hipertensión portal; si es menor, a otra causa, como carcinomatosis o tuberculosis. Un recuento de polimorfonucleares mayor o igual a 250 por milímetro cúbico indica peritonitis bacteriana espontánea. El aspecto lechoso corresponde a una ascitis quilosa y el hemático sugiere neoplasia o trauma.»',
      repreguntas: [
        { q: '¿Qué significa un GASA de 1,5?', a: 'Ascitis por hipertensión portal.' },
        { q: '¿Con qué valor diagnosticás una PBE?', a: 'PMN ≥ 250/mm³ en el líquido ascítico.' },
        { q: '¿Por qué el GASA es alto en la hipertensión portal?', a: 'El líquido sale por presión y es pobre en albúmina: la diferencia con la sangre es grande.' },
      ],
      practica: {
        choice: [
          { q: 'GASA ≥ 1,1:', opciones: ['Carcinomatosis', 'Hipertensión portal', 'TBC', 'Pancreatitis'], ok: 1, por: '< 1,1: otra causa.' },
          { q: 'PBE:', opciones: ['PMN ≥ 250/mm³', 'Leucocitos > 50', 'Proteínas > 3', 'Glucosa alta'], ok: 0, por: 'Peritonitis bacteriana espontánea.' },
        ],
        desarrollo: [],
      },
      fuentes: 'Apunte de Ortega, pp. 399–400 · Clase de Ortega, HTP 2 (18:49) · Instituto Merlín, «Hipertensión portal» y clase grabada «Patologías hepáticas» 2.',
    },
  ],
  noOlvidar: [
    { q: 'Ictericia', a: 'Bilirrubina > 2. Pre (indirecta, sin coluria) · hepática · pos (directa, coluria, acolia, prurito).' },
    { q: 'Courvoisier-Terrier', a: 'Ictericia + vesícula palpable indolora = cáncer de cabeza de páncreas.' },
    { q: 'Cirrosis', a: 'Fibrosis + nódulos de regeneración. Alcohol y virus B y C.' },
    { q: 'Estigmas', a: 'Arañas, eritema palmar, ginecomastia, atrofia testicular, parótidas, Dupuytren.' },
    { q: 'Child-Pugh', a: 'BATEA. A ≤ 6 · B 7–9 · C 10–15 (trasplante).' },
    { q: 'HTP', a: '> 12 mmHg. Pre, intra (cirrosis), poshepática (Budd-Chiari).' },
    { q: 'Consecuencias de la HTP', a: 'Colaterales (cabeza de medusa), várices, esplenomegalia, ascitis, encefalopatía.' },
    { q: 'Ascitis: examen', a: 'Matidez cóncava y desplazable, onda ascítica, témpano.' },
    { q: 'GASA', a: '≥ 1,1 = hipertensión portal · < 1,1 = otra causa.' },
    { q: 'PBE', a: 'PMN ≥ 250/mm³.' },
  ],
};
