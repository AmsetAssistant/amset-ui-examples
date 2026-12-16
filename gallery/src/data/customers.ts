import { dayFromToday } from './today'

export type Plan = 'Starter' | 'Team' | 'Enterprise'
export type CustomerStatus = 'Active' | 'Trial' | 'Overdue' | 'Churned'

export const PLANS: readonly Plan[] = ['Starter', 'Team', 'Enterprise']
export const STATUSES: readonly CustomerStatus[] = ['Active', 'Trial', 'Overdue', 'Churned']
export const OWNERS = ['Elena Rossi', 'Marcus Webb', 'Aisha Khan', 'Tomás Ortega'] as const
export type Owner = (typeof OWNERS)[number]

export interface Customer {
  readonly id: string
  readonly company: string
  readonly contact: string
  readonly email: string
  readonly city: string
  readonly country: string
  readonly plan: Plan
  readonly status: CustomerStatus
  readonly owner: Owner
  /** Monthly recurring revenue, in euros. */
  readonly mrr: number
  readonly seats: number
  /** `YYYY-MM-DD` */
  readonly since: string
  readonly lastContact: string
}

type Row = readonly [string, string, string, string, string, Plan, CustomerStatus, Owner, number, number, number, number]

/** company, contact, email domain, city, country, plan, status, owner, MRR, seats, customer for (days), last contact (days ago) */
const ROWS: readonly Row[] = [
  ['Northwind Traders', 'Hannah Becker', 'northwind.de', 'Hamburg', 'Germany', 'Enterprise', 'Active', 'Elena Rossi', 4_800, 120, 1_210, 1],
  ['Harbor & Pine', 'Oliver Grant', 'harborpine.co.uk', 'Bristol', 'United Kingdom', 'Team', 'Active', 'Marcus Webb', 1_150, 28, 640, 3],
  ['Bluebird Bakery', 'Camille Laurent', 'bluebird.fr', 'Lyon', 'France', 'Starter', 'Overdue', 'Aisha Khan', 190, 4, 210, 0],
  ['Alpine Outfitters', 'Lukas Huber', 'alpine-outfitters.at', 'Innsbruck', 'Austria', 'Team', 'Active', 'Elena Rossi', 980, 22, 15, 0],
  ['Fjord Logistics', 'Ingrid Solberg', 'fjordlog.no', 'Bergen', 'Norway', 'Enterprise', 'Active', 'Tomás Ortega', 6_200, 180, 930, 1],
  ['Copperleaf Studio', 'Noah Fischer', 'copperleaf.studio', 'Berlin', 'Germany', 'Starter', 'Trial', 'Marcus Webb', 0, 3, 1, 1],
  ['Sol y Sombra Hotels', 'Lucía Navarro', 'solysombra.es', 'Seville', 'Spain', 'Enterprise', 'Active', 'Tomás Ortega', 3_900, 95, 720, 6],
  ['Greenfield Farms', 'Peter Novak', 'greenfield.cz', 'Brno', 'Czechia', 'Team', 'Overdue', 'Aisha Khan', 640, 15, 380, 12],
  ['Lighthouse Dental', 'Sophie Martin', 'lighthouse-dental.ie', 'Cork', 'Ireland', 'Starter', 'Active', 'Elena Rossi', 240, 6, 290, 9],
  ['Vela Robotics', 'Marco Bianchi', 'velarobotics.it', 'Turin', 'Italy', 'Enterprise', 'Active', 'Marcus Webb', 5_400, 140, 1_050, 2],
  ['Oakridge Legal', 'James Whitaker', 'oakridgelegal.co.uk', 'Leeds', 'United Kingdom', 'Team', 'Churned', 'Aisha Khan', 0, 0, 820, 64],
  ['Tidewater Surf Co.', 'Inês Costa', 'tidewater.pt', 'Porto', 'Portugal', 'Starter', 'Active', 'Tomás Ortega', 160, 4, 160, 20],
  ['Kestrel Analytics', 'Anna Kowalska', 'kestrel.pl', 'Kraków', 'Poland', 'Team', 'Trial', 'Elena Rossi', 0, 12, 8, 2],
  ['Maple & Mortar', 'Daniel Moreau', 'maplemortar.be', 'Ghent', 'Belgium', 'Team', 'Active', 'Marcus Webb', 870, 19, 470, 5],
  ['Polar Bear Cold Chain', 'Mikko Virtanen', 'polarbear.fi', 'Tampere', 'Finland', 'Enterprise', 'Overdue', 'Tomás Ortega', 4_300, 110, 560, 4],
  ['Riverside Clinic', 'Eva Lindgren', 'riversideclinic.se', 'Uppsala', 'Sweden', 'Team', 'Active', 'Aisha Khan', 720, 16, 300, 7],
  ['Saffron Kitchen', 'Ravi Mehta', 'saffronkitchen.nl', 'Utrecht', 'Netherlands', 'Starter', 'Active', 'Elena Rossi', 120, 3, 120, 30],
  ['Atlas Architects', 'Clara Schmidt', 'atlas-arch.ch', 'Zurich', 'Switzerland', 'Team', 'Active', 'Marcus Webb', 1_320, 30, 690, 2],
  ['Moonlight Cinemas', 'Hugo Lefèvre', 'moonlight.fr', 'Bordeaux', 'France', 'Starter', 'Churned', 'Tomás Ortega', 0, 0, 400, 90],
  ['Quarry Stone Works', 'Patrick Doyle', 'quarrystone.ie', 'Galway', 'Ireland', 'Starter', 'Trial', 'Aisha Khan', 0, 2, 4, 3],
  ['Zephyr Wind Energy', 'Jonas Petersen', 'zephyr.dk', 'Aarhus', 'Denmark', 'Enterprise', 'Active', 'Elena Rossi', 7_100, 210, 1_400, 1],
  ['Little Fox Toys', 'Martina Rossi', 'littlefox.it', 'Bologna', 'Italy', 'Starter', 'Active', 'Marcus Webb', 210, 5, 250, 14],
  ['Granite Peak Gyms', 'Thomas Wagner', 'granitepeak.de', 'Munich', 'Germany', 'Team', 'Active', 'Tomás Ortega', 1_040, 25, 510, 8],
  ['Coral Bay Travel', 'Elif Yilmaz', 'coralbay.gr', 'Athens', 'Greece', 'Team', 'Overdue', 'Aisha Khan', 560, 12, 330, 18],
  ['Silverline Media', 'Julia Weber', 'silverline.at', 'Vienna', 'Austria', 'Enterprise', 'Active', 'Marcus Webb', 3_600, 85, 880, 3],
]

const ID_WIDTH = 4

function toCustomer(row: Row, index: number): Customer {
  const [company, contact, domain, city, country, plan, status, owner, mrr, seats, sinceDays, lastContactDays] = row
  const firstName = (contact.split(' ')[0] ?? contact).normalize('NFD').replace(/[\u0300-\u036f]/g, '')
  return {
    id: `CUS-${String(index + 1).padStart(ID_WIDTH, '0')}`,
    company,
    contact,
    email: `${firstName.toLowerCase()}@${domain}`,
    city,
    country,
    plan,
    status,
    owner,
    mrr,
    seats,
    since: dayFromToday(-sinceDays),
    lastContact: dayFromToday(-lastContactDays),
  }
}

export const CUSTOMERS: readonly Customer[] = ROWS.map(toCustomer)
