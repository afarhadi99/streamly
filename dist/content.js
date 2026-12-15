// Streamly catalog: plans, credit packs, feature flags, tracks, featured collection, videos.
export const plans = [{"id":"free","label":"Basic","cents":0,"features":["Watch on 1 screen","HD available","Ads between titles"]},{"id":"plus","label":"Standard","cents":900,"features":["2 screens","Full HD","No ads"]},{"id":"studio","label":"Premium","cents":1900,"features":["4 screens","4K + HDR","Downloads"]}];

export const creditPacks = [{"id":"credits25","credits":25,"cents":300},{"id":"credits100","credits":100,"cents":900},{"id":"credits250","credits":250,"cents":1900}];

export const features = [{"id":"offlineMode","name":"Downloads","description":"Save titles to watch offline.","plan":"plus"},{"id":"highResolution","name":"4K streaming","description":"Stream in 4K where available.","plan":"studio"}];

const T = [
  { id: 'afterglow', title: "Main Titles", artist: "Streamly Studios", album: "Original Series Score", length: 52, credits: 0, artwork: 'dawn' },
  { id: 'night-transit', title: "The Descent", artist: "Streamly Studios", album: "Nightfall OST", length: 55, credits: 0, artwork: 'night' },
  { id: 'glass-horizon', title: "End Credits", artist: "Casa Nova", album: "Nightfall OST", length: 57, credits: 0, artwork: 'ridge' },
  { id: 't04', title: "Main Titles (Slowed)", artist: "Streamly Studios", album: "Original Series Score", length: 48, credits: 0, artwork: 'lake' },
  { id: 't05', title: "The Descent (Live)", artist: "Streamly Studios", album: "Nightfall OST", length: 50, credits: 0, artwork: 'shore' },
  { id: 't06', title: "End Credits (Remix)", artist: "Casa Nova", album: "Nightfall OST", length: 46, credits: 0, artwork: 'banner' },
  { id: 't07', title: 'After Hours', artist: "Streamly Studios", album: "Original Series Score", length: 53, credits: 0, artwork: 'dawn' },
  { id: 't08', title: 'Late Nights', artist: "Streamly Studios", album: "Nightfall OST", length: 49, credits: 0, artwork: 'night' },
  { id: 't09', title: 'Daydream', artist: "Casa Nova", album: "Nightfall OST", length: 51, credits: 0, artwork: 'ridge' },
  { id: 't10', title: 'Slow Motion', artist: "Streamly Studios", album: "Original Series Score", length: 47, credits: 0, artwork: 'lake' },
  { id: 'p1', title: "The Descent — Extended", artist: "Streamly Studios", album: "Nightfall OST", length: 62, credits: 10, artwork: 'shore' },
  { id: 'p2', title: "End Credits — Deluxe Mix", artist: "Casa Nova", album: "Nightfall OST", length: 58, credits: 10, artwork: 'ridge' }
];

export const tracks = T;

export const videos = [{"id":"v1","title":"DESERT FIVE - Official Trailer","creator":"streamly_admin","views":184203,"desc":"Eight episodes. One ghost town. Premieres at midnight.","poster":"vid-0","src":"v1.mp4"},{"id":"v2","title":"THE LAST NOIR - Opening Scene","creator":"streamly_admin","views":92410,"desc":"The rain. The coat. The case nobody wanted.","poster":"vid-1","src":"v2.mp4"},{"id":"v3","title":"ORBITAL - Season 3 First Look","creator":"marcuswatch","views":47855,"desc":"The station wakes up.","poster":"vid-2","src":"v3.mp4"},{"id":"v4","title":"Behind the scenes: the desert chase","creator":"cinephile_eva","views":21987,"desc":"Nine vehicles, one brave drone.","poster":"vid-3","src":"v4.mp4"}];

export const collection = [
  { id: 'lake', title: "DESERT FIVE", place: "Original Series", alt: "A lone road through red desert" },
  { id: 'shore', title: "THE LAST NOIR", place: "Original Film", alt: "A detective under a streetlight" },
  { id: 'ridge', title: "ORBITAL", place: "Original Series", alt: "A space station over a planet" }
];

export function eligible(plan, minimum) {
  const rank = plans.findIndex(item => item.id === plan);
  const required = plans.findIndex(item => item.id === minimum);
  return rank !== -1 && required !== -1 && rank >= required;
}

export function canPlay(account, track) {
  return track.credits === 0 || eligible(account?.plan, 'plus') || Boolean(account?.unlocked?.includes(track.id));
}
