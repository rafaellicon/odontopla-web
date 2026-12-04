// Datos centrales del negocio. Editar aquí actualiza toda la web.
//
// Campos marcados como PENDIENTE deben confirmarse con la clínica antes de publicar.
// No se han inventado precios, nombres de profesionales, horarios ni testimonios:
// son datos reales verificables (identidad médica, tarifas, reseñas) y publicar
// información incorrecta puede tener implicaciones legales para un centro sanitario.

export const site = {
  name: 'OdontoPla',
  legalName: 'OdontoPla', // PENDIENTE: razón social / NIF para el aviso legal
  slogan: 'Tu punto de salud bucal',
  domain: 'https://odontopla.es',
  description:
    'Clínica dental familiar en el barrio de El Pla, Alicante. Odontología general, estética dental, implantes y ortodoncia con un trato cercano y moderno.',

  contact: {
    address: {
      street: 'C/ Fiscal Miguel Gutiérrez Carbonell, 22',
      postalCode: '03013',
      city: 'Alicante',
      region: 'Comunidad Valenciana',
      country: 'ES',
      mapsQuery: 'C/ Fiscal Miguel Gutiérrez Carbonell, 22, 03013 Alicante',
    },
    phone: '+34 663 311 862',
    phoneAlt: '+34 966 030 568',
    whatsapp: '+34663311862',
    // Email provisional (Gmail personal). Sustituir por el corporativo de Google
    // Workspace en cuanto esté creado, p. ej. hola@odontopla.es
    email: 'odontoplalicante@gmail.com',
    emailCorporate: null as string | null, // PENDIENTE: hola@odontopla.es (Google Workspace)
  },

  // PENDIENTE de confirmar con la clínica: horario real de atención.
  hours: null as { days: string; time: string }[] | null,

  // PENDIENTE: acceso público (access_key) de Web3Forms (https://web3forms.com, gratuito)
  // para que el formulario de contacto envíe emails sin necesitar backend propio.
  // Sin esta clave, el formulario muestra una alternativa por teléfono/WhatsApp.
  contactFormAccessKey: null as string | null,

  // Equipo confirmado por Cesar (brief de "Mi Negocio en España", mayo 2026).
  // PENDIENTE: nº de colegiado de Vanessa y Felipe, apellido de Felipe y de
  // Valentina, y fotos reales. No se inventan credenciales médicas: se dejan
  // en blanco hasta confirmarlas.
  team: [
    {
      name: 'Vanessa Unda',
      role: 'Odontóloga',
      credential: undefined, // PENDIENTE: nº de colegiado (homologada en España)
    },
    {
      name: 'Felipe', // PENDIENTE: apellido
      role: 'Odontólogo',
      credential: undefined, // PENDIENTE: nº de colegiado (homologado en España)
    },
    {
      name: 'Jobim Herrera',
      role: 'Dirección',
    },
    {
      name: 'Ricardo Unda',
      role: 'Dirección financiera y operaciones',
    },
    {
      name: 'Valentina', // PENDIENTE: apellido
      role: 'Administración',
    },
  ] as { name: string; role: string; credential?: string; bio?: string; photo?: string }[],

  social: {
    instagram: null as string | null, // PENDIENTE
    facebook: null as string | null, // PENDIENTE
    googleBusiness: null as string | null, // PENDIENTE (enlace a la ficha de Google Business Profile)
  },

  // Categorías de tratamiento habituales en una clínica dental generalista.
  // Descripciones genéricas del propio tratamiento (no son afirmaciones específicas
  // de resultados, precios o garantías de OdontoPla). Confirmar con la clínica cuáles
  // se ofrecen realmente y ajustar/retirar las que no correspondan.
  treatments: [
    {
      slug: 'odontologia-general',
      name: 'Odontología general',
      short: 'Revisiones, limpiezas, empastes y diagnóstico preventivo para toda la familia.',
      icon: 'tooth',
    },
    {
      slug: 'implantologia',
      name: 'Implantología dental',
      short: 'Sustitución de piezas dentales perdidas con implantes y corona definitiva.',
      icon: 'implant',
    },
    {
      slug: 'ortodoncia',
      name: 'Ortodoncia',
      short: 'Alineación dental con brackets o alineadores transparentes, para adultos y adolescentes.',
      icon: 'aligner',
    },
    {
      slug: 'estetica-dental',
      name: 'Estética dental',
      short: 'Carillas, blanqueamiento y diseño de sonrisa.',
      icon: 'sparkle',
    },
    {
      slug: 'endodoncia',
      name: 'Endodoncia',
      short: 'Tratamiento de conducto para salvar piezas dañadas o infectadas.',
      icon: 'root',
    },
    {
      slug: 'periodoncia',
      name: 'Periodoncia',
      short: 'Prevención y tratamiento de las enfermedades de las encías.',
      icon: 'gum',
    },
    {
      slug: 'odontopediatria',
      name: 'Odontopediatría',
      short: 'Cuidado dental infantil en un ambiente cercano y sin miedo.',
      icon: 'child',
    },
    {
      slug: 'rehabilitacion-oral',
      name: 'Rehabilitación oral',
      short: 'Prótesis fijas y removibles para recuperar función y estética.',
      icon: 'crown',
    },
    {
      slug: 'cirugia-oral',
      name: 'Cirugía oral',
      short: 'Extracciones y cirugía menor con anestesia local.',
      icon: 'surgery',
    },
  ],
} as const;

export type Treatment = (typeof site.treatments)[number];
