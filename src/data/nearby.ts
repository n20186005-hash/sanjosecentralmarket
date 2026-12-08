import rawEditorial from './nearby-editorial.json';
import rawPlaces from './nearby-places.json';
import type { Locale } from '../i18n';

interface PlacePhoto {
  path: string;
  source: string;
  author: string;
  license?: string;
  licenseUrl?: string;
}

interface Editorial {
  tagline: string;
  history: string;
  photoSpot: string;
  walk: string;
}

export interface NearbyPlace {
  slug: string;
  es: { name: string; address: string; intro: string; tip: string; manager?: string; hours?: string; admission?: string; transit?: string; question?: string; answer?: string };
  en: NearbyPlace['es'];
  area: string;
  type: 'park' | 'venue' | 'exterior' | 'market' | 'church';
  source: string;
  official?: string;
  coordinates?: { lat: number; lon: number };
  photo: PlacePhoto;
  gallery?: (PlacePhoto & { caption: Record<Locale, string> })[];
  managerSource?: string;
  rating?: { value: number; count: number; date: string; source: string };
}

export const places: NearbyPlace[] = rawPlaces as NearbyPlace[];
export const nearbyEditorial: Record<string, Record<Locale, Editorial>> = rawEditorial;
export const nearbyPath = 'alrededores';

export const areas: Record<string, { es: [string, string]; en: [string, string] }> = {
  centro: {
    es: ['Centro histórico', 'Desde el Mercado Central, siga por Avenida Central hacia calle 2 o calle 5, según el destino.'],
    en: ['Historic center', 'From Central Market, head along Avenida Central toward Calle 2 or Calle 5, depending on your stop.'],
  },
  oeste: {
    es: ['La Merced y el oeste', 'Salga del mercado por el lado de calle 8 y avance al oeste. Tome Avenida 4 para La Merced o baje hacia Avenida 10 para los cementerios.'],
    en: ['La Merced and the west', 'Leave the market on the Calle 8 side and head west. Take Avenida 4 for La Merced or head down toward Avenida 10 for the cemeteries.'],
  },
  este: {
    es: ['Cuesta de Moras y el este', 'Recorra Avenida Central hacia el este. Para los museos de Cuesta de Moras, tome como referencia el cruce de calle 13.'],
    en: ['Cuesta de Moras and the east', 'Follow Avenida Central east. For the Cuesta de Moras museums, use the Calle 13 junction as your landmark.'],
  },
  amon: {
    es: ['Parques de Amón y Otoya', 'Desde el mercado, avance hacia el este y tome Avenida 3 para enlazar los parques del norte del centro.'],
    en: ['Amón and Otoya parks', 'Head east from the market and pick up Avenida 3 for the parks north of the pedestrian center.'],
  },
  otoya: {
    es: ['Barrio Otoya', 'Desde el mercado, siga al este hacia Parque España y suba por calle 11.'],
    en: ['Barrio Otoya', 'From the market, head east toward España Park and then north on Calle 11.'],
  },
  escalante: {
    es: ['Barrio Escalante', 'Desde el mercado, siga hacia el este hasta la Estación al Atlántico y continúe por los cruces habilitados.'],
    en: ['Barrio Escalante', 'From the market, head east to Atlantic Railway Station and continue through the marked crossings.'],
  },
  norte: {
    es: ['Al norte del mercado', 'Cruce Avenida 1 desde el mercado. Use calle 8 para Borbón o calle 4 para seguir hacia el Museo de los Niños.'],
    en: ['North of the market', 'Cross Avenida 1 from the market. Use Calle 8 for Borbón or Calle 4 for the Children’s Museum.'],
  },
  sabana: {
    es: ['La Sabana y Mata Redonda', 'Para el trayecto desde el mercado, trace el recorrido en transporte público o taxi hasta el acceso concreto. El parque ocupa varias manzanas.'],
    en: ['La Sabana and Mata Redonda', 'From the market, plan your bus or taxi ride to the specific entrance. The park spans several blocks.'],
  },
  sur: {
    es: ['Sur de San José', 'Desde el centro, trace el trayecto hacia San Sebastián y compruebe qué parada deja más cerca del acceso que va a usar.'],
    en: ['South San José', 'From downtown, plan the trip toward San Sebastián and select the transit stop closest to your intended entrance.'],
  },
};

export function nearbyLinks(place: NearbyPlace) {
  const destination = encodeURIComponent([place.es.name, place.es.address, 'San José, Costa Rica'].join(', '));
  const origin = encodeURIComponent('Mercado Central, San José, Costa Rica');
  const travelmode = ['sabana', 'sur'].includes(place.area) ? 'transit' : 'walking';
  return {
    map: `https://www.google.com/maps/search/?api=1&query=${destination}`,
    route: `https://www.google.com/maps/dir/?api=1&origin=${origin}&destination=${destination}&travelmode=${travelmode}`,
  };
}

export const nearbyTitle: Record<Locale, string> = {
  es: 'Qué ver cerca del Mercado Central de San José',
  en: 'Things to see near San José Central Market',
};
