import { nearbyPath } from './nearby';

export const amonWalkPath = nearbyPath + '/ruta-amon-otoya-escalante';

export const amonWalk = {
  es: {
    title: 'Ruta a pie por Barrio Amón, Otoya y Escalante',
    description: 'Desde el Mercado Central de San José, enlace parques, casas patrimoniales, galerías y museos en tres tramos hasta Barrio Escalante.',
    planning: 'Reserve media jornada si quiere entrar a una galería y a un museo. Si dispone de menos tiempo, haga el primer tramo o empiece en el Parque Nacional. Consulte la agenda de cada recinto antes de salir, sobre todo en lunes y feriados.',
    start: 'Desde el Mercado Central, siga por Avenida Central hacia el este. Suba por calle 7 hasta Avenida 3 para comenzar en el Parque Morazán.',
    stages: [
      { title: 'Barrio Amón y sus parques', directions: 'Desde el templete de Morazán suba por calle 7 hacia avenida 5 para ver la casa de la Alianza Francesa. Siga al este por avenida 5 hacia el Edificio Metálico y el Parque España.', moment: 'Compare el uso residencial de la sede de la Alianza con la estructura metálica de la escuela. Tome la foto de la escuela desde el parque, sin bloquear la acera.' },
      { title: 'Otoya, casas y galerías', directions: 'Desde el Parque España, pase por Casa Amarilla en avenida 7 y calle 11. Siga al norte por calle 11 hasta avenida 9 para llegar a Casa Talentum. Después, regrese hacia avenida 7 y siga al sureste hacia el CENAC y el Parque Nacional.', moment: 'En Casa Talentum, mire las columnas del corredor antes de entrar. Si el tiempo apremia, elija una exposición entre Talentum y el Museo de Arte y Diseño Contemporáneo.' },
      { title: 'De la estación a Escalante', directions: 'Salga del Parque Nacional por avenida 3 hacia la Estación al Atlántico. Tome los cruces señalizados hacia avenida 5 y siga al Parque Francia. Desde el parque, suba hacia la iglesia Santa Teresita para llegar al museo Calderón Guardia. Termine en el Farolito.', moment: 'El museo aporta el contexto de las reformas sociales; el Farolito permite cerrar el paseo con una exposición o actividad de su agenda. El Parque Francia es una pausa antes de las visitas interiores.' },
    ],
    return: 'Para volver al centro, el Centro Cultural de España señala el bus San José–Barrio Escalante–UCR y la parada junto al Fresh Market de Escalante. Compruebe el sentido del recorrido antes de subir.',
  },
  en: {
    title: 'Walking route through Barrio Amón, Otoya and Escalante',
    description: 'Starting at San José Central Market, link parks, heritage houses, galleries and museums in three stages on the way to Barrio Escalante.',
    planning: 'Set aside half a day if you want to visit a gallery and a museum. For a shorter outing, walk the first stage or start at National Park. Check venue programmes before leaving, especially on Mondays and holidays.',
    start: 'From Central Market, walk east on Avenida Central. Head north on Calle 7 to Avenida 3 to start at Morazán Park.',
    stages: [
      { title: 'Barrio Amón and its parks', directions: 'From the Morazán bandstand, head north on Calle 7 to Avenida 5 for the Alliance Française house. Continue east on Avenida 5 toward the Metal Building and España Park.', moment: 'Compare the Alliance’s former residence with the school’s metal structure. Take your photo of the school from the park and leave the sidewalk clear.' },
      { title: 'Otoya’s homes and galleries', directions: 'From España Park, pass Casa Amarilla at Avenida 7 and Calle 11. Follow Calle 11 north to Avenida 9 for Casa Talentum. Then retrace your steps toward Avenida 7 and head southeast to CENAC and National Park.', moment: 'At Casa Talentum, look at the veranda columns before going inside. If time is short, choose an exhibition at either Talentum or the Museum of Contemporary Art and Design.' },
      { title: 'From the railway station to Escalante', directions: 'Leave National Park along Avenida 3 toward Atlantic Railway Station. Use the marked crossings toward Avenida 5 and carry on to France Park. From the park, head north toward Santa Teresita Church for the Calderón Guardia Museum. Finish at El Farolito.', moment: 'The museum explains the context of the social reforms. At El Farolito, end the walk with an exhibition or scheduled event. France Park makes a good break before the indoor visits.' },
    ],
    return: 'For the return downtown, the Spanish Cultural Centre lists the San José–Barrio Escalante–UCR bus and the stop by Fresh Market in Escalante. Check the direction before boarding.',
  },
};

export const amonStages = [
  ['parque-morazan', 'alianza-francesa', 'edificio-metalico', 'parque-espana'],
  ['casa-amarilla', 'casa-talentum', 'museo-arte-diseno', 'parque-nacional'],
  ['estacion-atlantico', 'parque-francia', 'calderon-guardia', 'el-farolito'],
];

export const amonWalkStops = new Set(amonStages.flat());
