# Alif — Lire et écrire l’arabe, en famille

Application d’apprentissage de la lecture et de l’écriture de l’arabe : alphabet, voyelles, lecture,
puis les leçons des quatre Tomes de Médine (progression du sommaire, contenu écrit pour Alif).
Disponible sur Android (téléphone et Android TV) et Windows.

Créée par **Ibrahim.o**.

## Installer
Télécharger la dernière version (branche **updates**) :
- [`Alif.apk`](https://github.com/Bramss5994/alif/raw/updates/Alif.apk) pour Android / Android TV
- [`Alif-Windows.zip`](https://github.com/Bramss5994/alif/raw/updates/Alif-Windows.zip) pour Windows (lancer `Lancer_Alif.bat`)

Ensuite, l’application se met à jour toute seule.

## Mises à jour automatiques
La branche `updates` contient un `version.json`. Les applis le lisent à l’adresse
`https://raw.githubusercontent.com/Bramss5994/alif/updates/version.json` :
- **contenu** (`web.zip`) : leçons et design, appliqués sans réinstaller ;
- **Android** (`Alif.apk`) : téléchargé, vérifié (SHA-256) puis installé par le système ;
- **PC** (`pc.zip`) : programme Python remplacé, puis Alif redémarre.

Publier : `./publish.sh <version> <code Android> <n° contenu> <n° PC> "notes"`
