import { RuleInput } from './rules';

// The default rule set. One set for every product: the facts decide what each
// page gets. Editable live in the Studio.
export const DEFAULT_RULES: RuleInput[] = [
  {
    id: 'base-everyday',
    description: 'Produit du quotidien : un écran, on choisit et on y va.',
    priority: 10,
    when: { fact: 'profile.archetype', op: 'eq', value: 'grab-and-go' },
    then: [
      { op: 'template', value: 'split' },
      { op: 'tone', value: 'playful' },
      {
        op: 'add',
        block: {
          key: 'gallery',
          type: 'gallery',
          region: 'media',
          order: 0,
          settings: { count: 1 },
        },
      },
      {
        op: 'add',
        block: {
          key: 'title',
          type: 'title',
          region: 'aside',
          order: 10,
          essential: true,
        },
      },
      {
        op: 'add',
        block: {
          key: 'catchline',
          type: 'catchline',
          region: 'aside',
          order: 20,
        },
      },
      {
        op: 'add',
        block: {
          key: 'benefits',
          type: 'benefits',
          region: 'media',
          order: 20,
          essential: true,
          settings: { variant: 'chips' },
        },
      },
      {
        op: 'add',
        block: {
          key: 'color',
          type: 'color-picker',
          region: 'media',
          order: 30,
        },
      },
      {
        op: 'add',
        block: {
          key: 'size',
          type: 'size-advisor',
          region: 'aside',
          order: 50,
          essential: true,
        },
      },
      {
        op: 'add',
        block: {
          key: 'buy',
          type: 'buy-button',
          region: 'signoff',
          order: 90,
          protected: true,
        },
      },
      {
        op: 'add',
        block: {
          key: 'readouts',
          type: 'readouts',
          region: 'main',
          order: 10,
        },
      },
      {
        op: 'add',
        block: { key: 'care', type: 'care', region: 'main', order: 30 },
      },
    ],
  },
  {
    id: 'base-expedition',
    description:
      'Produit technique : un dossier guidé, on explore avant de décider.',
    priority: 10,
    when: { fact: 'profile.archetype', op: 'eq', value: 'expedition' },
    then: [
      { op: 'template', value: 'dossier' },
      { op: 'tone', value: 'expert' },
      {
        op: 'add',
        block: {
          key: 'gallery',
          type: 'gallery',
          region: 'media',
          order: 0,
          settings: { count: 4 },
        },
      },
      {
        op: 'add',
        block: {
          key: 'title',
          type: 'title',
          region: 'aside',
          order: 10,
          essential: true,
          settings: { showLevel: true },
        },
      },
      {
        op: 'add',
        block: {
          key: 'catchline',
          type: 'catchline',
          region: 'aside',
          order: 20,
        },
      },
      {
        op: 'add',
        block: {
          key: 'price',
          type: 'price',
          region: 'signoff',
          order: 30,
          essential: true,
          protected: true,
        },
      },
      {
        op: 'add',
        block: {
          key: 'readouts',
          type: 'readouts',
          region: 'aside',
          order: 40,
          essential: true,
        },
      },
      {
        op: 'add',
        block: {
          key: 'color',
          type: 'color-picker',
          region: 'aside',
          order: 50,
        },
      },
      {
        op: 'add',
        block: {
          key: 'buy',
          type: 'buy-button',
          region: 'signoff',
          order: 60,
          protected: true,
          settings: { needsSizeTarget: 'size-heading' },
        },
      },
      {
        op: 'add',
        block: {
          key: 'benefits',
          type: 'benefits',
          region: 'main',
          order: 10,
          essential: true,
          settings: { variant: 'grid' },
        },
      },
      {
        op: 'add',
        block: { key: 'nav', type: 'sections-nav', region: 'main', order: 20 },
      },
      {
        op: 'add',
        block: {
          key: 'components-heading',
          section: 'components',
          type: 'heading',
          region: 'main',
          order: 30,
          navLabel: 'Composants',
          settings: { text: 'Composants' },
        },
      },
      {
        op: 'add',
        block: {
          key: 'components',
          section: 'components',
          type: 'components',
          region: 'main',
          order: 31,
        },
      },
      {
        op: 'add',
        block: {
          key: 'size-heading',
          section: 'size',
          type: 'heading',
          region: 'main',
          order: 40,
          essential: true,
          navLabel: 'Ma taille',
          settings: { text: 'Ma taille' },
        },
      },
      {
        op: 'add',
        block: {
          key: 'size',
          section: 'size',
          type: 'size-advisor',
          region: 'main',
          order: 41,
          essential: true,
        },
      },
      {
        op: 'add',
        block: {
          key: 'workshop-heading',
          section: 'workshop',
          type: 'heading',
          region: 'main',
          order: 70,
          navLabel: 'Entretien & atelier',
          settings: { text: 'Entretien & atelier' },
        },
      },
      {
        op: 'add',
        block: {
          key: 'maintenance',
          section: 'workshop',
          type: 'maintenance',
          region: 'main',
          order: 71,
          settings: { workshop: true },
        },
      },
    ],
  },
  {
    id: 'pack-picker',
    description: 'Vendu par lot : on choisit le nombre de lots.',
    priority: 20,
    when: { fact: 'profile.packSize', op: 'gt', value: 1 },
    then: [
      {
        op: 'add',
        block: {
          key: 'pack',
          type: 'pack-picker',
          region: 'signoff',
          order: 60,
          essential: true,
          settings: { options: [1, 2, 3] },
        },
      },
    ],
  },
  {
    id: 'eco-impact',
    description: 'Impact CO₂ connu : on le traduit en km de voiture.',
    priority: 20,
    when: { fact: 'profile.co2Kg', op: 'exists' },
    then: [
      {
        op: 'add',
        block: { key: 'eco', type: 'eco', region: 'main', order: 20 },
      },
    ],
  },
  {
    id: 'safety-section',
    description: 'Limite d’usage ou notice : section « Avant de partir ».',
    priority: 30,
    when: {
      any: [
        { fact: 'product.usageRestriction', op: 'exists' },
        { fact: 'product.notice', op: 'exists' },
      ],
    },
    then: [
      {
        op: 'add',
        block: {
          key: 'safety-heading',
          section: 'safety',
          protected: true,
          type: 'heading',
          region: 'main',
          order: 60,
          navLabel: 'Avant de partir',
          settings: { text: 'Avant de partir' },
        },
      },
    ],
  },
  {
    id: 'safety-warning',
    description: 'Limite d’usage : avertissement protégé, toujours visible.',
    priority: 31,
    when: { fact: 'product.usageRestriction', op: 'exists' },
    then: [
      {
        op: 'add',
        block: {
          key: 'warning',
          section: 'safety',
          type: 'warning',
          region: 'main',
          order: 61,
          essential: true,
          protected: true,
        },
      },
    ],
  },
  {
    id: 'lab-tests',
    description: 'Produit technique testé : on montre les tests.',
    priority: 32,
    when: {
      all: [
        { fact: 'product.labTests', op: 'exists' },
        { fact: 'profile.archetype', op: 'eq', value: 'expedition' },
      ],
    },
    then: [
      {
        op: 'add',
        block: {
          key: 'lab-tests',
          section: 'safety',
          type: 'lab-tests',
          region: 'main',
          order: 62,
        },
      },
    ],
  },
  {
    id: 'manual',
    description: 'Notice disponible : lien vers le PDF.',
    priority: 33,
    when: { fact: 'product.notice', op: 'exists' },
    then: [
      {
        op: 'add',
        block: {
          key: 'manual',
          section: 'safety',
          type: 'manual',
          region: 'main',
          order: 63,
        },
      },
    ],
  },
  {
    id: 'visitor-beginner',
    description: 'Visiteur débutant : ton simple, moins de technique.',
    priority: 50,
    when: { fact: 'context.level', op: 'eq', value: 'débutant' },
    then: [
      { op: 'tone', value: 'friendly' },
      {
        op: 'update',
        key: 'benefits',
        patch: { settings: { variant: 'chips' } },
      },
      { op: 'update', key: 'components', patch: { settings: { limit: 3 } } },
      { op: 'remove', key: 'lab-tests' },
      // Protected: the engine refuses, the warning stays.
      { op: 'remove', key: 'warning' },
    ],
  },
  {
    id: 'visitor-expert',
    description:
      'Visiteur expert : fiche technique et tests, même pour un basique.',
    priority: 50,
    when: { fact: 'context.level', op: 'eq', value: 'expert' },
    then: [
      { op: 'tone', value: 'expert' },
      {
        op: 'update',
        key: 'benefits',
        patch: { settings: { variant: 'grid' } },
      },
      {
        op: 'add',
        block: {
          key: 'lab-tests',
          section: 'safety',
          type: 'lab-tests',
          region: 'main',
          order: 62,
        },
      },
    ],
  },
];
