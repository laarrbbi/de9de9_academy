---
title: Voyant moteur, lire le code avec un scanner OBD2
summary: Ce que veut dire le voyant moteur fixe ou clignotant, où trouver la prise OBD, comment lire les codes sans les effacer, et ce qu’ils disent vraiment.
order: 3
minutes: 20
level: intermediate
risk: medium
safety: Branchez et consultez le scanner voiture arrêtée et garée en sécurité, jamais en roulant. Voyant moteur clignotant ou voyant rouge allumé, arrêtez-vous dès que vous pouvez le faire sans danger.
tools:
  - name: Scanner OBD2 Bluetooth
    shelf: auto-vehicule-mecanicien-diagnostic-auto
  - name: Un smartphone avec l’application du scanner
  - name: Une lampe de poche
  - name: Un carnet et un stylo
callAPro:
  - Le voyant moteur clignote. Roulez le moins possible et faites-vous dépanner si la voiture tremble ou perd de la puissance.
  - Un voyant rouge s’allume (huile, température, freins). Arrêtez-vous en sécurité, coupez le moteur et appelez un garage.
  - Le voyant s’accompagne de fumée, d’une odeur de brûlé ou d’un bruit inhabituel.
  - Le même code revient après une réparation.
quiz:
  - question: Le voyant moteur se met à clignoter en roulant. Que faire ?
    options:
      - Continuer, il finira par s’éteindre
      - Effacer le code avec le scanner
      - Ralentir, s’arrêter dès que possible, puis faire voir la voiture
    answer: 2
    explanation: Un voyant qui clignote signale souvent des ratés d’allumage importants, qui peuvent détruire le catalyseur en peu de temps.
  - question: Le scanner affiche P0420. Que pouvez-vous en conclure ?
    options:
      - Le système qui a vu le défaut, pas forcément la pièce à changer
      - Le catalyseur est mort, il faut le remplacer
      - Rien, les codes en P ne concernent pas le moteur
    answer: 0
    explanation: Un code désigne un système ou un circuit. Une sonde, un fil ou une fuite d’échappement peuvent aussi le déclencher.
  - question: Pourquoi ne pas effacer le code avant de passer au garage ?
    options:
      - Cela abîme le scanner
      - Cela efface aussi les données qui aident le garagiste à trouver la panne
      - C’est interdit par la loi
    answer: 1
    explanation: Effacer supprime aussi les données figées et les tests d’autodiagnostic. Le garagiste perd ses indices, et le défaut, lui, est toujours là.
---

## Ce que dit le voyant moteur

Le voyant moteur est orange et dessine un petit moteur.

- **Fixe** : le calculateur a détecté un défaut. En général, vous pouvez rouler prudemment jusqu’au garage. S’il s’accompagne d’une perte de puissance, arrêtez-vous et faites remorquer la voiture.
- **Clignotant** : souvent des ratés d’allumage importants. L’essence mal brûlée part dans l’échappement et peut détruire le catalyseur en peu de temps. Ralentissez et arrêtez-vous dès que possible.
- **Un voyant rouge** (huile, température, freins) n’est pas le voyant moteur. Il demande de s’arrêter tout de suite, dans un endroit sûr.

## Trouver la prise OBD

C’est une prise à 16 broches, en forme de D. Elle se trouve presque toujours sous le tableau de bord côté conducteur, à portée de main du volant, parfois derrière un petit cache. La notice de la voiture indique sa place exacte. En Europe, elle est obligatoire sur les voitures essence depuis 2001 et diesel depuis 2004 ; la plupart des voitures récentes en ont une.

## Lire les codes sans les effacer

1. Voiture garée, moteur coupé, branchez le scanner sur la prise OBD.
2. Mettez le contact, ou démarrez si l’application le demande.
3. Ouvrez l’application et connectez le scanner en Bluetooth, comme l’explique sa notice.
4. Lancez la lecture des codes défaut.
5. Notez chaque code. Si l’application montre les « données figées » (les valeurs du moteur au moment du défaut), faites-en une capture d’écran.
6. N’appuyez pas sur « Effacer ».
7. Coupez le contact et débranchez le scanner : certains restent alimentés et peuvent vider la batterie si la voiture reste garée plusieurs jours.

## Comprendre un code

Un code compte une lettre et quatre chiffres, par exemple P0301.

| Lettre | Système |
|---|---|
| **P** | Moteur et transmission |
| **B** | Carrosserie et habitacle |
| **C** | Châssis : freins, direction, suspension |
| **U** | Communication entre calculateurs |

Le premier chiffre dit si le code est commun à toutes les marques (0) ou propre au constructeur (1). Les suivants précisent le défaut : P0301, par exemple, signale des ratés d’allumage sur le cylindre 1.

## Ce que le code ne dit pas

Le code indique **le système** qui a vu le problème, pas forcément la pièce à changer. Un code de sonde à oxygène peut venir d’un fil abîmé, d’une prise mal branchée ou d’une fuite d’échappement, alors que la sonde est en bon état. Un code P0420, qui concerne le catalyseur, ne veut pas dire que le catalyseur est mort. Changer une pièce sur la seule foi du code, c’est risquer de payer pour rien.

## Pourquoi ne pas effacer

Effacer éteint le voyant, mais ne répare rien : si le défaut est toujours là, le voyant revient. Au passage, vous perdez les données figées et les tests d’autodiagnostic, qui aident le garagiste à trouver la panne puis à vérifier sa réparation.

> **Astuce** : montrez au garagiste la liste des codes et vos captures d’écran. Il gagne du temps, et vous comprenez mieux son devis.
