export interface UserAdministrationRow extends Record<string, unknown> {
  status: boolean;
  identity: string;
  fullName: string;
  user: string;
  actions?: string;
}

export const USER_ADMINISTRATION_DATA: UserAdministrationRow[] = [
  {
    status: true,
    identity: '***** 0180',
    fullName: 'Maria Teresa Gonzalez Martinez',
    user: 'mtgonzalez',
  },
  {
    status: false,
    identity: '***** 0181',
    fullName: 'Carlos Alberto Ramirez Silva',
    user: 'cramirez',
  },
  {
    status: false,
    identity: '***** 0182',
    fullName: 'Isabella Sofia Torres Pineda',
    user: 'itorres',
  },
  {
    status: false,
    identity: '***** 0183',
    fullName: 'Ricardo Andres Jimenez Delgado',
    user: 'rjimenez',
  },
  {
    status: false,
    identity: '***** 0184',
    fullName: 'Fernanda Lucia Castro Ortega',
    user: 'fcastro',
  },
  {
    status: false,
    identity: '***** 0185',
    fullName: 'Sebastian Alejandro Cordero Ruiz',
    user: 'scordero',
  },
  {
    status: false,
    identity: '***** 0181',
    fullName: 'María Jesús Jimenez Castro',
    user: 'mjimenez',
  },
  {
    status: false,
    identity: '***** 0181',
    fullName: 'Jose Pablo Quirós Herrera',
    user: 'jpquiros',
  },
  {
    status: true,
    identity: '***** 0181',
    fullName: 'Juan Esteban Villalobos Artavia',
    user: 'jevillalobos',
  },
];

