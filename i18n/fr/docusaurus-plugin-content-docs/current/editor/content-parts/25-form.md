---
title: Formulaire
description: Construire un formulaire à partir de champs configurables et envoyer ou stocker les valeurs soumises.
sidebar_position: 25
---

# Formulaire

Utilisez la partie de contenu **Formulaire de contact** pour construire un formulaire à partir de champs configurables. phpwcms vérifie la saisie, envoie les valeurs par e-mail à un ou plusieurs destinataires et peut stocker chaque soumission pour téléchargement.

![Formulaire de la partie de contenu Form](/img/manual/fr/form/01-editor.webp)

## Ajouter cette partie de contenu {/* #add-this-content-part */}
1. Ouvrez **Articles** dans le menu principal et choisissez **Centre d’articles**.
2. Développez le niveau et cliquez sur le bouton crayon de la ligne de l'article.
3. Choisissez le type de contenu dans la liste déroulante et cliquez sur **Ajouter un nouvel élément de contenu**.
4. Remplissez le formulaire et cliquez sur **Enregistrer & fermer**.

## Champs {/* #fields */}
Le formulaire comporte cinq onglets.

### Destinataire et nouveau message {/* #recipient--new-message */}
| Champ | Rôle |
| --- | --- |
| Subject | Ligne d'objet de l'e-mail. Ajoutez un champ de formulaire pour insérer sa valeur dans l'objet. Laissez vide pour utiliser l'objet par défaut. |
| Recipient | Adresse ou adresses e-mail, séparées par `;`, ou champ de formulaire Email dont la valeur devient le destinataire. |
| From email | Adresse utilisée comme expéditeur : une adresse, l'adresse système ou un champ de formulaire Email. |
| From name | Nom utilisé comme expéditeur : votre texte, le nom du système ou un champ de formulaire. |
| Copy to | Envoie aussi une copie. Choisissez un champ de formulaire qui reçoit la copie, ou saisissez des adresses fixes séparées par `;`. Un champ **Checkbox (email copy on/off)** permet au visiteur de refuser la copie. |
| Email of recipient must be different from sender | Refuse la soumission lorsque l'adresse de copie est égale à une adresse de destinataire. |

### Textes {/* #texts */}
| Champ | Rôle |
| --- | --- |
| Startup text (Default) | Texte affiché au-dessus du formulaire tant qu'il n'est pas soumis. Choisissez Text ou HTML. |
| On success | Message affiché après une soumission valide, ou cible de redirection. Choisissez Text, HTML ou Redirect. |
| On error | Message affiché après une vérification échouée, ou cible de redirection. Choisissez Text, HTML ou Redirect. |

### Formulaire {/* #form */}
| Champ | Rôle |
| --- | --- |
| Alignment | Mise en page des libellés : libellés à gauche dans des lignes de tableau, libellés au-dessus des champs, mise en page moderne ou mise en page HTML personnalisée. |
| Form class | Classe CSS facultative pour le formulaire. |
| Label wrap | Caractères qui entourent le texte du libellé. |
| Required mark | Caractère affiché à côté des champs obligatoires. |
| Error class | Classe CSS pour les messages d'erreur des champs. |
| Novalidate | Désactive les vérifications intégrées du navigateur pour le formulaire. |
| PHP validation | Nom d'une fonction de validation personnalisée. |
| Form fields | Vos champs. Utilisez **Ajouter un champ** pour ajouter une carte de champ et **Tout déplier** ou **Tout replier** pour ouvrir ou fermer toutes les cartes. |

Chaque carte de champ comporte **Type**, **Nom**, **Étiquette**, des paramètres de taille et de maximum, **Requis**, **Effacer**, **Valeur**, **Propirétaire de la lettre d’infos**, **Texte d’erreur**, **Classe CSS**, **Style CSS** et une poignée de tri.

Les types de champ disponibles sont **Texte**, **Email**, **Téléphone**, **URL (adresse web)**, **Numéro**, **Date**, **Heure**, **Sélecteur de couleur**, **Curseur**, **Texte (multi-lignes)**, **Texte (spécial)**, **Caché**, **Mot de passe**, **Select email menu**, **SéŽlectionner le menu**, **Select country menu**, **Menu de la liste**, **Lettres d’infos > expédiées**, **Checkbox**, **Checkbox (email copy on/off)**, **Bouton radio**, **Upload fichier**, **ReCAPTCHA**, **Invisible reCAPTCHA**, **Captcha code**, **Captcha image**, **Math spam protect**, **Bouton d’envoi**, **Bouton reset**, **Séparateur** et **Séparateur (texte)**.

Pour les champs de menu, de case à cocher, de bouton radio et de liste, saisissez une option par ligne sous la forme `label-|-value`. La valeur est facultative et vaut par défaut le libellé.

### Modèle {/* #template */}
| Champ | Rôle |
| --- | --- |
| Custom HTML | Mise en page complète pour le mode d'alignement **Personnalisé**. Le menu des espaces réservés insère les balises `{Field}`, `{ERROR:Field}` et `{LABEL:Field}`. |
| Recipient template | Corps de l'e-mail envoyé au destinataire. Choisissez Text ou HTML. |
| Copy template | Corps de l'e-mail de copie. Cochez la case pour réutiliser l'e-mail du destinataire. |

### Résultat {/* #result */}
| Champ | Rôle |
| --- | --- |
| Save form results | Stocke chaque soumission réussie pour que vous puissiez la télécharger. |
| Save user profile data | Affiche le sélecteur **Sauvegarder dans le champs** sur les champs et enregistre les valeurs dans les profils utilisateur du frontend. |
| Disable form tracking | Omet le jeton de suivi du formulaire. Recommandé pour les formulaires d'envoi à un ami. |
| Download | Télécharge toutes les soumissions stockées de ce formulaire. Le bouton indique le nombre de lignes stockées. |
| Delete all results of this form | Supprime toutes les soumissions stockées. Administrateurs uniquement. |
| Allow download / API key | Autorise un lien de téléchargement public avec la clé API. |

## Remarques {/* #notes */}
:::note
Les champs obligatoires affichent la marque obligatoire et doivent être remplis. Les adresses e-mail invalides sont refusées.
:::

:::note
Les champs de téléversement acceptent des fichiers jusqu'à la taille donnée et les stockent de façon privée. L'e-mail renvoie un lien vers le fichier au lieu de le joindre, sauf si vous choisissez de le joindre.
:::

:::note
Les champs captcha, **Math spam protect** et les champs reCAPTCHA ne sont autorisés qu'une fois par formulaire.
:::

:::note
Dans le texte **En cas de réussite**, vous pouvez insérer la valeur de n'importe quel champ du formulaire avec `{Field}`, l'adresse anonymisée du visiteur avec `{REMOTE_IP}` et un bloc d'adresses de copie avec `[EMAIL_COPY]…[/EMAIL_COPY]`. Les espaces réservés inconnus sont supprimés. Le texte **En cas d’erreur** ne remplace pas les valeurs des champs du formulaire.
:::

:::note
Dans les corps d'e-mail **Recipient template** et **Copier le gabarit**, vous pouvez insérer la valeur de n'importe quel champ du formulaire avec `{Field}`, l'adresse anonymisée du visiteur avec `{REMOTE_IP}`, l'adresse de la page avec `{FORM_URL}` et la date avec `{DATE:format}`. Les espaces réservés inconnus sont supprimés.
:::

:::note
Dans la mise en page HTML personnalisée, les balises `{Field}`, `{LABEL:Field}` et `{ERROR:Field}` insèrent un contrôle de champ, son libellé et son texte d'erreur. Les blocs entre `[IF_ERROR:Field]` et `[/IF_ERROR]` ne s'affichent que lorsque ce champ échoue à la vérification ; utilisez `[ELSE_ERROR:Field]` et `[/ELSE_ERROR]` pour le cas où elle réussit.
:::

:::tip
Ajoutez un champ **Bouton d’envoi** à la fin du formulaire pour que les visiteurs puissent le soumettre.
:::

:::tip
Avec **Sauvegarder à partir des résultats** activé, utilisez **Téléchargez** dans l'onglet **Résultat** pour exporter les soumissions stockées.
:::

:::tip
**Autoriser le téléchargement** crée un lien public avec la clé API. Utilisez **Réinitialiser** pour créer une nouvelle clé, puis copiez le lien.
:::

## Voir aussi {/* #see-also */}
- [Générateur de formulaire e-mail [ancien]](26-email-form-old.md)
- [Newsletter](27-newsletter-cp.md)
- [Carte électronique](24-ecard.md)
