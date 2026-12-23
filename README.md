# modele-de-video-tiktok-virale

Série d'histoires animées en 3D pour TikTok : « Dans mon immeuble ».
Épisode 1 : *L'ascenseur à secrets* (1 min 17, 1080×1920).

## Utiliser
Il faut Node.js, Python 3, ffmpeg et Playwright avec Chromium.

```bash
./installer.sh    # une seule fois
./fabriquer.sh    # crée out/video.mp4
```

Aperçu rapide, une image par plan : `cd src && node rendu.js planche auto ../out/apercu`

## Fichiers
- `KIT_PUBLICATION.md` : légende, recette et idées d'épisodes
- `src/story.json` : texte de la narration (n = narrateur, o = Odette)
- `src/film.js` : mise en scène plan par plan et sous-titres
- `src/monde.js` : personnages, et visage de l'ascenseur
- `src/decors.js` : décors
- `src/narration.py`, `src/voix.py` : voix et calage des mots
- `src/son.py` : musique et bruitages
- `src/timeline.json` : minutage, recréé par `narration.py`

Les vidéos, les sons, les modèles de voix et les bibliothèques installées ne sont pas versionnés.
