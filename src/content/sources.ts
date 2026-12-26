/** Where each fact was checked. Never linked from the children's pages. */
export const SOURCES: Record<string, { name: string; url: string }> = {
  pubchem: { name: 'PubChem periodic table', url: 'https://pubchem.ncbi.nlm.nih.gov/periodic-table/' },
  iupac: { name: 'IUPAC atomic weights table (names, symbols, numbers)', url: 'https://iupac.qmul.ac.uk/AtWt/' },
  'rsc-h': { name: 'Royal Society of Chemistry, hydrogen', url: 'https://periodic-table.rsc.org/element/1/hydrogen' },
  'rsc-he': { name: 'Royal Society of Chemistry, helium', url: 'https://periodic-table.rsc.org/element/2/helium' },
  'rsc-n': { name: 'Royal Society of Chemistry, nitrogen', url: 'https://periodic-table.rsc.org/element/7/nitrogen' },
  'rsc-o': { name: 'Royal Society of Chemistry, oxygen', url: 'https://periodic-table.rsc.org/element/8/oxygen' },
  'rsc-ne': { name: 'Royal Society of Chemistry, neon', url: 'https://periodic-table.rsc.org/element/10/neon' },
  'nasa-sun': { name: 'NASA, facts about the Sun', url: 'https://science.nasa.gov/sun/facts/' },
  'nasa-states': { name: 'NASA Glenn, phases of matter', url: 'https://www.grc.nasa.gov/www/k-12/airplane/state.html' },
  'aps-he': { name: 'American Physical Society, discovery of helium', url: 'https://www.aps.org/apsnews/2014/08/discovery-of-helium-1868' },
  'aalto-he': { name: 'Aalto University, helium', url: 'https://users.aalto.fi/~thunebe1/theory/helium.html' },
}
