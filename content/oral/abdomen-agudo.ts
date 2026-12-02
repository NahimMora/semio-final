import type { ApunteUnidad } from './tipos';

/*
 * Abdomen agudo y peritonitis — apunte para el oral.
 * Base: Merlín («Dolor», «Dolor abdominal», «Apendicitis», «Íleo, SMA y peritonitis») y apunte de Ortega
 * («Peritonitis» pp. 383–384, «Íleo» p. 376), contrastados con Argente cap. 39-4, 42-4, 42-10 y 44-1.
 */
export const apunte: ApunteUnidad = {
  unidad: 'abdomen-agudo',
  temas: [
    {
      tema: 'abdomen-agudo',
      grupo: 'Abdomen agudo',
      titulo: 'Paciente con dolor abdominal agudo',
      porque: [
        'Hay tres dolores. El **visceral** viene del órgano (distensión, isquemia, inflamación): llega por fibras C, es **vago, mal localizado, en la línea media**, con náuseas y sudoración. El **somático** viene del **peritoneo parietal**: es **preciso, localizado** y empeora al moverse. El **referido** se siente lejos del órgano porque sus nervios entran al mismo segmento medular.',
        'La **apendicitis** lo muestra entero: empieza **periumbilical** (visceral: el apéndice se distiende) y después **migra a la FID** (somático: se inflama el peritoneo vecino).',
      ],
      bloques: [
        { t: 'sec', n: 1 },
        { t: 'def', text: '**Abdomen agudo**: cuadro **clínico** cuyo síntoma principal es un **dolor abdominal de comienzo agudo**, que muchas veces exige una decisión rápida (médica o **quirúrgica**). Es un **diagnóstico sindrómico**: se rotula «abdomen agudo» (y de qué tipo) y la causa va en los diferenciales hasta confirmarla con estudios (Merlín).' },
        { t: 'sec', n: 2 },
        { t: 'cuadro', titulo: 'Médico vs quirúrgico (clase de Merlín)', head: ['', 'Médico', 'Quirúrgico'], filas: [['Ejemplos', 'Gastroenteritis, cólicos sin complicación', 'Los cinco tipos de abajo'], ['Dolor', 'Leve a moderado', '**Agudo e intenso**'], ['Aspecto y abdomen', 'Buen estado general; abdomen **blando**, simétrico', 'Compromiso general; abdomen **distendido**, **defensa**; RHA **de lucha** o **ausentes**'], ['Laboratorio', 'Sin gran leucocitosis', '**Leucocitosis** marcada'], ['Quién lo trata', 'El clínico', 'Interconsulta con **cirugía**']] },
        { t: 'ojo', text: 'La intensidad referida engaña: hay que mirar el **estado clínico** (sudoración, taquicardia, taquipnea), no solo el número de la escala (Merlín).' },
        { t: 'cuadro', titulo: 'Los cinco abdómenes agudos quirúrgicos', head: ['Tipo', 'Causas', 'Dolor', 'Examen'], filas: [['**Inflamatorio**', '**Apendicitis**, **colecistitis** (Murphy), **pancreatitis** (hemicinturón), diverticulitis, anexitis', 'Somático, continuo, localizado', 'Blumberg; fiebre'], ['**Obstructivo**', '**Bridas**, **hernias**, vólvulo, tumores; biliar y urinario (litiasis)', '**Cólico**, intermitente', '**Distendido**, **RHA de lucha**, falta de gases y heces, vómitos'], ['**Perforativo**', '**Úlcera** perforada, apendicitis, diverticulitis', 'Brusco, intenso, **generalizado**', '**Abdomen en tabla**, **RHA ausentes**, **Jobert** y neumoperitoneo'], ['**Hemorrágico**', '**Embarazo ectópico roto**, aneurisma de aorta, rotura de bazo, trauma', 'Brusco', '**Hipovolemia** (palidez, taquicardia, hipotensión), distensión, **matidez**'], ['**Vascular** (isquémico)', '**Isquemia mesentérica**, estrangulación, torsiones', 'Intenso, **desproporcionado al examen**', 'Al principio abdomen blando; después peritonitis']], marca: 0 },
        { t: 'paso', titulo: 'Dos situaciones que Merlín remarca', items: ['**Mujer en edad fértil**: el «**síndrome de fosa ilíaca derecha**» va de lo ginecológico a lo quirúrgico (**embarazo ectópico**, torsión o quiste de ovario, anexitis, **apendicitis**). Lo primero es pensar en **embarazo**.', '**Dolor abdominal inespecífico** (DAI): de las causas **más frecuentes** de consulta; difuso, **sin dolor focal, defensa ni rebote**, tacto rectal normal. Predomina en **mujeres jóvenes** y es un diagnóstico **por exclusión**.'] },
        { t: 'sec', n: 3 },
        { t: 'cuadro', titulo: 'Tipos de dolor', head: ['', 'Visceral', 'Somático (parietal)'], filas: [['Origen', 'Órgano cubierto por peritoneo visceral: **distensión** o contracción de una víscera hueca, distensión de la **cápsula** de un órgano macizo, isquemia, inflamación', '**Peritoneo parietal** (nervios espinales **D7–L1**), por estímulo inflamatorio: bacteriano (peritonitis) o químico (jugo gástrico)'], ['Cómo es', '**Sordo** o **cólico**, difuso, mal localizado; puede sentirse **lejos** de la víscera', '**Localizado**, de comienzo brusco e intenso, constante'], ['Movimiento', 'Inquieto, cambia de posición', '**Inmóvil**: empeora al moverse, toser y respirar'], ['Acompaña', 'Náuseas, sudoración (autonómico)', 'Defensa, Blumberg']] },
        { t: 'paso', titulo: 'Por qué duele así', items: ['Los órganos macizos (hígado, bazo, páncreas) no tienen receptores en el parénquima sino en la **cápsula**: duelen cuando la cápsula se distiende (hepatitis, congestión).', 'El **referido** se siente a distancia porque la víscera y esa zona de piel comparten **segmento medular** desde el desarrollo embriológico (dermatomas).', 'La **apendicitis** lo muestra entero: empieza **periumbilical** (visceral) y después **migra a la FID** (somático: se inflamó el peritoneo vecino).'] },
        { t: 'sec', n: 4 },
        { t: 'paso', titulo: 'Anamnesis', items: ['**ALICIA** del dolor: comienzo brusco (perforación, vascular) o progresivo (inflamatorio); tipo cólico o continuo; irradiación (hemicinturón, hombro derecho, testículo).', '**Edad**, **cirugías previas** (bridas), **alcohol**, **AINE**, litiasis conocida, **fecha de la última menstruación**.', 'Acompañantes: **vómitos** (y si alivian), fiebre, **falta de eliminación de gases y heces**, diarrea, síntomas urinarios.'] },
        { t: 'sec', n: 5 },
        { t: 'paso', titulo: 'Examen físico', items: ['**Signos vitales** y aspecto: inmóvil (peritonitis) o inquieto (cólico); deshidratación; palidez e hipotensión (hemorrágico).', '**Inspección**: distensión, cicatrices, **hernias**, equimosis (Cullen, Grey-Turner).', '**Auscultación** antes de palpar: **lucha** (obstrucción) o **silencio** (íleo, peritonitis).', '**Percusión**: timpanismo (obstrucción), **matidez** (sangre, líquido), **pérdida de la matidez hepática** (Jobert: perforación).', '**Palpación** de lo que no duele hacia lo que duele: **defensa**, contractura, **Blumberg**, puntos dolorosos.', '**Orificios herniarios** y **tacto rectal** siempre.'] },
        { t: 'maniobras', ids: ['descompresion-blumberg', 'puntos-dolorosos-abdomen'] },
        { t: 'sec', n: 6, titulo: 'Dos cuadros que se preguntan: apendicitis y pancreatitis aguda' },
        { t: 'clave', titulo: 'Apendicitis: score de Alvarado (Merlín)', items: ['**Migración** del dolor 1 · **anorexia** 1 · náuseas o vómitos 1 · **dolor en FID 2** · **Blumberg** 1 · fiebre 1 · **leucocitosis 2** · desviación a la izquierda 1 = **10**.', '≥ 7: apendicitis probable.'] },
        { t: 'def', text: '**Pancreatitis aguda** (Argente): inflamación aguda por **activación de las enzimas pancreáticas dentro de la glándula** (autodigestión), que puede extenderse a órganos vecinos y dar falla de órganos a distancia. Causas más frecuentes: **biliar** (litiasis) y **alcohólica**; otras: hipertrigliceridemia, fármacos, trauma, **CPRE** y otras posquirúrgicas. Formas: **edematosa** (la más frecuente) y **necrohemorrágica** (grave).' },
        { t: 'cuadro', titulo: 'Pancreatitis aguda: clínica y examen (Argente, clase de Merlín)', head: ['', 'Qué encuentro'], filas: [['**Dolor**', '**Epigástrico**, intenso, **transfixiante**, **en cinturón o hemicinturón izquierdo** hacia el dorso (D7–D12); continuo, 24–48 h, no cede con analgésicos comunes; tras una **comida copiosa grasa** o **alcohol**. Alivia **sentado con el tronco flexionado** (posición «mahometana» en la clase) o en gatillo de fusil'], ['**Vómitos**', 'Segundo síntoma; copiosos, **no alivian** el dolor'], ['General', 'Grave, angustiado; fiebre, taquicardia, **hipotensión**, deshidratación (tercer espacio), oliguria; **ictericia** en ~15 %'], ['Abdomen', 'Doloroso en epigastrio pero con **defensa discreta** para la intensidad del dolor: **abdomen agudo «blando»**; **RHA disminuidos** (**íleo regional**, «**asa centinela**»)'], ['**Hemorragia retroperitoneal**', 'Equimosis **periumbilical** (**Cullen**) y en los **flancos** (**Grey-Turner**): raras y graves'], ['Pulmón', '**Derrame pleural**, generalmente **izquierdo**, atelectasias, crepitantes basales'], ['Puntos', '**Punto de Desjardins** (5–7 cm del ombligo sobre la línea a la axila derecha) · **zona de Chauffard** (coledocopancreática) · **hemicinturón hiperalgésico de Kach** (Merlín)']] },
        { t: 'paso', titulo: 'Diagnóstico', items: ['**Amilasa** ≥ **3 veces** el valor normal (sube a la hora, baja desde el tercer día, cuando aparece la amilasuria); también se eleva en la úlcera perforada o la colecistitis.', '**Lipasa**: dura más y tiene **mayor sensibilidad y especificidad**: es la de elección si está disponible.', 'Leucocitosis > 15 000, **hipocalcemia**, LDH ↑; ecografía para buscar **litiasis**; **TC** para la extensión. Gravedad: **Ranson**, APACHE II, Atlanta.'] },
        { t: 'ojo', text: 'Corregí la clase de Merlín con Argente: la **lipasa** es la más **específica** (la **amilasa** es la poco específica, no al revés); la causa principal es la **biliar** junto con el **alcohol**; el derrame pleural pancreático es un **exudado** (rico en amilasa), no un trasudado.' },
        { t: 'sec', n: 7 },
        { t: 'cuadro', titulo: 'Estudios: pedir sabiendo qué busco (Merlín)', head: ['Estudio', 'Para qué'], filas: [['**Hemograma**', 'Leucocitosis con desviación (inflamatorio, perforativo); **hematocrito** (hemorrágico: baja horas después)'], ['**Amilasa y lipasa**', 'Pancreatitis'], ['**Fosfatasa alcalina, GGT**, bilirrubina', 'Vía biliar (colecistitis, colangitis)'], ['**LDH**, lactato', 'Isquemia (metabolismo anaeróbico)'], ['Urea, creatinina, glucemia, ionograma', 'Repercusión y deshidratación'], ['**Prueba de embarazo**', 'Toda mujer en edad fértil'], ['Orina', 'Litiasis o infección urinaria'], ['**Radiografía** de pie', '**Neumoperitoneo** (perforación), **niveles hidroaéreos** (obstrucción), asa centinela'], ['**Ecografía** · **TC**', 'Vesícula, líquido libre, apéndice · extensión, isquemia, páncreas']] },
        { t: 'paso', titulo: 'Causas extraabdominales que simulan', text: '**Infarto** de cara inferior, **neumonía basal**, **cetoacidosis** diabética, pielonefritis, cólico renal.' },
      ],
      oral: '«El abdomen agudo es un cuadro cuyo síntoma principal es un dolor abdominal agudo y que muchas veces exige una decisión quirúrgica. El dolor puede ser visceral, difuso y mal localizado, por distensión, isquemia o inflamación del órgano; somático, localizado y que empeora con el movimiento, por irritación del peritoneo parietal; o referido. Hay cinco tipos: inflamatorio, como la apendicitis, la colecistitis o la pancreatitis; obstructivo, por bridas o hernias, con dolor cólico, distensión, ruidos de lucha y falta de eliminación de gases; perforativo, como la úlcera perforada, con abdomen en tabla, silencio y signo de Jobert; hemorrágico, como el embarazo ectópico roto, con hipovolemia; y vascular, la isquemia mesentérica, con dolor desproporcionado al examen. Lo estudio con la anamnesis del dolor, el examen completo con tacto rectal y orificios herniarios, laboratorio, prueba de embarazo e imágenes.»',
      repreguntas: [
        { q: '¿Por qué el dolor de la apendicitis empieza en el ombligo y migra a la FID?', a: 'Empieza visceral (distensión del apéndice, mal localizado) y se vuelve somático al inflamarse el peritoneo parietal de la FID.' },
        { q: '¿Qué abdomen agudo sospechás con dolor intenso y un abdomen blando?', a: 'El vascular: isquemia mesentérica (dolor desproporcionado al examen).' },
        { q: '¿Qué pedís siempre en una mujer en edad fértil con dolor abdominal?', a: 'Prueba de embarazo (embarazo ectópico).' },
      ],
      practica: {
        choice: [
          { q: 'Dolor desproporcionado con abdomen blando:', opciones: ['Perforativo', 'Vascular (isquemia mesentérica)', 'Obstructivo', 'Inflamatorio'], ok: 1, por: 'Los signos aparecen cuando se necrosa.' },
          { q: 'Abdomen en tabla, silencio y Jobert:', opciones: ['Obstructivo', 'Perforativo', 'Hemorrágico', 'Vascular'], ok: 1, por: 'Neumoperitoneo.' },
          { q: 'Alvarado probable:', opciones: ['≥ 3', '≥ 5', '≥ 7', '10'], ok: 2, por: 'FID y leucocitosis valen 2 puntos.' },
        ],
        desarrollo: [],
      },
      fuentes: 'Instituto Merlín, «Dolor», «Dolor abdominal» y «Apendicitis», y clases grabadas «Dolor abdominal», «Motivos de consulta de digestivo» parte 2 y «Pancreatitis» · Argente-Álvarez, cap. 39-4, 42-15 (pancreatitis) y 44-1.',
    },
    {
      tema: 'peritonitis',
      grupo: 'Abdomen agudo',
      titulo: 'Peritonitis',
      porque: [
        'El peritoneo es **estéril**. Cuando una víscera se perfora o se inflama, llegan gérmenes; el peritoneo responde con **inflamación y exudado**, y el intestino se **paraliza** (íleo paralítico: silencio).',
        'Al estar inflamada la serosa parietal, **cualquier movimiento** la estira y duele: el paciente se queda quieto, la pared se contrae para protegerla (**defensa**, abdomen **en tabla**) y duele más al **soltar** (Blumberg).',
      ],
      bloques: [
        { t: 'def', text: 'Inflamación de la **serosa peritoneal**, cualquiera sea su causa (en la práctica, casi siempre infecciosa). **Plastrón**: peritonitis **localizada** en contacto con la pared anterior.' },
        {
          t: 'cuadro',
          titulo: 'Clasificación',
          head: ['Tipo', 'Qué es', 'Características'],
          filas: [
            ['**Primaria** (PBE)', '**Sin foco** intraabdominal evidente', '**Cirrosis con ascitis**; **monomicrobiana**; tratamiento **clínico**; dolor escaso, RHA presentes'],
            ['**Secundaria**', 'Por **perforación** o inflamación de una víscera (apendicitis, úlcera, colecistitis)', '**La más frecuente**; **polimicrobiana**; tratamiento **quirúrgico**'],
            ['**Terciaria**', 'Persistente o recurrente tras tratar una secundaria (Merlín)', 'Inmunosuprimidos, reoperados'],
          ],
        },
        { t: 'ojo', text: 'Ortega define la **terciaria** de otra forma: el germen llega **desde el exterior** (posquirúrgica, heridas o traumatismos abiertos). Si te la preguntan, mencioná las dos.' },
        {
          t: 'cuadro',
          titulo: 'Clínica y examen',
          head: ['', 'Hallazgos'],
          filas: [
            ['Síntomas', '**Dolor** intenso que empeora con movimientos, tos y estornudo; **fiebre** (80 %), náuseas y vómitos'],
            ['General', 'Facies dolorosa, piernas flexionadas, **taquicardia**, deshidratación, hipotensión'],
            ['Inspección', 'Abdomen plano **en tabla** o distendido, **sin movimientos respiratorios**'],
            ['Auscultación', '**Silencio abdominal** (íleo paralítico)'],
            ['Palpación', '**Defensa**, contractura; **Blumberg** (localizada) · **Gueneau de Mussy** (generalizada)'],
            ['Laboratorio', '**Leucocitosis > 15 000** con desviación a la izquierda; en la PBE, **paracentesis**'],
          ],
        },
      ],
      oral: '«La peritonitis es la inflamación de la serosa peritoneal, en general infecciosa; el plastrón es la peritonitis localizada contra la pared. Se clasifica en primaria o peritonitis bacteriana espontánea, sin foco evidente, típica del cirrótico con ascitis, monomicrobiana y de tratamiento clínico; secundaria, la más frecuente, por perforación o inflamación de una víscera, polimicrobiana y quirúrgica; y terciaria, persistente después de tratar una secundaria. Se manifiesta con dolor intenso que empeora con el movimiento y la tos, fiebre, náuseas y vómitos. Al examen el paciente está quieto, taquicárdico, con abdomen en tabla que no se mueve con la respiración, silencio abdominal, defensa y dolor a la descompresión, localizado —Blumberg— o generalizado —Gueneau de Mussy—. Hay leucocitosis con desviación a la izquierda.»',
      repreguntas: [
        { q: '¿Qué diferencia la peritonitis primaria de la secundaria?', a: 'La primaria no tiene foco (cirrótico con ascitis), es monomicrobiana y clínica; la secundaria tiene foco (perforación), es polimicrobiana y quirúrgica.' },
        { q: '¿Por qué hay silencio abdominal?', a: 'La inflamación del peritoneo paraliza el intestino: íleo paralítico.' },
        { q: '¿Qué es el signo de Gueneau de Mussy?', a: 'Dolor a la descompresión en todo el abdomen: peritonitis generalizada.' },
      ],
      practica: {
        choice: [
          { q: 'Peritonitis más frecuente:', opciones: ['Primaria (PBE)', 'Secundaria (perforación)', 'Terciaria', 'Tuberculosa'], ok: 1, por: 'Es quirúrgica.' },
          { q: 'Signo de peritonitis generalizada:', opciones: ['Murphy', 'Gueneau de Mussy', 'McBurney', 'Courvoisier'], ok: 1, por: 'Blumberg: localizada.' },
        ],
        desarrollo: [],
      },
      fuentes: 'Apunte de Ortega, pp. 383–384 · Instituto Merlín, «Íleo, SMA y peritonitis» · Argente-Álvarez, cap. 42-10.',
    },
  ],
  noOlvidar: [
    { q: 'Visceral vs somático', a: 'Difuso, mal localizado (órgano) vs localizado, empeora al moverse (peritoneo parietal).' },
    { q: 'Cinco abdómenes agudos', a: 'Inflamatorio, obstructivo, perforativo, hemorrágico, vascular.' },
    { q: 'Obstructivo', a: 'Cólico, distensión, RHA de lucha, sin gases ni heces, vómitos.' },
    { q: 'Perforativo', a: 'Tabla, silencio, Jobert, neumoperitoneo.' },
    { q: 'Vascular', a: 'Dolor desproporcionado a un abdomen blando.' },
    { q: 'Alvarado', a: 'Migración, anorexia, náuseas, FID (2), Blumberg, fiebre, leucocitosis (2), desviación. ≥ 7 probable.' },
    { q: 'Peritonitis', a: 'Primaria (PBE, cirrótico, clínica) · secundaria (perforación, quirúrgica, la más frecuente) · terciaria.' },
    { q: 'Signos peritoneales', a: 'Defensa, tabla, Blumberg, Gueneau de Mussy, silencio abdominal.' },
  ],
};
