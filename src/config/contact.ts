/**
 * Adresse de contact d'Ambux. Elle sert aux pages légales (mentions légales,
 * politique de confidentialité) et au formulaire d'avis.
 *
 * Adresse dédiée Ambux (boîte Gmail créée pour l'application).
 * Pour la changer, modifier la ligne ci-dessous : c'est la seule ligne à changer.
 * Ne pas mettre ici une adresse personnelle.
 */
export const CONTACT_EMAIL = "ambux.contact@gmail.com";

/** Domaine réservé aux exemples (RFC 2606) : l'adresse n'est pas encore une vraie boîte. */
export function isExampleEmail(email: string): boolean {
  return /\.(example|invalid)$/i.test(email.trim());
}
