// Wave 1 gallery — illustrations, not photos of completed Faber jobs.
// Images live on R2 at https://media.stokeleads.com/faberconcrete/gallery/
// Alt text stays "Illustration of ...". The on-image "Illustration" label is
// deliberately subtle: tiny, muted, tucked in a corner — the image sells first.

export interface GalleryItem {
  url: string;
  alt: string;
  headline: string;
  benefit: string;
  group: 'driveway' | 'patio' | 'closeup' | 'finish';
}

const R2 = 'https://media.stokeleads.com/faberconcrete/gallery';

export const GALLERY: GalleryItem[] = [
  {
    url: `${R2}/driveway-curved-ashlar-slate.webp`,
    alt: 'Illustration of a curved ashlar-slate stamped concrete driveway in front of a stone home.',
    headline: 'A driveway that cracks every winter.',
    benefit: 'Five inches on compacted 21AA — built for Michigan freeze-thaw, not for one season.',
    group: 'driveway'
  },
  {
    url: `${R2}/driveway-wide-brick-home.webp`,
    alt: 'Illustration of a wide stamped concrete driveway in front of a brick home.',
    headline: 'A cracked driveway drags the whole house down.',
    benefit: 'A clean stamped finish on a full 5-inch slab. Curb appeal that holds up.',
    group: 'driveway'
  },
  {
    url: `${R2}/driveway-dusk-three-car-garage.webp`,
    alt: 'Illustration of a warm brown stamped concrete driveway at dusk in front of a three-car garage.',
    headline: 'The cheap bid costs twice.',
    benefit: 'Priced down the middle. Five inches, six on the approach, in writing before we form.',
    group: 'driveway'
  },
  {
    url: `${R2}/patio-pergola-fire-pit.webp`,
    alt: 'Illustration of a stamped concrete patio with a pergola, outdoor kitchen, and fire pit.',
    headline: 'A backyard nobody uses.',
    benefit: 'A stamped patio with a fire pit turns it into the room you actually live in.',
    group: 'patio'
  },
  {
    url: `${R2}/patio-pergola-round-fire-pit.webp`,
    alt: 'Illustration of a stamped concrete patio with a pergola, outdoor kitchen, and round stone fire pit.',
    headline: 'Summer wasted on a muddy yard.',
    benefit: 'A patio on the same 5-inch slab and 21AA base as our driveways.',
    group: 'patio'
  },
  {
    url: `${R2}/closeup-hand-stamping-wet-concrete.webp`,
    alt: 'Illustration of a gloved hand pressing a stamp into wet concrete.',
    headline: 'A finish that flakes in year one.',
    benefit: 'Finishers with 25+ years. Done right the first time.',
    group: 'closeup'
  },
  {
    url: `${R2}/closeup-wet-patio-low-chairs.webp`,
    alt: 'Illustration of a wet stamped concrete patio seen low to the ground with patio chairs behind.',
    headline: 'Puddles, rough edges, bad joints.',
    benefit: 'Clean joints and proper pitch — water runs off, not in.',
    group: 'closeup'
  },
  {
    url: `${R2}/closeup-wet-patio-string-lights.webp`,
    alt: 'Illustration of a wet stamped concrete patio with string lights glowing behind.',
    headline: 'No place to gather after dark.',
    benefit: 'A patio made for evenings, not just for looking at.',
    group: 'closeup'
  },
  {
    url: `${R2}/closeup-broom-finishing-wet-concrete.webp`,
    alt: 'Illustration of a finisher brooming wet stamped concrete.',
    headline: 'No contract, no comeback.',
    benefit: 'Written contract before forming. You approve every detail first.',
    group: 'closeup'
  },
  {
    url: `${R2}/finishes-broom-exposed-polished-salt.webp`,
    alt: 'Illustration of four concrete finishes: broom, exposed aggregate, polished trowel, and salt finish.',
    headline: 'One finish for everything wears wrong.',
    benefit: 'Broom, exposed aggregate, polished, or salt — pick the finish for the job.',
    group: 'finish'
  },
  {
    url: `${R2}/finishes-cobblestone-exposed-broom-salt.webp`,
    alt: 'Illustration of four concrete finishes: cobblestone stamped, exposed aggregate, broom, and salt finish.',
    headline: 'The pattern should match the house.',
    benefit: 'Cobblestone, aggregate, broom, or salt — compare them side by side before you choose.',
    group: 'finish'
  }
];

const byGroup = (group: GalleryItem['group']) => GALLERY.filter((g) => g.group === group);
const driveways = byGroup('driveway');
const patios = byGroup('patio');
const closeups = byGroup('closeup');
const finishes = byGroup('finish');

// Extra gallery images per service page, shown after that service's
// existing gallery items in src/data/site.ts.
export const SERVICE_GALLERY: Record<string, GalleryItem[]> = {
  driveways: [driveways[0], driveways[1], driveways[2], closeups[0], closeups[3]],
  approaches: [driveways[1]],
  flatwork: [closeups[3], finishes[0]],
  patios: [patios[0], patios[1], closeups[2]]
};
