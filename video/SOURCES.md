# Film d’accueil INFOR TRAV

Composition Remotion 4, 960 × 720, 24 i/s, 15 secondes. Le film est muet. Les clips locaux avec son sont rendus sans leur piste audio.
Le montage occupe toute l’image, sans texte incrusté, et utilise des fondus enchaînés courts.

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
