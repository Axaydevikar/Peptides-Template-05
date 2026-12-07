import {
  imgVialUnlabeled,
  imgSparkline,
  imgSparkline1,
  imgSparkline2,
  imgSparkline3,
  imgIconFlask,
  imgIconSearch1,
  imgIconDoc,
  imgIconBarcode,
  imgIconTruck,
} from '../assets';

export type ProductCategory = 'Metabolic' | 'Cellular' | 'Neuro';

export interface Product {
  id: string;
  name: string;
  detail: string;
  price: number;
  priceFormatted: string;
  purity: number;
  category: ProductCategory;
  image: string;
  lotNumber: string;
}

export const PRODUCTS: Product[] = [
  {
    id: 'retatrutide-50mg',
    name: 'Retatrutide',
    detail: '50mg · $5.80/mg',
    price: 290.0,
    priceFormatted: '$290.00',
    purity: 99.63,
    category: 'Metabolic',
    image: imgVialUnlabeled,
    lotNumber: 'NXP-RETA-02',
  },
  {
    id: 'cjc-ipamorelin',
    name: 'CJC-1295 + Ipamorelin',
    detail: '5mg / 5mg blend',
    price: 75.0,
    priceFormatted: '$75.00',
    purity: 99.41,
    category: 'Cellular',
    image: imgVialUnlabeled,
    lotNumber: 'NXP-CJC-04',
  },
  {
    id: 'glp1-s',
    name: 'GLP-1 (S)',
    detail: '10mg · $8.00/mg',
    price: 80.0,
    priceFormatted: '$80.00',
    purity: 99.58,
    category: 'Metabolic',
    image: imgVialUnlabeled,
    lotNumber: 'NXP-GLP1-07',
  },
  {
    id: 'ss-31',
    name: 'SS-31',
    detail: '10mg · $7.00/mg',
    price: 70.0,
    priceFormatted: '$70.00',
    purity: 99.34,
    category: 'Cellular',
    image: imgVialUnlabeled,
    lotNumber: 'NXP-SS31-03',
  },
  {
    id: 'thymosin-alpha-1',
    name: 'Thymosin Alpha-1',
    detail: '5mg · $12.00/mg',
    price: 59.99,
    priceFormatted: '$59.99',
    purity: 99.49,
    category: 'Cellular',
    image: imgVialUnlabeled,
    lotNumber: 'NXP-TA1-05',
  },
  {
    id: 'cagrilintide',
    name: 'Cagrilintide',
    detail: '10mg · $9.50/mg',
    price: 95.0,
    priceFormatted: '$95.00',
    purity: 99.38,
    category: 'Metabolic',
    image: imgVialUnlabeled,
    lotNumber: 'NXP-CAG-02',
  },
  {
    id: 'semax-selank',
    name: 'Semax / Selank',
    detail: '10mg / 10mg blend',
    price: 80.0,
    priceFormatted: '$80.00',
    purity: 99.52,
    category: 'Neuro',
    image: imgVialUnlabeled,
    lotNumber: 'NXP-SMSL-06',
  },
  {
    id: '5-amino-1mq',
    name: '5-Amino-1MQ',
    detail: '50mg · $4.00/mg',
    price: 199.99,
    priceFormatted: '$199.99',
    purity: 99.27,
    category: 'Metabolic',
    image: imgVialUnlabeled,
    lotNumber: 'NXP-5A1M-01',
  },
];

export interface CategoryCardItem {
  id: string;
  count: string;
  title: string;
  image: string;
  filterCategory: 'All' | ProductCategory;
}

export const SMALL_CATEGORIES: CategoryCardItem[] = [
  {
    id: 'cellular',
    count: '9 products',
    title: 'Cellular Research',
    image: imgVialUnlabeled,
    filterCategory: 'Cellular',
  },
  {
    id: 'secretagogue',
    count: '8 products',
    title: 'Secretagogue Research',
    image: imgVialUnlabeled,
    filterCategory: 'Cellular',
  },
  {
    id: 'neuro',
    count: '8 products',
    title: 'Neuro Research',
    image: imgVialUnlabeled,
    filterCategory: 'Neuro',
  },
  {
    id: 'dermal',
    count: '4 products',
    title: 'Dermal Research',
    image: imgVialUnlabeled,
    filterCategory: 'All',
  },
];

export interface PipelineStep {
  id: string;
  icon: string;
  status: string;
  title: string;
  description: string;
}

export const PIPELINE_STEPS: PipelineStep[] = [
  {
    id: 'vetted',
    icon: imgIconFlask,
    status: 'LOGGED',
    title: 'Sourced from vetted manufacturers',
    description:
      'Synthesis partners are chosen for consistency, and every production run gets its own lot number.',
  },
  {
    id: 'tested',
    icon: imgIconSearch1,
    status: 'LOGGED',
    title: 'Tested by an independent lab',
    description:
      'HPLC purity and mass spec identity on every lot, plus endotoxin and heavy-metal screens.',
  },
  {
    id: 'published',
    icon: imgIconDoc,
    status: 'LOGGED',
    title: 'Certificate published',
    description:
      'Results go into the public COA library before the product is listed. Untested products are not sold.',
  },
  {
    id: 'labelled',
    icon: imgIconBarcode,
    status: 'LOGGED',
    title: 'Labelled and logged',
    description:
      'The lot number is printed on every vial, so each one traces back to its report.',
  },
  {
    id: 'dispatched',
    icon: imgIconTruck,
    status: 'LOGGED',
    title: 'Dispatched the same day',
    description:
      'Paid before 2 PM EST? It is packed in plain packaging in Ontario and ships by Xpresspost.',
  },
];

export interface CoaRecord {
  lot: string;
  compound: string;
  date: string;
  summary: string;
  purity: string;
  purityMethod: string;
  identity: string;
  identityMethod: string;
  endotoxin: string;
  endotoxinMethod: string;
  heavyMetals: string;
  heavyMetalsMethod: string;
  status: string;
}

export const COA_RECORDS: CoaRecord[] = [
  {
    lot: 'NXP-RETA-02',
    compound: 'Retatrutide 10mg',
    date: 'Sep 26, 2026',
    summary: 'Sep 26, 2026 · HPLC, endotoxin, heavy metals',
    purity: '99.63%',
    purityMethod: 'HPLC-UV',
    identity: 'Confirmed',
    identityMethod: 'Mass spec',
    endotoxin: 'Pass',
    endotoxinMethod: 'USP <85>',
    heavyMetals: 'Pass',
    heavyMetalsMethod: 'USP <233>',
    status: 'ALL TESTS PASS',
  },
  {
    lot: 'NP-RETA-02',
    compound: 'Retatrutide 10mg',
    date: 'Aug 6, 2026',
    summary: 'Aug 6, 2026 · HPLC + MS',
    purity: '99.23%',
    purityMethod: 'HPLC-UV',
    identity: 'Confirmed',
    identityMethod: 'Mass spec',
    endotoxin: 'Pass',
    endotoxinMethod: 'USP <85>',
    heavyMetals: 'Pass',
    heavyMetalsMethod: 'USP <233>',
    status: 'ALL TESTS PASS',
  },
  {
    lot: 'NXP-CJC-04',
    compound: 'CJC-1295 + Ipamorelin',
    date: 'Sep 18, 2026',
    summary: 'Sep 18, 2026 · HPLC, MS',
    purity: '99.41%',
    purityMethod: 'HPLC-UV',
    identity: 'Confirmed',
    identityMethod: 'Mass spec',
    endotoxin: 'Pass',
    endotoxinMethod: 'USP <85>',
    heavyMetals: 'Pass',
    heavyMetalsMethod: 'USP <233>',
    status: 'ALL TESTS PASS',
  },
  {
    lot: 'NXP-GLP1-07',
    compound: 'GLP-1 (S) 10mg',
    date: 'Sep 14, 2026',
    summary: 'Sep 14, 2026 · HPLC, endotoxin, heavy metals',
    purity: '99.58%',
    purityMethod: 'HPLC-UV',
    identity: 'Confirmed',
    identityMethod: 'Mass spec',
    endotoxin: 'Pass',
    endotoxinMethod: 'USP <85>',
    heavyMetals: 'Pass',
    heavyMetalsMethod: 'USP <233>',
    status: 'ALL TESTS PASS',
  },
];

export const SYSTEM_STATS = [
  {
    id: 'compounds',
    label: 'COMPOUNDS AND',
    value: '52',
    description: 'Compounds and lab supplies in stock',
    sparkline: imgSparkline,
  },
  {
    id: 'lab-tested',
    label: 'LAB-TESTED BEFORE',
    value: '100%',
    description: 'Lab-tested before listing',
    sparkline: imgSparkline1,
  },
  {
    id: 'same-day',
    label: 'EST SAME-DAY',
    value: '2 PM',
    description: 'EST same-day dispatch cut-off',
    sparkline: imgSparkline2,
  },
  {
    id: 'rating',
    label: 'RETATRUTIDE RATING,',
    value: '5.0★',
    description: 'Retatrutide rating, verified reviews',
    sparkline: imgSparkline3,
  },
];

export type FaqTopic =
  | 'Orders & payment'
  | 'Shipping'
  | 'Quality & COAs'
  | 'Research use';

export interface FaqItem {
  id: string;
  topic: FaqTopic;
  question: string;
  answer: string;
}

export const FAQ_TOPICS: FaqTopic[] = [
  'Orders & payment',
  'Shipping',
  'Quality & COAs',
  'Research use',
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq-coas',
    topic: 'Quality & COAs',
    question: 'Do you provide COAs?',
    answer:
      'Yes. Every product page carries a Product Quality Summary, and batch Certificates of Analysis are published in the COA Library.',
  },
  {
    id: 'faq-verify',
    topic: 'Quality & COAs',
    question: 'How do you verify product quality?',
    answer:
      'Each production lot is submitted to an independent third-party analytical laboratory for HPLC-UV purity quantification, mass spectrometry identity confirmation, USP <85> endotoxin screening, and USP <233> heavy metals analysis prior to release.',
  },
  {
    id: 'faq-form',
    topic: 'Quality & COAs',
    question: 'What form will my product arrive in?',
    answer:
      'All peptides arrive as lyophilized (freeze-dried) powder in sterile, sealed borosilicate glass vials marked with their specific batch lot number for traceability.',
  },
  {
    id: 'faq-human-use',
    topic: 'Quality & COAs',
    question: 'Are these products for human use?',
    answer:
      'No. All research compounds are strictly intended for in-vitro laboratory research and analytical testing only. They are not for human or veterinary administration.',
  },
  {
    id: 'faq-payment',
    topic: 'Orders & payment',
    question: 'What payment methods are accepted?',
    answer:
      'We accept Interac e-Transfer, major credit cards, and institutional purchase orders for verified laboratories. Orders paid before 2 PM EST enter same-day fulfillment.',
  },
  {
    id: 'faq-bundle',
    topic: 'Orders & payment',
    question: 'How do automatic bundle discounts work?',
    answer:
      'Volume tiers apply automatically in your cart and bundle calculator: 5% off on 3+ vials, 10% off on 5+ vials, and 20% off on 10+ vials.',
  },
  {
    id: 'faq-dispatch',
    topic: 'Shipping',
    question: 'When does same-day dispatch apply?',
    answer:
      'Orders with cleared payment received before 2:00 PM EST Monday through Friday are packed in plain, discreet packaging in Ontario and dispatched the same day via Canada Post Xpresspost.',
  },
  {
    id: 'faq-storage',
    topic: 'Research use',
    question: 'How should lyophilized vials be stored in the lab?',
    answer:
      'Store sealed lyophilized vials away from light at -20 °C for long-term stability or 2–8 °C for short-term laboratory handling.',
  },
];
