# modele-de-video-tiktok-virale

Série d'histoires animées en 3D pour TikTok : « Dans mon immeuble ».
Épisode 1 : *L'ascenseur à secrets* (1 min 17, 1080×1920).

Deuxième série : « Dans cette ville ».
Épisode 1 : *Duel de danse* (1 min 07, 1080×1920), dans `src/duel/`.
Épisode 2 : *Le pantalon* (1 min 05, 1080×1920), dans `src/pantalon/`.
Épisode 3 : *La batterie sociale* (1 min 03), dans `src/batterie/`.
Épisode 4 : *T'inquiète, t'inquiète, t'inquiète* (1 min 05), dans `src/inquiete/`.

## Utiliser
Il faut Node.js, Python 3, ffmpeg et Playwright avec Chromium.

```bash
./installer.sh    # une seule fois
./fabriquer.sh         # crée out/video.mp4 (ascenseur)
./fabriquer.sh duel    # crée out/duel.mp4 (duel de danse)
./fabriquer.sh pantalon    # crée out/pantalon.mp4 (le pantalon)
./fabriquer.sh batterie    # crée out/batterie.mp4 (la batterie sociale)
./fabriquer.sh inquiete    # crée out/inquiete.mp4 (t'inquiète)
```

Aperçu rapide, une image par plan : `cd src && node rendu.js planche auto ../out/apercu`

## Fichiers de « Duel de danse » (`src/duel/`)
- `story.json` : tempo, texte, et nombre de temps dansés après chaque phrase
- `perso.js` : personnages articulés · `danses.js` : danses · `decors.js` : décors
- `film.js` : mise en scène · `son.py` : musique, bruitages, mixage
- `EP=duel src/planche.sh auto` : aperçu rapide de tous les plans dans `out/planche.jpg`

## Fichiers de « Le pantalon » (`src/pantalon/`)
- `story.json` : texte et voix · `film.js` : mise en scène · `tenue.js` : pantalons et caleçons
- `decors.js` : bureau, studio · `son.py` : musique et mixage

## Outils communs (`src/`)
- `moteur.js` : rendu, textes, sous-titres · `sons.py` : instruments et bruitages
- `narration_ep.py` : voix et calage des mots

## Fichiers de « Dans mon immeuble »
- `KIT_PUBLICATION.md` : légende, recette et idées d'épisodes
- `src/story.json` : texte de la narration (n = narrateur, o = Odette)
- `src/film.js` : mise en scène plan par plan et sous-titres
- `src/monde.js` : personnages, et visage de l'ascenseur
- `src/decors.js` : décors
- `src/narration.py`, `src/voix.py` : voix et calage des mots
- `src/son.py` : musique et bruitages
- `src/timeline.json` : minutage, recréé par `narration.py`

Les vidéos, les sons, les modèles de voix et les bibliothèques installées ne sont pas versionnés.
