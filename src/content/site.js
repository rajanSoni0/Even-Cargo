export const siteName = 'Even Cargo'

export const navigation = [
  { label: 'Home', to: '/', title: siteName },
  { label: 'Our Impact', to: '/impact', title: `Our Impact | ${siteName}` },
]

export const contactEmail = 'contact@evencargo.in'

export const siteActions = {
  video: { label: "Watch Even Cargo’s story on YouTube", href: "https://www.youtube.com/watch?v=8uCqWU-ZTyU" },
  explore: { label: 'Explore Our Work', to: '/#what-we-do' },
  partner: { label: 'Partner With Us', href: `mailto:${contactEmail}?subject=Partnership%20enquiry` },
  contact: { label: 'Get In Touch', href: `mailto:${contactEmail}` },
}

export const footer = {
  description: 'Creating dignified employment opportunities for women in logistics and delivery across India.',
  address: '630, Lane No. 4, Westend Marg, Saket, New Delhi – 110030',
  social: [
    { label: 'LinkedIn', href: 'https://www.linkedin.com/company/even-cargo/' },
    { label: 'Instagram', href: 'https://www.instagram.com/even_cargo/' },
    { label: 'Facebook', href: 'https://www.facebook.com/evencargo/' },
    { label: 'YouTube', href: siteActions.video.href },
  ],
}
