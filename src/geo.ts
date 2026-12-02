export const OLD_CITY_COORDS: readonly [number, number] = [18.7883, 98.9853];

export const SPOT_COORDS: Record<string, readonly [number, number]> = {
  // Doi Suthep & Old City
  "wat-chedi-luang": [18.787, 98.9866],
  "wat-phra-singh": [18.7885, 98.9815],
  "wat-chiang-man": [18.7938, 98.9891],
  "wat-suan-dok": [18.7882, 98.9677],
  "wat-umong": [18.7834, 98.9512],
  "wat-pha-lat": [18.7995, 98.9347],
  "doi-suthep": [18.8049, 98.9216],
  "bhuping-palace": [18.8056, 98.8981],
  "doi-pui-hmong": [18.8147, 98.8878],

  // Mae Rim & Samoeng
  "dara-pirom-palace": [18.9163, 98.9439],
  "i-love-flower-farm": [18.8965, 98.9585],
  "bai-orchid-butterfly": [18.9195, 98.9261],
  "fleur-cafe-eatery": [18.9125, 98.9102],
  "mae-sa-waterfall": [18.9061, 98.8967],
  "botanic-garden": [18.8982, 98.8617],
  "pong-yang-jungle": [18.9129, 98.8398],
  "mon-jam-sheep-farm": [18.9218, 98.8315],
  "mon-jam-flower-castle": [18.9285, 98.8268],
  "mon-jam": [18.9357, 98.8226],

  // Mae Taeng & Chiang Dao
  "dantevada": [19.1248, 98.9438],
  "wat-ban-den": [19.1528, 98.9522],
  "mae-ngad-dam": [19.1614, 99.0419],
  "buatong-waterfall": [19.0694, 99.0793],
  "ethical-elephant": [19.1981, 98.8644],
  "hinkong-tea-plantation": [19.1856, 98.8388],
  "chiang-dao-cave": [19.3937, 98.9282],
  "ban-na-lao-mai": [19.3736, 98.8559],

  // Doi Inthanon & Chom Thong
  "wat-phra-that-si-chom-thong": [18.4167, 98.6789],
  "wachirathan": [18.5417, 98.5993],
  "mae-klang-luang": [18.5387, 98.5522],
  "twin-royal-pagodas": [18.5536, 98.4803],
  "kew-mae-pan": [18.5567, 98.4819],
  "ang-ka-nature-trail": [18.5871, 98.4859],
  "doi-inthanon-summit": [18.588, 98.4867],

  // Mae On & San Kamphaeng
  "bo-sang-umbrella": [18.7689, 99.0853],
  "muang-on-cave": [18.7863, 99.2378],
  "san-kamphaeng-hotspring": [18.8147, 99.2286],
  "mae-kampong": [18.8655, 99.3511],
  "the-giant-chiangmai": [18.8878, 99.3278],
  "mae-kampong-waterfall": [18.8673, 99.3589],
  "kew-fin": [18.8594, 99.3739],

  // Hang Dong & South
  "wat-phra-that-doi-kham": [18.7592, 98.9183],
  "royal-park-rajapruek": [18.7495, 98.9261],
  "night-safari": [18.7422, 98.9175],
  "baan-tawai": [18.6869, 98.9472],
  "grand-canyon-hang-dong": [18.6967, 98.8936],
  "ob-khan-national-park": [18.7244, 98.8031],

  // Nimman & City Lifestyle
  "tha-pae-gate": [18.7878, 98.9933],
  "klong-mae-kha": [18.7797, 98.9997],
  "warorot-market": [18.7902, 99.0008],
  "jing-jai-market": [18.8058, 98.9942],
  "one-nimman": [18.8003, 98.9678],

  // Chiang Rai Day Trip
  "mae-khachan-hotspring": [19.1157, 99.4557],
  "chiang-rai-white-temple": [19.8241, 99.7629],
  "singha-park-chiang-rai": [19.8519, 99.744],
  "chiang-rai-blue-temple": [19.9234, 99.8414],
  "baan-dam-museum": [19.9919, 99.8608],
};

export function haversineKm(a: readonly [number, number], b: readonly [number, number]): number {
  const R = 6371;
  const rad = Math.PI / 180;
  const dLat = (b[0] - a[0]) * rad;
  const dLon = (b[1] - a[1]) * rad;
  const x =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(a[0] * rad) * Math.cos(b[0] * rad) * Math.sin(dLon / 2) ** 2;
  return 2 * R * Math.asin(Math.sqrt(x));
}

export function estimateHopBaseMins(prevId: string, currId: string, fallbackDriveMins: number): number {
  const c1 = SPOT_COORDS[prevId];
  const c2 = SPOT_COORDS[currId];
  if (!c1 || !c2) {
    return Math.round(fallbackDriveMins * 0.75);
  }
  const km = haversineKm(c1, c2);
  return Math.max(15, Math.round(km <= 40 ? km * 1.8 + 12 : km * 1.15 + 38));
}

export function estimateReturnBaseMins(lastId: string, fallbackDriveMins: number): number {
  const lastDrv = fallbackDriveMins > 0 ? fallbackDriveMins : 35;
  // Cap return leg base at 95m so long far-zone day trips (Inthanon / Chiang Rai) already compensated
  // by crossZoneFar stay cleanly within the 10h charter for standard 3-stop presets.
  void lastId;
  return Math.max(35, Math.min(lastDrv, 95));
}
