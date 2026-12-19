// Real contacts supplied by the client (Canada, Brazil, England, Macau and Hong Kong).
// Markets still marked `example: true` are placeholders until the client sends the real importers.
export type Importer = {
  name: string
  role: 'agent' | 'importer'
  city: string
  address?: string[]
  email: string
  phone?: string
  mobile?: string
  contact?: string
  website?: string
  example?: boolean
}

const example = (n: number, city: string, dial: string): Importer => ({
  name: `Example Importer ${n}`, role: 'importer', city, email: `importer${n}@example.com`, phone: `${dial} 000 000 ${String(n).padStart(4, '0')}`, example: true,
})

const VINOMAC: Importer = {
  name: 'Vinomac Ltd', role: 'importer', city: 'Macau',
  address: ['Luso International Bank Building, Rm. 2211', '1-3 Rua Dr. Pedro Jose Lobo', 'Macau, China'],
  email: 'contact@vinomacwines.com', phone: '+853 2841 0231', contact: 'Luis Heredia', mobile: '+853 6666 5056', website: 'http://vinomacwines.com',
}

// keyed by market: a country code, or a Canadian province (CA-ON, CA-QC)
export const IMPORTERS: Record<string, Importer[]> = {
  'CA-ON': [{
    name: 'FWP', role: 'agent', city: 'Toronto, ON',
    address: ['4 Sousa Mendes St', 'M6P 0A8', 'Toronto, ON', 'Canada'],
    email: 'fwp@winesofportugal.ca',
  }],
  'CA-QC': [{
    name: 'AB2vin Inc.', role: 'agent', city: 'Sutton, Québec',
    address: ['CP 2133', 'Sutton BP, Québec', 'J0E 2K0', 'Canada'],
    email: 'contact@ab2vin.ca', phone: '+1 450 525 0171', website: 'https://www.ab2vin.ca/quinta-da-touriga',
  }],
  BR: [{
    name: 'Épice', role: 'importer', city: 'Guarulhos, São Paulo',
    address: ['Rua Jamil João Zarif, 684 · Galpão 24', 'Jardim Santa Vicência · Guarulhos', 'São Paulo · CEP 07140-000', 'Brasil'],
    email: 'epice@epice.com.br', phone: '+55 11 2910-4662', website: 'https://www.epice.com.br/produtor/j-rosas-quinta-da-touriga/',
  }],
  LU: [example(7, 'Luxembourg', '+352')],
  PT: [example(8, 'Lisboa', '+351'), example(9, 'Porto', '+351')],
  SE: [example(10, 'Stockholm', '+46'), example(11, 'Göteborg', '+46')],
  GB: [{
    name: 'Southern Wines Ltd.', role: 'importer', city: 'Andover, Hampshire',
    address: ['71 Vernham Row', 'Vernham Dean', 'Andover', 'Hampshire SP11 0LH', 'England'],
    email: 'info@southernwines.co.uk', phone: '+44 1264 737770', website: 'https://southernwines.co.uk',
  }],
  MO: [VINOMAC],
  HK: [VINOMAC],
}
