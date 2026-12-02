import type { ApunteUnidad } from './tipos';

/*
 * SOMA: exploración articular — apunte para el oral.
 * Base: Argente-Álvarez cap. 23 («Sistema osteoarticulomuscular») y su video 4 de maniobras,
 * con la indicación de Ortega sobre las maniobras de rodilla (clase «meníngeo-osteoarticular», 46:17).
 */
export const apunte: ApunteUnidad = {
  unidad: 'soma',
  temas: [
    {
      tema: 'ef-articulaciones',
      grupo: 'SOMA',
      titulo: 'Exploración física de las articulaciones',
      porque: [
        'Cada maniobra **estira, comprime o tensiona** una estructura concreta (un ligamento, un menisco, una raíz nerviosa) y la respuesta —dolor o movimiento anormal— dice **qué estructura** está lesionada.',
        'Comparar **movilidad activa** (la hace el paciente) con **pasiva** (la hace el médico) separa el problema **articular** (ambas limitadas) del **neurológico o tendinoso** (activa perdida, pasiva conservada).',
      ],
      bloques: [
        { t: 'sec', n: 1, titulo: 'Sistemática de cada articulación' },
        {
          t: 'paso',
          titulo: 'Sistemática',
          ordenada: true,
          items: [
            '**Inspección**: actitud, deformidades, **tumefacción**, color (eritema), atrofia muscular; siempre **comparando con el lado opuesto**.',
            '**Palpación**: **temperatura**, **dolor**, **derrame**, engrosamiento sinovial, crepitación.',
            '**Movilidad activa** y luego **pasiva**, en todos los ejes.',
            '**Maniobras específicas** de cada articulación.',
          ],
        },
        { t: 'ojo', text: '**Activa perdida con pasiva conservada**: causa **neurológica** (paresia) o **rotura tendinosa** (manguito rotador). **Ambas limitadas**: causa **articular**.' },
        { t: 'sec', n: 2, titulo: 'Columna' },
        { t: 'cuadro', head: ['Sector', 'Maniobra', 'Cómo (Ortega pp. 57–59, Argente cap. 23)', 'Positiva'], filas: [['**Cervical**', '**Spurling**', 'Sentado; desde atrás, comprimir la cabeza hacia abajo y lateralizarla', 'Dolor o parestesias en el brazo: **raíz cervical** comprimida en el agujero de conjunción'], ['', '**Valsalva** · **Naffziger-Jones**', 'Pujar con la glotis cerrada · comprimir las yugulares (sube la presión intratecal)', 'Dolor radicular en el brazo · dolor cervical'], ['', '**Adson**', 'Brazo en abducción, extensión y rotación externa; inspirar hondo y girar la cabeza hacia ese lado', '**Pulso radial** disminuye o desaparece: compresión de la **subclavia** (desfiladero torácico)'], ['**Dorsal**', '**Adams**', 'De pie, flexionar el tronco tratando de tocar los pies; mirar escápulas y giba', 'La giba persiste: escoliosis **estructural** (la funcional se corrige)'], ['**Lumbar**', '**Schober**', 'Marca en L5 y otra 10 cm arriba; flexión máxima', 'La distancia aumenta **menos de 3 cm**: rigidez (**espondilitis**; sirve más para el seguimiento)'], ['', '**Lasègue**', 'Decúbito dorsal; elevar la pierna extendida tomando el talón', 'Dolor o parestesias en banda **antes de los 70°**: **ciática** (hernia de disco). Después de 70° puede doler la cadera o la sacroilíaca'], ['', '**Bragard**', 'Tras un Lasègue positivo, bajar la pierna hasta que no duela y dorsiflexionar el pie', 'Reaparece el dolor: **radiculitis**'], ['', '**Lasègue posterior** (invertido)', 'Decúbito ventral; extender el muslo con la rodilla flexionada', 'Dolor en la cara **anterior del muslo**: raíz **L4** (crural)'], ['', '**Neri** (y reforzada)', 'Sentado; flexionar pasivamente la cabeza (reforzada: con la pierna elevada)', 'Dolor radicular en el miembro inferior'], ['', '**Goldthwait**', 'Elevar la pierna extendida con la otra mano en la región lumbar, para notar cuándo empieza a moverse la columna', 'Hasta los **70°** la columna no se mueve; el dolor lumbar que aparece **cuando empieza a moverse** indica compromiso de la **columna lumbar** (válida si caderas y sacroilíacas no duelen). Si duele **antes** de los 70°, con la columna quieta, orienta a **simulación** (video 4 de Argente)']] },
        { t: 'sec', n: 3, titulo: 'Cadera y sacroilíacas' },
        { t: 'cuadro', head: ['Maniobra', 'Cómo', 'Positiva'], filas: [['**Trendelenburg**', 'De pie sobre una sola pierna', 'La hemipelvis del lado **no apoyado desciende**: debilidad del **glúteo medio**, coxalgia, coxa vara, luxación congénita'], ['**Thomas**', 'Decúbito dorsal; flexionar al máximo un miembro (muslo sobre abdomen) y mirar el otro', 'El miembro extendido **se flexiona**: **flexo de cadera** (contractura)'], ['**Patrick (FABERE)**', 'Pierna en «4» (flexión, abducción, rotación externa); presionar la rodilla hacia la camilla', 'Dolor inguinal: **cadera** · dolor posterior: **sacroilíaca**'], ['**Volkmann** (apertura) · **Erichsen** (cierre)', 'Presionar las espinas ilíacas anterosuperiores hacia afuera y abajo · comprimirlas hacia adentro', 'Dolor sacroilíaco: **sacroileítis**'], ['**Gaenslen**', 'Una pierna colgando fuera de la camilla en extensión y la otra flexionada', 'Dolor en la sacroilíaca']] },
        { t: 'sec', n: 4, titulo: 'Rodilla y tobillo (las más preguntadas)' },
        { t: 'cuadro', head: ['Maniobra', 'Cómo (Ortega pp. 60–62)', 'Positiva'], filas: [['**Choque rotuliano** (témpano)', 'Una pinza fija arriba de la rótula y la otra arrastra el líquido desde abajo; con el índice se **deprime la rótula**', 'La rótula «golpea» el fémur y rebota: **derrame** articular'], ['**Cajón** anterior y posterior', 'Rodilla a 90°, el médico se sienta sobre el pie; tirar de la tibia hacia adelante o empujarla hacia atrás', 'Desplazamiento **> 1,5 cm** adelante: **cruzado anterior** · **> 1 cm** atrás: **cruzado posterior**'], ['**Bostezo** interno y externo', 'Rodilla extendida; una mano en el muslo y otra en el maléolo, forzar el valgo o el varo', 'Se abre la interlínea: **ligamento lateral interno** (valgo) o **externo** (varo)'], ['**McMurray**', 'Rodilla y cadera flexionadas; rotar la pierna y extender lentamente palpando la interlínea', '**Chasquido** o dolor: **menisco** (rotación interna → externo; externa → interno)'], ['**Apley**', 'Decúbito ventral, rodilla a 90°; comprimir y rotar', 'Dolor: **menisco**'], ['**Moragas**', 'Pierna en «4»; pulgar en la interlínea medial, índice en la lateral, forzar el varo', 'Dolor y rechazo del índice: **menisco externo**'], ['**Aprensión rotuliana**', 'Rodilla extendida; empujar la rótula hacia afuera', 'El paciente se defiende: **inestabilidad o luxación** de rótula'], ['**Thompson**', 'Decúbito ventral; apretar la pantorrilla', 'No hay flexión plantar: **rotura del tendón de Aquiles**']] },
        { t: 'paso', titulo: 'Inspección de la rodilla', text: '**Genu valgum** (rodillas juntas, pies separados: en «X»), **genu varum** (rodillas separadas: en paréntesis), **genu recurvatum** (hiperextensión) y **genu flexum** (flexión); calor, tumefacción y borramiento de los relieves (derrame).' },
        { t: 'sec', n: 5, titulo: 'Miembro superior' },
        { t: 'cuadro', head: ['Región', 'Maniobra', 'Positiva'], filas: [['**Hombro**', '**Caída del brazo**: sostener el brazo a 90° de abducción (luego contra resistencia)', 'El brazo cae: rotura del **supraespinoso** (manguito rotador)'], ['**Codo**', '**Cozen**: extender la muñeca contra resistencia con el codo fijo · **Cozen invertida**: flexionarla', 'Dolor en el **epicóndilo**: codo de **tenista** · en la **epitróclea**: codo de **golfista**'], ['**Muñeca**', '**Finkelstein**: pulgar dentro del puño y desviación cubital', 'Dolor en el primer compartimento dorsal: tenosinovitis de **De Quervain**'], ['', '**Phalen**: flexión máxima de ambas muñecas (dorsos enfrentados) 1–2 minutos', 'Parestesias en el territorio del **mediano**: **túnel carpiano**'], ['', '**Tinel**: percutir el **mediano** en la cara palmar de la muñeca', 'Hormigueo o «corriente» en pulgar, índice, medio y mitad del anular: **túnel carpiano**']] },
        { t: 'ojo', text: 'Túnel carpiano (Argente): es el atrapamiento **más frecuente**; causas: AR, **hipotiroidismo**, **diabetes**, amiloidosis, **embarazo**, acromegalia, ocupacional. Da parestesias del mediano que empeoran **de noche** y al pelar papas, escurrir ropa o coser. El apunte de Ortega describe el **Tinel** percutiendo el **cubital** en el codo (canal cubital): el signo de Tinel es la percusión sobre **cualquier nervio** atrapado; en el túnel carpiano se percute el **mediano** en la muñeca.' },
        { t: 'sec', n: 6, titulo: 'Para el oral' },
        { t: 'clave', titulo: 'Para el oral', items: ['Ortega avisó en clase que **las maniobras de rodilla** son las que más preguntan: cajón, bostezo, McMurray y choque rotuliano.'] },
        { t: 'maniobras', ids: ['cajon-rodilla', 'bostezo-rodilla', 'mcmurray', 'apley', 'choque-rotuliano', 'thompson', 'lasegue', 'lasegue-invertido', 'bragard', 'neri', 'goldthwait', 'schober', 'adams', 'spurling', 'valsalva-cervical', 'naffziger', 'adson', 'patrick-fabere', 'thomas', 'volkmann', 'erichsen', 'gaenslen', 'caida-brazo', 'phalen', 'tinel'] },
      ],
      oral: '«La exploración articular sigue una sistemática: inspección, comparando siempre con el lado opuesto —actitud, deformidades, tumefacción, eritema y atrofia—; palpación —temperatura, dolor, derrame y crepitación—; movilidad activa y pasiva en todos los ejes; y maniobras específicas. Si la activa está perdida y la pasiva conservada, la causa es neurológica o una rotura tendinosa; si ambas están limitadas, es articular. Las maniobras principales son: Spurling para la raíz cervical; Lasègue y Neri para el ciático; la caída del brazo para el supraespinoso; Cozen para la epicondilitis; Phalen y Tinel para el túnel carpiano; Patrick para la sacroilíaca y la cadera; y en la rodilla, el cajón para los cruzados, el bostezo para los colaterales, McMurray para los meniscos y el choque rotuliano para el derrame. Thompson explora el tendón de Aquiles.»',
      repreguntas: [
        { q: '¿Qué explora la maniobra del cajón anterior?', a: 'El ligamento cruzado anterior.' },
        { q: '¿Cómo buscás un derrame de rodilla?', a: 'Con el choque rotuliano: la rótula se hunde y rebota.' },
        { q: '¿Qué maniobras usás para el túnel carpiano?', a: 'Phalen y Tinel.' },
        { q: '¿Qué indica un Lasègue positivo?', a: 'Compromiso del nervio ciático (hernia de disco lumbar).' },
      ],
      practica: {
        choice: [
          { q: 'Prueba del cajón de la rodilla:', opciones: ['Meniscos', 'Ligamentos cruzados', 'Colaterales', 'Derrame'], ok: 1, por: 'Bostezo: colaterales · McMurray: meniscos · choque rotuliano: derrame.' },
          { q: 'Lasègue positivo:', opciones: ['Escoliosis', 'Compromiso ciático (radicular)', 'Síndrome del túnel carpiano', 'Epicondilitis'], ok: 1, por: 'Adams: escoliosis; Phalen y Tinel: carpiano.' },
          { q: 'Movilidad activa perdida con pasiva conservada:', opciones: ['Artrosis', 'Causa neurológica o rotura tendinosa', 'Anquilosis', 'Derrame'], ok: 1, por: 'Si se pierden ambas: problema articular.' },
        ],
        desarrollo: [],
      },
      fuentes: 'Apunte de Ortega, «Sistema osteomioarticular», pp. 57–63 · Argente-Álvarez, cap. 23 y video 4 (sistema osteoarticulomuscular) · Clase de Ortega, meníngeo y osteoarticular (46:17).',
    },
  ],
  noOlvidar: [
    { q: 'Sistemática', a: 'Inspección, palpación, movilidad activa y pasiva, maniobras; comparar lados.' },
    { q: 'Activa vs pasiva', a: 'Solo la activa perdida: neurológica o tendón roto.' },
    { q: 'Rodilla', a: 'Cajón (cruzados), bostezo (colaterales), McMurray (meniscos), choque rotuliano (derrame).' },
    { q: 'Columna', a: 'Spurling (cervical), Lasègue y Neri (ciático), Adams (escoliosis).' },
    { q: 'Miembro superior', a: 'Caída del brazo (supraespinoso), Cozen (epicóndilo), Phalen y Tinel (carpiano).' },
  ],
};
