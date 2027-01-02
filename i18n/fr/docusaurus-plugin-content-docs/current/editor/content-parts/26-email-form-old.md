---
title: Générateur de formulaire e-mail [ancien]
description: Construire un formulaire de contact simple à partir d'un bloc de texte de codes de champ et envoyer les valeurs par e-mail.
sidebar_position: 26
---

# Générateur de formulaire e-mail [ancien]

Utilisez la partie de contenu **Email form generator [old]** pour construire un formulaire simple à partir d'un bloc de texte de codes de champ et envoyer les valeurs soumises par e-mail.

:::warning
Cette partie de contenu est obsolète. Utilisez [Formulaire](25-form.md) pour les nouveaux formulaires.
:::

![Formulaire de la partie de contenu Email form generator (old)](/img/manual/fr/email-form-old/01-editor.webp)

## Ajouter cette partie de contenu {/* #add-this-content-part */}
1. Ouvrez **Articles** dans le menu principal et choisissez **Centre d’articles**.
2. Développez le niveau et cliquez sur le bouton crayon de la ligne de l'article.
3. Choisissez le type de contenu dans la liste déroulante et cliquez sur **Ajouter un nouvel élément de contenu**.
4. Remplissez le formulaire et cliquez sur **Enregistrer & fermer**.

## Champs {/* #fields */}
| Champ | Rôle |
| --- | --- |
| Subject | Ligne d'objet de l'e-mail. |
| Recipient | Adresse du destinataire stockée. L'e-mail est toujours envoyé au destinataire global du formulaire défini par l'administrateur. |
| Button text | Texte du bouton de soumission. Par défaut **Send**. |
| Send as | Format de l'e-mail : **Texte brut** ou **HTML**. |
| Form fields | Définitions des champs, un champ par ligne, au format `TYPE\|name\|required\|label\|length,maxheight\|value or options\|width`. |

## Codes de champ {/* #field-codes */}
| Code | Signification |
| --- | --- |
| `IT` | Champ de texte sur une ligne. |
| `IN` | Champ de texte sur une ligne acceptant uniquement des nombres. |
| `IP` | Champ de mot de passe. |
| `IH` | Champ caché. |
| `TA` | Zone de texte multiligne. |
| `SM` | Menu de sélection. Séparez les options avec `#` sous forme de paires `value%text`. |
| `SL` | Liste de sélection à choix multiples. |
| `IC` | Groupe de cases à cocher. |
| `IR` | Groupe de boutons radio. |
| `SC` | Menu de sélection de pays. |
| `CA` | Code captcha avec image. Toujours obligatoire. |

## Remarques {/* #notes */}
:::note
Une valeur `required` égale à `1` marque le champ comme obligatoire. Le champ captcha est toujours obligatoire.
:::

:::note
Les lignes qui ne commencent pas par un code de champ connu sont ignorées.
:::

:::note
La partie de contenu utilise une mise en page fixe sans modèles. Elle n'a pas de messages d'erreur par champ, pas de stockage de résultats et pas de double opt-in.
:::

:::note
L'e-mail du formulaire est envoyé sous forme de tableau texte brut au destinataire global du formulaire configuré par l'administrateur.
:::

:::note
Le formulaire vérifie le référent, limite le nombre de soumissions par minute depuis la même adresse et répond aux vérifications échouées par une page d'erreur traduite.
:::

:::note
Les champs cachés que vous ajoutez manuellement peuvent définir la langue du formulaire, le jeu de caractères, le nom du destinataire, les libellés d'erreur et les cibles de redirection.
:::

:::tip
Utilisez plutôt la partie de contenu [Formulaire](25-form.md) actuelle. Elle propose des modèles, des vérifications de champs, le stockage de résultats, les téléversements et l'opt-in à la newsletter.
:::

## Voir aussi {/* #see-also */}
- [Formulaire](25-form.md)
- [Newsletter](27-newsletter-cp.md)
- [Livre d'or/commentaire](28-guestbook.md)
