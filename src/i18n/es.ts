// Textos de interfaz en español (idioma por defecto). El contenido (eventos, proyectos, miembros) vive en src/content.
export const es = {
  nav: {
    label: 'Principal',
    club: 'club',
    events: 'eventos',
    team: 'equipo',
    join: 'unirme',
    openMenu: 'Abrir menú',
  },
  menu: { label: 'Menú', mobileNav: 'Menú móvil', close: 'cerrar', cta: 'Quiero unirme' },
  lang: { label: 'Idioma', es: 'Español', en: 'English', switchTo: 'Cambiar a' },
  footer: { photo: 'Foto del Chimborazo:' },
  seo: { defaultDescription: 'PoliByte · Club de la Carrera de Software (ESPOCH)' },
  join: {
    title: 'Unirme',
    description: 'Cómo ser parte de PoliByte: formulario de ingreso, grupo y primera reunión presencial.',
    kicker: 'Ingreso al club',
    h1: 'Únete al club.',
    lead: 'Abierto a toda la carrera y a todo público. Solo necesitas ganas de construir con otros.',
    open: 'inscripciones abiertas',
    formTitle: 'Formulario de ingreso',
    formCopy: 'Toma pocos minutos. Con tus respuestas te contactamos para sumarte al club.',
    fill: 'Llenar formulario de ingreso',
    note: 'Se abre en Microsoft Forms, en otra pestaña.',
    stepsNav: 'Cómo es el ingreso',
    formNav: 'Formulario',
    back: 'Volver al inicio',
    steps: [
      { title: 'Llenas el formulario', text: 'Con tus datos y lo que te interesa construir.' },
      { title: 'Te sumamos al grupo', text: 'Te escribimos y te agregamos al grupo del club.' },
      { title: 'Asistes a tu primera reunión', text: 'Tu ingreso se concreta cuando asistes a las reuniones presenciales del club.' },
    ],
  },
};
export type Dict = typeof es;
