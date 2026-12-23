
const avatar = (file) => `${import.meta.env.BASE_URL}avatars/${file}`;

export const students = [
  {
    id: 'BC-2026-001',
    name: 'Abebe Kebede',
    email: 'abebe.kebede@bootcamp.dev',
    course: 'Frontend Development',
    image: avatar('amara-okafor.svg'),
  },
  {
    id: 'BC-2026-002',
    name: 'Sara Mohammed',
    email: 'sara.mohammed@bootcamp.dev',
    course: 'Full-Stack JavaScript',
    image: avatar('liam-bennett.svg'),
  },
  {
    id: 'BC-2026-003',
    name: 'Dawit Tadesse',
    email: 'dawit.tadesse@bootcamp.dev',
    course: 'UI/UX Design',
    image: avatar('sofia-marchetti.svg'),
  },
  {
    id: 'BC-2026-004',
    name: 'Hana Bekele',
    email: 'hana.bekele@bootcamp.dev',
    course: 'Backend Engineering',
    image: avatar('kenji-tanaka.svg'),
  },
  {
    id: 'BC-2026-005',
    name: 'Yonas Alemu',
    email: 'yonas.alemu@bootcamp.dev',
    course: 'Data Science',
    image: avatar('priya-nair.svg'),
  },
  {
    id: 'BC-2026-006',
    name: 'Meron Tesfaye',
    email: 'meron.tesfaye@bootcamp.dev',
    course: 'Mobile Development',
    image: avatar('mateo-alvarez.svg'),
  },
  {
    id: 'BC-2026-007',
    name: 'Samuel Girma',
    email: 'samuel.girma@bootcamp.dev',
    course: 'Frontend Development',
    image: avatar('hannah-lindqvist.svg'),
  },
  {
    id: 'BC-2026-008',
    name: 'Liya Getachew',
    email: 'liya.getachew@bootcamp.dev',
    course: 'DevOps & Cloud',
    image: avatar('omar-haddad.svg'),
  },
  {
    id: 'BC-2026-009',
    name: 'Bethlehem Worku',
    email: 'bethlehem.worku@bootcamp.dev',
    course: 'UI/UX Design',
    image: avatar('chloe-dubois.svg'),
  },
  {
    id: 'BC-2026-010',
    name: 'Nahom Solomon',
    email: 'nahom.solomon@bootcamp.dev',
    course: 'Full-Stack JavaScript',
    image: avatar('daniel-mensah.svg'),
  },
  {
    id: 'BC-2026-011',
    name: 'Eden Bekele',
    email: 'eden.bekele@bootcamp.dev',
    course: 'Data Science',
    image: avatar('elena-petrova.svg'),
  },
  {
    id: 'BC-2026-012',
    name: 'Mikias Tesfaye',
    email: 'mikias.tesfaye@bootcamp.dev',
    course: 'Backend Engineering',
    image: avatar('noah-williams.svg'),
  },
];

export default students;
