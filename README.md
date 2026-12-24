# modele-de-video-tiktok-virale

Série d'histoires animées en 3D pour TikTok : « Dans mon immeuble ».
- Épisode 1 : *L'ascenseur à secrets* (1 min 17)
- Épisode 2 : *Les murs qui répètent tout* (1 min 14)
- Épisode 3 : *La boîte aux lettres* (1 min 20)
- Série anglaise « In this town », épisode 1 : *Gary the rock* (1 min 10, dossier `en01`)
- Série « Dans cette ville », épisode 2 (en français) : *Les crêpes* (1 min 08, dossier `ville02`)

## Utiliser
Il faut Node.js, Python 3, ffmpeg et Playwright avec Chromium.

```bash
./installer.sh    # une seule fois
./fabriquer.sh ep02    # crée out/ep02/video.mp4
./fabriquer.sh ep02 --garder-voix    # sans refaire la narration
```

Aperçu rapide, une image par plan : `cd src && EP=ep02 node rendu.js planche auto ../out/apercu`

## Fichiers
- `KIT_PUBLICATION.md` : légende, recette et idées d'épisodes
- `src/episodes/epXX/story.json` : texte de la narration
- `src/episodes/epXX/plans.js` : mise en scène plan par plan
- `src/episodes/epXX/son.py` : musique et bruitages
- `src/episodes/epXX/timeline.json` : minutage, recréé par `narration.py`
  (un 5e champ facultatif dans `story.json` donne une écriture phonétique à la voix, sans changer le sous-titre)
- `src/ville.js` : décors, animaux et personnages de la série anglaise « In this town » (épisodes `en01`…)
- `src/episodes/<EP>/langue` : `en` pour un épisode en anglais (sans ce fichier : français)
- `src/film.js` : moteur commun (lumières, caméra, textes, sous-titres)
- `src/monde.js` : personnages, visages de l'ascenseur et du mur
- `src/decors.js` : décors
- `src/narration.py`, `src/voix.py` : voix, calage des mots et double contrôle de prononciation (`PRISES=10` essais par phrase)
- `src/sonlib.py` : instruments, bruitages et mixage

Les vidéos, les sons, les modèles de voix et les bibliothèques installées ne sont pas versionnés.

Pour ne refaire que certaines phrases d'un épisode : `cd src && SEULEMENT=id1,id2 ../.venv/bin/python narration.py <EP>`, puis `./fabriquer.sh <EP> --garder-voix`.
