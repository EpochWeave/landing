// Attribution for public/images/photos, shown on /credits. The CC BY files require it.
const commons = (file: string) => `https://commons.wikimedia.org/wiki/File:${encodeURIComponent(file.replace(/ /g, '_'))}`
const by2 = { licence: 'CC BY 2.0', licenceHref: 'https://creativecommons.org/licenses/by/2.0/' }
const by4 = { licence: 'CC BY 4.0', licenceHref: 'https://creativecommons.org/licenses/by/4.0/' }
const cc0 = { licence: 'CC0', licenceHref: 'https://creativecommons.org/publicdomain/zero/1.0/' }
const pd = { licence: 'Public domain', licenceHref: 'https://commons.wikimedia.org/wiki/Commons:Public_domain' }

export const photoCredits = [
  { title: 'Casual Meeting Room', by: 'Dan Gold', href: commons('Casual Meeting Room (Unsplash).jpg'), ...cc0 },
  { title: 'Business professional engages in note-taking during a meeting', by: 'Shixart1985', href: commons('Business professional engages in note-taking during a meeting at a modern office desk.jpg'), ...by2 },
  { title: 'Tired business woman working on laptop at home', by: 'Shixart1985', href: commons('Tired business woman working on laptop at home.jpg'), ...by2 },
  { title: 'View of Nairobi City, Kenya, as taken from Upper Hill', by: 'Elite Jac', href: commons('View of Nairobi City, Kenya. As taken from Upper Hill.jpg'), ...by4 },
  { title: 'Meals Ready to Eat being moved by fork lift in a Texas warehouse', by: 'Patsy Lynch, FEMA', href: commons('FEMA - 37931 - Meals Ready to Eat being moved by fork lift in a Texas warehouse.jpg'), ...pd },
  { title: 'Electricians fixing electricity meter 5', by: 'Jeromi Mikhael', href: commons('Electricians fixing electricity meter 5.jpg'), ...cc0 },
  { title: 'Shopping in Nairobi', by: 'Ninara', href: commons('Shopping in Nairobi (52569512260).jpg'), ...by2 }
]
