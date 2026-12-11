/**
 * Adresse de contact d'Ambux. Elle sert aux pages légales (mentions légales,
 * politique de confidentialité) et au formulaire d'avis.
 *
 * TODO: l'adresse dédiée Ambux n'existe pas encore. Quand elle sera créée,
 * remplacer `contact@ambux.example` ci-dessous : c'est la seule ligne à changer.
 * Ne pas mettre ici une adresse personnelle.
 */
export const CONTACT_EMAIL = "contact@ambux.example";

/** Domaine réservé aux exemples (RFC 2606) : l'adresse n'est pas encore une vraie boîte. */
export function isExampleEmail(email: string): boolean {
  return /\.(example|invalid)$/i.test(email.trim());
}
