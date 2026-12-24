/* Categorias del blog.

   Los articulos no tienen campo de categoria: cada tag (en espanol o en
   ingles) se asigna aqui a uno o varios de 6 grupos amplios, los mismos en los
   dos idiomas. Un articulo pertenece a todos los grupos de sus tags.

   Al publicar un articulo con un tag nuevo, agregarlo a TAG_GROUPS (la clave
   va en minusculas y sin acentos) para que el articulo aparezca en su
   categoria. */
import type { Lang } from '../i18n/config';

export type CategoryKey = 'back' | 'head' | 'joints' | 'nerves' | 'chronic' | 'sports';

/* Orden en que se muestran los botones. `slug` es el valor en la URL. */
export const CATEGORIES: Record<CategoryKey, Record<'es' | 'en', { label: string; slug: string }>> = {
  back: {
    es: { label: 'Espalda y cuello', slug: 'espalda-y-cuello' },
    en: { label: 'Back & neck', slug: 'back-and-neck' },
  },
  head: {
    es: { label: 'Cabeza y cara', slug: 'cabeza-y-cara' },
    en: { label: 'Head & face', slug: 'head-and-face' },
  },
  joints: {
    es: { label: 'Articulaciones y huesos', slug: 'articulaciones-y-huesos' },
    en: { label: 'Joints & bones', slug: 'joints-and-bones' },
  },
  nerves: {
    es: { label: 'Nervios', slug: 'nervios' },
    en: { label: 'Nerves', slug: 'nerves' },
  },
  chronic: {
    es: { label: 'Dolor crónico', slug: 'dolor-cronico' },
    en: { label: 'Chronic pain', slug: 'chronic-pain' },
  },
  sports: {
    es: { label: 'Lesiones deportivas', slug: 'lesiones-deportivas' },
    en: { label: 'Sports injuries', slug: 'sports-injuries' },
  },
};

export const normTag = (s: string) =>
  s
    .toLowerCase()
    .normalize('NFD')
    .replace(/\p{M}/gu, '')
    .replace(/[’‘`]/g, "'")
    .replace(/\s+/g, ' ')
    .trim();

/* Tags de los dos idiomas juntos (algunos se escriben igual). */
const GROUPS: Record<CategoryKey, string[]> = {
  back: [
    // es
    'dolor de espalda', 'dolor lumbar', 'dolor de cuello', 'cervicalgia', 'latigazo cervical',
    'postura', 'columna', 'estenosis espinal', 'hernia discal', 'ciatica', 'espondilitis anquilosante',
    'articulacion sacroiliaca', 'sacroileitis', 'dolor de coxis', 'coccigodinia', 'accidentes de auto',
    'espondilolistesis', 'articulaciones facetarias', 'radiculopatia cervical', 'nervio pinzado',
    'inyecciones epidurales', 'ablacion por radiofrecuencia', 'estimulacion de la medula espinal',
    'enfermedad degenerativa del disco',
    // en
    'back pain', 'low back pain', 'neck pain', 'cervical pain', 'whiplash', 'posture', 'spine',
    'spinal stenosis', 'herniated disc', 'sciatica', 'ankylosing spondylitis', 'sacroiliac joint',
    'sacroiliitis', 'tailbone pain', 'coccydynia', 'car accidents', 'spondylolisthesis', 'facet joints',
    'cervical radiculopathy', 'pinched nerve', 'epidural injections', 'radiofrequency ablation',
    'spinal cord stimulation', 'degenerative disc disease',
  ],
  head: [
    'dolor de cabeza', 'cefaleas', 'migrana', 'cefalea en racimos', 'cefalea por abuso de medicamentos',
    'dolor facial', 'dolor orofacial', 'boca ardiente', 'dolor de mandibula', 'atm',
    'neuralgia del trigemino', 'neuralgia occipital', 'cefalea tensional', 'arteritis de celulas gigantes',
    'headache', 'headache disorders', 'migraine', 'cluster headaches', 'medication overuse headache',
    'facial pain', 'orofacial pain', 'burning mouth', 'jaw pain', 'tmj', 'trigeminal neuralgia',
    'occipital neuralgia', 'tension-type headache', 'giant cell arteritis',
  ],
  joints: [
    'articulaciones', 'dolor articular', 'artritis', 'artrosis', 'artritis reumatoide', 'artritis psoriasica',
    'artritis del pulgar', 'gota', 'autoinmune', 'dolor de rodilla', 'dolor de cadera', 'dolor de hombro',
    'hombro congelado', 'capsulitis adhesiva', 'manguito rotador', 'polimialgia reumatica', 'dolor de codo',
    'bursitis', 'bursitis del codo', 'dolor de muneca', 'dolor de mano', 'dedo en gatillo',
    'tenosinovitis de de quervain', 'tendones', 'tendinitis', 'dolor de pie', 'dolor de talon', 'juanetes',
    'hallux valgus', 'costocondritis', 'pared toracica', 'osteoporosis', 'fracturas', 'salud osea',
    'osteonecrosis', 'necrosis avascular', 'hallux rigidus', 'contractura de dupuytren', 'metatarsalgia',
    'tendinitis del biceps', 'bursitis de la pata de ganso', 'lupus', 'desgarro del labrum',
    'tendinitis calcificante', 'ablacion por radiofrecuencia', 'fracturas por estres',
    'joints', 'joint pain', 'arthritis', 'osteoarthritis', 'rheumatoid arthritis', 'psoriatic arthritis',
    'thumb arthritis', 'gout', 'autoimmune', 'knee pain', 'hip pain', 'shoulder pain', 'frozen shoulder',
    'adhesive capsulitis', 'rotator cuff', 'polymyalgia rheumatica', 'elbow pain', 'elbow bursitis',
    'wrist pain', 'hand pain', 'trigger finger', "de quervain's tenosynovitis", 'tendons', 'tendonitis',
    'foot pain', 'heel pain', 'bunions', 'costochondritis', 'chest wall', 'fractures', 'bone health',
    'avascular necrosis', 'dupuytren contracture', 'biceps tendinitis', 'pes anserine bursitis',
    'labral tear', 'calcific tendinitis', 'radiofrequency ablation', 'stress fractures',
  ],
  nerves: [
    'nervios', 'dolor nervioso', 'dolor neuropatico', 'neuropatia', 'compresion nerviosa', 'ciatica',
    'tunel carpiano', 'tunel cubital', 'tunel tarsiano', 'meralgia parestesica', 'neuroma de morton',
    'sindrome de la salida toracica', 'culebrilla', 'dolor del miembro fantasma', 'sdrc',
    'neuralgia del trigemino', 'neuralgia occipital', 'boca ardiente', 'neuralgia del pudendo',
    'radiculopatia cervical', 'nervio pinzado', 'estimulacion de la medula espinal',
    'sindrome de piernas inquietas',
    'nerves', 'nerve pain', 'neuropathic pain', 'neuropathy', 'nerve compression', 'sciatica',
    'carpal tunnel', 'cubital tunnel', 'tarsal tunnel', 'meralgia paresthetica', "morton's neuroma",
    'thoracic outlet syndrome', 'shingles', 'phantom limb pain', 'crps', 'trigeminal neuralgia',
    'occipital neuralgia', 'burning mouth', 'pudendal neuralgia', 'cervical radiculopathy',
    'pinched nerve', 'spinal cord stimulation', 'restless legs syndrome',
  ],
  chronic: [
    'dolor cronico', 'fibromialgia', 'dolor pelvico', 'endometriosis', 'prostatitis cronica',
    'cistitis intersticial', 'dolor postquirurgico', 'dolor miofascial', 'dolor muscular', 'salud mental',
    'sueno', 'insomnio', 'tratamientos', 'opioides', 'medicamentos', 'analgesicos', 'guias clinicas', 'sdrc', 'acupuntura',
    'inyecciones epidurales', 'ablacion por radiofrecuencia', 'estimulacion de la medula espinal',
    'chronic pain', 'fibromyalgia', 'pelvic pain', 'chronic prostatitis', 'interstitial cystitis',
    'postsurgical pain', 'myofascial pain', 'muscle pain', 'mental health', 'sleep', 'insomnia', 'treatments',
    'opioids', 'medications', 'pain relievers', 'clinical guidelines', 'crps', 'acupuncture', 'epidural injections',
    'radiofrequency ablation', 'spinal cord stimulation', 'tens',
  ],
  sports: [
    'lesiones deportivas', 'lesiones', 'esguince de tobillo', 'periostitis tibial', 'cintilla iliotibial',
    'dolor patelofemoral', 'tendinitis de aquiles', 'codo de tenista', 'fascitis plantar',
    'desgarro de isquiotibiales', 'tendinitis rotuliana', 'desgarro del labrum', 'fracturas por estres',
    'sports injuries', 'injuries', 'ankle sprain', 'shin splints', 'it band', 'patellofemoral pain',
    'achilles tendinitis', 'tennis elbow', 'plantar fasciitis', 'hamstring strain',
    'patellar tendinitis', 'labral tear', 'stress fractures',
  ],
};

const TAG_GROUPS = new Map<string, Set<CategoryKey>>();
(Object.keys(GROUPS) as CategoryKey[]).forEach((key) =>
  GROUPS[key].forEach((tag) => {
    const k = normTag(tag);
    if (!TAG_GROUPS.has(k)) TAG_GROUPS.set(k, new Set());
    TAG_GROUPS.get(k)!.add(key);
  }),
);

/** Grupos de un articulo segun sus tags, en el orden de CATEGORIES. */
export function postCategories(tags: string[]): CategoryKey[] {
  const found = new Set<CategoryKey>();
  tags.forEach((t) => TAG_GROUPS.get(normTag(t))?.forEach((k) => found.add(k)));
  return (Object.keys(CATEGORIES) as CategoryKey[]).filter((k) => found.has(k));
}

export const categorySlug = (key: CategoryKey, lang: Lang) => CATEGORIES[key][lang === 'es' ? 'es' : 'en'].slug;
export const categoryLabel = (key: CategoryKey, lang: Lang) => CATEGORIES[key][lang === 'es' ? 'es' : 'en'].label;
