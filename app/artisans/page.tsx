import type { Metadata } from 'next'
import PageMetier from '@/app/PageMetier'

export const metadata: Metadata = {
  alternates: { canonical: '/artisans' },
  title: 'Artisans et BTP : une équipe digitale qui décroche, chiffre et relance',
  description: 'Agence IA pour les entreprises du bâtiment de 5 à 20 personnes : réceptionniste vocale, devis validés par un humain, relances, stock. Parlons de votre activité.',
}

export default function Page() {
  return <PageMetier id="artisans" />
}
