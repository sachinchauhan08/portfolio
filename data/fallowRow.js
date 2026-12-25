export const HERO_DATA = {
  eyebrow: 'HEIRLOOM SEED HOUSE',
  brand: 'FALLOW ROW',
  meta: [
    { label: 'CATALOGUE', value: 'NO. 14 — SPRING' },
    { label: 'TRIAL GROUND', value: '44.41° N · VERMONT' },
    { label: 'GERMINATION', value: 'TESTED PER LOT' },
    { label: 'PACKETS', value: 'HAND-STAMPED' },
  ],
};

export const MANIFESTO_SENTENCE =
  'EVERY VARIETY GROWN IN OPEN SOIL AND PRINTED TO PAPER BEFORE IT EVER REACHES YOUR BENCH.';

export const VARIETIES = [
  {
    id: 'black-crimson',
    code: 'FR-01',
    title: 'BLACK CRIMSON',
    type: 'SOLANUM · INDETERMINATE',
    botanical: 'Solanum lycopersicum',
    price: '$5.50',
    weight: '0.4 G · ~85 SEEDS',
    germination: '94%',
    sowing: 'MAR 15 — APR 20',
    days: '78 DAYS',
    plateStyle: 'solanum',
  },
  {
    id: 'red-flint',
    code: 'FR-02',
    title: 'RED FLINT CORN',
    type: 'ZEA MAYS · OPEN-POLLINATED',
    botanical: 'Zea mays indurata',
    price: '$6.00',
    weight: '12.0 G · ~45 SEEDS',
    germination: '96%',
    sowing: 'MAY 05 — JUN 01',
    days: '105 DAYS',
    plateStyle: 'flint',
  },
  {
    id: 'bulls-blood',
    code: 'FR-03',
    title: 'BULL’S BLOOD BEET',
    type: 'BETA VULGARIS · HEIRLOOM',
    botanical: 'Beta vulgaris',
    price: '$4.75',
    weight: '3.0 G · ~180 SEEDS',
    germination: '91%',
    sowing: 'APR 10 — JUL 15',
    days: '55 DAYS',
    plateStyle: 'beet',
  },
  {
    id: 'scarlet-nantes',
    code: 'FR-04',
    title: 'SCARLET NANTES',
    type: 'DAUCUS CAROTA · ROOT',
    botanical: 'Daucus carota',
    price: '$4.50',
    weight: '1.5 G · ~900 SEEDS',
    germination: '89%',
    sowing: 'APR 01 — JUL 10',
    days: '68 DAYS',
    plateStyle: 'carrot',
  },
  {
    id: 'lacinato-kale',
    code: 'FR-05',
    title: 'NERO DI TOSCANA',
    type: 'BRASSICA · WINTER HARDY',
    botanical: 'Brassica oleracea',
    price: '$5.00',
    weight: '1.8 G · ~420 SEEDS',
    germination: '95%',
    sowing: 'MAR 20 — AUG 05',
    days: '62 DAYS',
    plateStyle: 'brassica',
  },
  {
    id: 'marigold-tagetes',
    code: 'FR-06',
    title: 'FRENCH MARIGOLD',
    type: 'TAGETES · COMPANION',
    botanical: 'Tagetes patula',
    price: '$4.25',
    weight: '0.8 G · ~240 SEEDS',
    germination: '92%',
    sowing: 'APR 15 — MAY 30',
    days: '50 DAYS',
    plateStyle: 'marigold',
  },
];

export const ARTIFACT_DATA = {
  eyebrow: '04 / FROM BENCH TO PACKET',
  headline: 'EACH LOT IS STAMPED ONLY AFTER BENCH GERMINATION.',
  lede: 'Before a single envelope is folded, seed from the harvest lot rests on damp blotter paper for fourteen days. Only passing lots receive ink.',
  packet: {
    houseRef: 'FALLOW ROW · NO. 14 · OPEN-POLLINATED',
    variety: 'BLACK CRIMSON',
    sub: 'SOLANUM LYCOPERSICUM · 0.4 G',
  },
  cues: [
    {
      index: '01',
      title: 'HARVEST LOT ASSIGNED',
      detail: 'Field block, harvest week, and rogueing notes locked to lot ledger.',
    },
    {
      index: '02',
      title: 'BLOTTER GERMINATION TEST',
      detail: 'Four hundred seeds held at 22°C across two seven-day counts.',
    },
    {
      index: '03',
      title: 'SOWING WINDOW IMPRINTED',
      detail: 'Regional frost dates and soil temperature bands set in type.',
    },
    {
      index: '04',
      title: 'PERFORATION & SEAL',
      detail: 'Packet scored across the crown and released to the spring bench.',
    },
  ],
  phases: [
    {
      status: 'LOT LOGGED — AWAITING BENCH TEST',
      lot: 'FR-26-041',
      testResult: 'pending',
      dates: 'pending',
    },
    {
      status: 'GERMINATION COUNT COMPLETE — 94% PASS',
      lot: 'FR-26-041',
      testResult: '94% · 14D BLOTTER',
      dates: 'pending',
    },
    {
      status: 'SOWING WINDOW LOCKED TO ZONE 4–8',
      lot: 'FR-26-041',
      testResult: '94% · 14D BLOTTER',
      dates: 'MAR 15 — APR 20',
    },
    {
      status: 'PACKET PERFORATED — READY TO SOW',
      lot: 'FR-26-041',
      testResult: '94% · 14D BLOTTER',
      dates: 'MAR 15 — APR 20',
    },
  ],
};

export const SEASON_DATA = {
  eyebrow: '05 / THE FIELD YEAR',
  headline: 'THREE TURNS OF THE RIDGE.',
  chapters: [
    {
      num: 'I',
      label: 'EARLY THAW · MAR — APR',
      title: 'COLD FRAME & SOWING',
      copy: 'Brassicas, alliums, and roots go into warmed compost trays while frost still holds the north headland.',
    },
    {
      num: 'II',
      label: 'HIGH SUN · JUN — AUG',
      title: 'ROGUEING & ISOLATION',
      copy: 'Every off-type plant is pulled before pollen flies. Cages and half-mile buffers keep each line true.',
    },
    {
      num: 'III',
      label: 'DRY BARN · SEP — NOV',
      title: 'WINNOWING & PRINT',
      copy: 'Screens, box fans, and cedar racks bring moisture down to eight percent before the press rolls.',
    },
  ],
};

export const PRICE_TABLE = {
  eyebrow: '06 / SPRING LEDGER',
  headline: 'COMPLETE PACKET SCHEDULE',
  columns: ['CODE', 'VARIETY', 'BOTANICAL', 'WEIGHT', 'GERM.', 'SOWING', 'PRICE'],
  rows: [
    ...VARIETIES.map((v) => ({
      code: v.code,
      variety: v.title,
      botanical: v.botanical,
      weight: v.weight,
      germ: v.germination,
      sowing: v.sowing,
      price: v.price,
    })),
    {
      code: 'FR-S1',
      variety: 'FULL SPRING BENCH (ALL 6)',
      botanical: 'Assorted Heirlooms',
      weight: '19.5 G TOTAL',
      germ: '89–96%',
      sowing: 'MAR — AUG',
      price: '$27.00',
    },
    {
      code: 'FR-S2',
      variety: 'MARKET GROWER TIN (5X)',
      botanical: 'Bulk Trial Lots',
      weight: '97.5 G TOTAL',
      germ: '90% MIN',
      sowing: 'MAR — AUG',
      price: '$118.00',
    },
  ],
};

export const FAQ_ITEMS = [
  {
    q: 'ARE ALL FALLOW ROW VARIETIES OPEN-POLLINATED?',
    a: 'Yes. Every lot in Catalogue No. 14 is open-pollinated and non-hybrid, selected in open soil so you can save seed from your own strongest plants.',
  },
  {
    q: 'HOW RECENT ARE THE GERMINATION TESTS PRINTED ON THE PACKET?',
    a: 'Every lot is tested on damp blotter paper within 90 days of packing. If a lot falls below our threshold, it is pulled from the ledger rather than discounted.',
  },
  {
    q: 'HOW ARE PACKETS SHIPPED AND STORED?',
    a: 'Packets are printed on uncoated 110gsm cotton-rag stock with a moisture-resistant glassine inner liner and dispatched flat in rigid kraft mailers.',
  },
  {
    q: 'DO YOU TREAT SEEDS WITH FUNGICIDES OR PRIMING COATS?',
    a: 'Never. All seed leaves the barn untreated, unpelleted, and free of synthetic coatings.',
  },
  {
    q: 'WHAT HAPPENS WHEN A LOT SELLS OUT MID-SEASON?',
    a: 'We do not substitute outside brokered seed. Once a harvest lot ledger closes, that variety rests until the autumn winnowing.',
  },
];

export const FOOTER_DATA = {
  eyebrow: 'COLOPHON · CATALOGUE NO. 14',
  brandLeft: 'FALLOW',
  brandRight: 'ROW',
  lines: [
    'OPEN-POLLINATED HEIRLOOM SEED HOUSE',
    '44.41° N · CHAMPLAIN VALLEY, VERMONT',
    'PRINTED ON UNCOATED STOCK · ZERO PLASTIC',
    'SPRING DISPATCH · MON — FRI · BENCH TESTED',
  ],
  links: [
    { label: '01 HERO', href: '#stage-hero' },
    { label: '02 MANIFESTO', href: '#stage-manifesto' },
    { label: '03 VARIETIES', href: '#stage-rail' },
    { label: '04 PACKET', href: '#stage-artifact' },
    { label: '05 SEASON', href: '#stage-season' },
    { label: '06 LEDGER', href: '#band-ledger' },
    { label: '07 FAQ', href: '#band-faq' },
  ],
};
