# Film d’accueil INFOR TRAV

Composition Remotion 4, 960 × 720, 24 i/s, 15 secondes. Le film est muet. Les clips locaux avec son sont rendus sans leur piste audio.
Le montage occupe toute l’image, sans texte incrusté, et utilise des fondus enchaînés courts. Les plans portrait remplissent le cadre 4:3 avec un cadrage ajusté à chaque scène. Le mouvement de caméra reste discret.

## Médias

- `foundations.jpeg` et `climatisation.jpeg` proviennent du dossier `.docs/infortrav assets/` fourni avec le projet.
- `facade.mp4`, `finitions.mp4` et `electricite.mp4` proviennent des vidéos du dossier `.docs/infortrav assets/` fourni avec le projet.
- `pexels-worker.mp4` est le clip Pexels 32244797, « Construction Worker on Site During Building Phase », par Usman AbdulrasheedGambo. Page du clip : <https://www.pexels.com/video/construction-worker-on-site-during-building-phase-32244797/>. Licence Pexels : <https://www.pexels.com/legal-pages/license/>.

## Rendu

Les originaux et les médias de travail restent dans `.docs/remotion-inputs/`, qui est ignoré par Git. Les exports de site sont produits dans `public/medias/`.

```powershell
npx remotion studio video/index.tsx --no-open --public-dir .docs/remotion-inputs
npx remotion render video/index.tsx InforTravHero public/medias/infortrav-hero.mp4 --public-dir .docs/remotion-inputs --license-key=free-license --crf=22
npx remotion still video/index.tsx InforTravHero public/medias/infortrav-hero-poster.jpg --frame=36 --public-dir .docs/remotion-inputs --license-key=free-license
```

Les informations de l’entreprise et l’autorisation d’utiliser les médias locaux doivent être revérifiées avant publication. Le plan de stock ne doit pas être présenté comme une réalisation INFOR TRAV. La photo de climatisation montre la marque Midea.

## Film « Notre équipe sur le terrain »

Composition Remotion 4, 720 × 960 (format 3:4), 24 i/s, 12 secondes. Le film est muet et plein cadre, avec des mouvements subtils et des fondus enchaînés.

- `team-exterior.mp4` reprend `WhatsApp Video 2026-12-17 at 8.10.27 PM (1).mp4` du dossier `.docs/infortrav assets/`.
- `team-wall-prep.mp4` reprend `WhatsApp Video 2026-12-17 at 8.10.27 PM.mp4` du dossier `.docs/infortrav assets/`.
- `team-electrical.mp4` reprend `WhatsApp Video 2026-12-17 at 8.10.29 PM.mp4` du dossier `.docs/infortrav assets/`.

```powershell
npx remotion render video/index.tsx InforTravAbout public/medias/equipe.mp4 --public-dir .docs/remotion-inputs --license-key=free-license --crf=22
npx remotion still video/index.tsx InforTravAbout public/medias/equipe.webp --frame=150 --image-format=webp --public-dir .docs/remotion-inputs --license-key=free-license
```

Confirmer l’autorisation de diffusion des images et des personnes reconnaissables avant publication.
