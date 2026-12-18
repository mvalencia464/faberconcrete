// Wave 1 gallery — illustrations, not photos of completed Faber jobs.
// Images live on R2 at https://media.stokeleads.com/faberconcrete/gallery/
// Alt text stays "Illustration of ...". The on-image "Illustration" label is
// deliberately subtle: tiny, muted, tucked in a corner — the image sells first.

export interface GalleryItem {
  url: string;
  alt: string;
  headline: string;
  benefit: string;
  group: 'driveway' | 'patio' | 'walkway' | 'closeup' | 'finish';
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
    url: `${R2}/driveway-stamped-border-street.webp`,
    alt: 'Illustration of a stamped concrete driveway with a dark border seen from the street.',
    headline: 'The approach is the first thing they see.',
    benefit: 'Six inches at the street, five up the drive, on compacted 21AA.',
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
    url: `${R2}/driveway-aerial-broom-finish.webp`,
    alt: 'Illustration of a broom-finished concrete driveway and approach seen from above.',
    headline: 'Plain concrete, done right, still turns heads.',
    benefit: 'Clean joints, proper pitch, five inches thick. No stamp needed to look sharp.',
    group: 'driveway'
  },
  {
    url: `${R2}/walkway-exposed-aggregate-steps.webp`,
    alt: 'Illustration of an exposed aggregate concrete walkway leading to front steps.',
    headline: 'A front walk that trips guests.',
    benefit: 'Exposed aggregate for grip and looks, poured on the same compacted base.',
    group: 'walkway'
  },
  {
    url: `${R2}/closeup-hand-stamping-wet-concrete.webp`,
    alt: 'Illustration of a gloved hand pressing a stamp into wet concrete.',
    headline: 'A finish that flakes in year one.',
    benefit: 'Finishers with 25+ years. Done right the first time.',
    group: 'closeup'
  },
  {
    url: `${R2}/crew-pouring-driveway.webp`,
    alt: 'Illustration of finishers screeding a freshly poured concrete driveway over a gravel base.',
    headline: 'Poured over dirt, cracked by spring.',
    benefit: 'We grade and compact 21AA first. Never dirt, never sand.',
    group: 'closeup'
  },
  {
    url: `${R2}/flatwork-commercial-joints.webp`,
    alt: 'Illustration of commercial concrete flatwork with clean control joints.',
    headline: 'Flatwork that puddles and heaves.',
    benefit: 'Clean joints and proper pitch — water runs off, not in.',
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
  driveways: [driveways[0], driveways[1], driveways[2], driveways[3], closeups[0], closeups[3]],
  approaches: [driveways[1]],
  flatwork: [closeups[3], finishes[0]],
  patios: [patios[0], finishes[1]]
};
