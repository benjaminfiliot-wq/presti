import type { Metadata } from 'next'
import PageMetier from '@/app/PageMetier'

export const metadata: Metadata = {
  alternates: { canonical: '/grossistes-fabricants' },
  title: 'Petits grossistes et fabricants : vos commandes lues, préparées, validées',
  description: 'Agence IA pour les négoces, ateliers et fabricants de 5 à 30 personnes : commandes lues et préparées dans votre logiciel de gestion, validées par un humain.',
}

export default function Page() {
  return <PageMetier id="grossistes" />
}
