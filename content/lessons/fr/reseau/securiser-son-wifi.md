---
title: Sécuriser son Wi-Fi
summary: Les réglages à faire une fois dans l’interface de votre box ou de votre routeur pour garder les intrus dehors. Mots de passe, chiffrement, WPS, mises à jour et réseau invité.
order: 2
minutes: 20
level: beginner
risk: low
tools:
  - name: Routeur Wi-Fi 6
    shelf: electronique-reseau
  - name: Câble RJ45 Cat 6
    shelf: electronique-reseau
  - name: Un ordinateur ou un téléphone connecté à la box
callAPro:
  - Vous ne retrouvez plus le mot de passe de l’interface. Appelez votre opérateur avant de réinitialiser la box, car le retour aux réglages d’usine efface aussi vos réglages.
  - Des appareils inconnus reviennent dans la liste après le changement des mots de passe.
  - Votre box ne permet ni de choisir WPA2 ou WPA3, ni de couper le WPS. Demandez à votre opérateur une box plus récente.
quiz:
  - question: Quel chiffrement choisir pour votre Wi-Fi ?
    options:
      - WEP
      - WPA2 ou WPA3
      - Aucun, le mot de passe suffit
    answer: 1
    explanation: Le WEP se casse facilement. WPA2 est robuste, WPA3 l’est encore plus. Sans chiffrement, tout ce qui passe dans l’air peut être lu.
  - question: Pourquoi désactiver le WPS ?
    options:
      - Il ralentit le Wi-Fi
      - Il consomme beaucoup d’électricité
      - Son code à 8 chiffres peut être deviné par un pirate en quelques heures
    answer: 2
    explanation: Une faille connue depuis 2011 permet de trouver le code WPS par essais successifs, puis d’entrer sur le réseau sans connaître le mot de passe.
  - question: Un ami vous demande le Wi-Fi. Que lui donner ?
    options:
      - L’accès au réseau invité
      - Le mot de passe de l’interface de la box
      - Le mot de passe de votre réseau principal
    answer: 0
    explanation: Le réseau invité lui donne Internet sans accès à vos ordinateurs, téléphones et caméras.
---

## Pourquoi c’est important

Un Wi-Fi mal protégé laisse un voisin ou un passant utiliser votre connexion, et parfois approcher les appareils de la maison : ordinateurs, caméras, imprimante. Tout se règle dans l’**interface de la box**, une page web interne, en un quart d’heure.

Si vous faites les réglages en Wi-Fi, la connexion se coupera quand vous changerez le mot de passe. Branchez plutôt l’ordinateur avec un câble RJ45, ou reconnectez-vous ensuite avec le nouveau mot de passe.

## Entrer dans l’interface

1. Regardez l’étiquette collée sous la box ou le routeur. Elle donne l’adresse de l’interface (souvent 192.168.1.1 ou 192.168.0.1) et l’identifiant d’origine.
2. Sur un appareil connecté à la box, tapez cette adresse dans la barre d’adresse du navigateur.
3. Connectez-vous avec l’identifiant de l’étiquette.

## Les réglages de base

1. **Changez le mot de passe de l’interface.** Celui d’origine est parfois un simple « admin », connu de tous. Prenez-en un différent de celui du Wi-Fi.
2. **Choisissez le chiffrement WPA2 ou WPA3** (voir le tableau). Si un vieil appareil ne se connecte plus en WPA3, prenez le mode mixte WPA2/WPA3.
3. **Mettez un mot de passe Wi-Fi long** : au moins 12 caractères mêlant majuscules, minuscules, chiffres et signes, ou une phrase de plusieurs mots que vous seul connaissez.
4. **Renommez le réseau** sans votre nom, votre adresse ni rien de personnel.
5. **Désactivez le WPS**, le bouton ou le code à 8 chiffres qui permet de se connecter sans mot de passe. Une faille connue permet de deviner ce code.
6. **Coupez l’administration à distance** si vous ne vous en servez pas : elle rend l’interface de la box accessible depuis Internet.

## Quel chiffrement choisir

| Chiffrement | Niveau | À faire |
|---|---|---|
| **WEP** | Se casse facilement | À abandonner |
| **WPA** (le premier) | Ancien, dépend des réglages | À éviter |
| **WPA2** | Robuste | Bon choix |
| **WPA3** | Le plus récent, résiste mieux aux attaques sur le mot de passe | Le meilleur, si vos appareils le gèrent |

## Mises à jour et réseau invité

- **Les mises à jour** corrigent des failles. Beaucoup de box d’opérateur se mettent à jour toutes seules ; redémarrez-la de temps en temps. Pour un routeur acheté à part, cherchez « Mise à jour » ou « Firmware » dans son interface ou son application, et installez les nouvelles versions.
- **Le réseau invité** est un second Wi-Fi, avec son propre mot de passe, pour vos visiteurs et vos objets connectés (caméras, prises). Ils ont Internet sans voir vos ordinateurs et vos téléphones.

## Vérifier qui est connecté

De temps en temps, ouvrez la liste des appareils connectés dans l’interface. Un appareil que vous ne reconnaissez pas ? Bloquez-le, puis changez le mot de passe Wi-Fi et celui de l’interface.

> **Astuce** : quand vous connectez un nouvel appareil, donnez-lui un nom clair dans l’interface (« Tablette Amine », « TV salon »). La liste devient alors facile à lire.
