---
title: Passer au câble quand il le faut
summary: Pour la TV, la console ou l’ordinateur de bureau, le câble RJ45 bat le Wi-Fi. Choisir le câble, ajouter des prises avec un switch, passer par le CPL, puis vérifier la vitesse.
order: 3
minutes: 20
level: beginner
risk: low
tools:
  - name: Câbles RJ45 Cat 6
    shelf: electronique-reseau
  - name: Switch réseau 8 ports
    shelf: electronique-reseau
  - name: Prises CPL
    shelf: electronique-reseau
  - name: Un appareil avec une prise réseau (ordinateur, TV, console)
callAPro:
  - Le câble doit traverser un mur, un plafond ou passer d’un étage à l’autre. Faites appel à un électricien ou à un installateur réseau.
  - Avec un câble en bon état et un autre port, l’appareil n’affiche toujours aucune connexion.
  - Toute la maison perd Internet en même temps. Appelez votre opérateur.
quiz:
  - question: Quel câble prendre pour profiter de 1 Gbit/s ?
    options:
      - Un vieux câble Cat 5
      - Un câble Cat 6
      - N’importe lequel, ils se valent tous
    answer: 1
    explanation: Le Cat 6 transporte 1 Gbit/s jusqu’à 100 mètres. Le Cat 5 plafonne à 100 Mbit/s.
  - question: Votre ordinateur affiche une vitesse de liaison de 100 Mbit/s au lieu de 1 Gbit/s. Que tester d’abord ?
    options:
      - Un autre câble, court et en bon état
      - Un nouveau routeur
      - Forcer la vitesse à 1 Gbit/s dans les réglages
    answer: 0
    explanation: Ce symptôme vient presque toujours du câble ou de ses fiches. Laissez la vitesse en automatique et changez d’abord le câble.
  - question: Où brancher une prise CPL ?
    options:
      - Sur une rallonge
      - Sur une multiprise
      - Directement sur une prise murale
    answer: 2
    explanation: Les multiprises et les rallonges affaiblissent fortement le signal CPL.
---

## Quand le câble est le bon choix

Le Wi-Fi est pratique pour ce qui bouge : téléphones, tablettes. Pour ce qui reste à sa place, comme la box TV, la console ou l’ordinateur de télétravail, le câble est plus sûr. Aucun mur ne l’affaiblit, les réseaux des voisins ne le gênent pas, et le débit reste stable. En prime, il libère le Wi-Fi pour les autres appareils.

## Choisir et poser le câble

- Prenez du **Cat 6** : il transporte 1 Gbit/s jusqu’à 100 mètres. Un vieux câble Cat 5 plafonne à 100 Mbit/s.
- Mesurez le trajet en suivant les murs et les plinthes, puis ajoutez une marge.
- Ne pliez pas le câble à angle vif, ne l’écrasez pas sous une porte ou un pied de meuble, et ne serrez pas trop les colliers.
- Évitez de le coller sur une grande longueur aux câbles électriques : ils peuvent le perturber.

## Brancher un appareil

1. Branchez une extrémité sur un port réseau libre de la box ou du routeur. Enfoncez jusqu’au petit **clic**.
2. Branchez l’autre extrémité sur l’appareil.
3. Regardez le voyant du port, s’il y en a un : allumé, le lien est établi ; clignotant, des données passent.
4. Coupez un instant le Wi-Fi de l’appareil pour vérifier qu’Internet passe bien par le câble.

## Le switch, pour avoir plus de prises

La box n’a souvent que quelques ports. Un **switch** les multiplie, sans aucun réglage.

1. Reliez n’importe quel port du switch à la box avec un câble.
2. Branchez vos appareils sur les autres ports.
3. Branchez l’alimentation : le voyant d’alimentation s’allume, puis un voyant par port utilisé.

## Le CPL, quand le câble ne peut pas passer

Si la box est au bout d’un long couloir ou à un autre étage, le CPL fait le trajet par les fils électriques.

1. Branchez le premier boîtier sur une prise murale près de la box, et reliez-le à la box avec un câble RJ45.
2. Branchez le second dans la pièce voulue, puis reliez-le à l’appareil.
3. Si les voyants ne s’allument pas comme le montre la notice, appairez les deux boîtiers avec leur bouton, en suivant cette notice.

Toujours sur une prise murale : une multiprise ou une rallonge affaiblit le signal.

## Vérifier la vitesse

Sur un ordinateur sous Windows 11, ouvrez Paramètres, puis Réseau et Internet, puis Ethernet. La ligne « Vitesse de liaison » doit afficher 1 Gbit/s (1000 Mbit/s) si la box et l’ordinateur en sont capables.

Elle affiche 100 Mbit/s ? Débranchez et rebranchez les deux bouts, puis essayez un autre câble, court et en bon état : le problème vient presque toujours du câble ou de ses fiches. Si rien ne change, le port de la box ou l’adaptateur réseau est peut-être limité à 100 Mbit/s. Laissez la vitesse en automatique, ne la forcez pas.

> **Astuce** : collez une petite étiquette à chaque bout du câble (« TV salon », « Bureau »). Le jour d’une panne, vous saurez tout de suite lequel débrancher.
