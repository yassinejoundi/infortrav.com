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

## Film « Du tableau au confort thermique »

Composition Remotion 4, 720 × 960 (format 3:4), 24 i/s, environ 15 secondes. Film muet, sans texte incrusté, alternant des images de chantier et deux plans d’illustration Pexels.

- `technical-electrical.mp4` reprend `WhatsApp Video 2026-12-17 at 8.10.29 PM.mp4` du dossier `.docs/infortrav assets/`.
- `technical-indoor-ac.jpeg` reprend `WhatsApp Image 2026-12-17 at 8.10.29 PM (4).jpeg` du dossier `.docs/infortrav assets/`.
- `technical-outdoor-ac.jpeg` reprend `WhatsApp Image 2026-12-18 at 8.35.50 PM (4).jpeg` du dossier `.docs/infortrav assets/`.
- `pexels-electrical-panel.mp4` reprend la vidéo « Technician Operating Electrical Control Panel » de Ranjeet, Pexels 28886877. Page : <https://www.pexels.com/video/technician-operating-electrical-control-panel-28886877/>.
- `pexels-air-conditioning-unit.mp4` reprend la vidéo « Outdoor Air Conditioning Unit in Operation » d’Erik Mclean, Pexels 41269610. Page : <https://www.pexels.com/video/outdoor-air-conditioning-unit-in-operation-41269610/>.
- Les deux vidéos Pexels sont sous licence Pexels : <https://www.pexels.com/license/>.

```powershell
npx remotion render video/index.tsx InforTravTechnical public/medias/installations-techniques.mp4 --public-dir .docs/remotion-inputs --license-key=free-license --crf=22
npx remotion still video/index.tsx InforTravTechnical public/medias/installations-techniques-poster.webp --frame=300 --image-format=webp --public-dir .docs/remotion-inputs --license-key=free-license
```

Confirmer l’autorisation de diffusion des images et des personnes reconnaissables avant publication. Les plans Pexels illustrent les équipements et ne sont pas présentés comme des réalisations INFOR TRAV.

## Film de la page Services

`InforTravServices` dure 18,5 secondes à 24 i/s en 960 × 720. Le montage associe cinq séquences issues des dossiers de chantier à deux plans stock d’installations, avec de courts fondus. L’export ne contient ni texte incrusté ni piste audio.

Copier les sources suivantes dans un dossier local de rendu, sous les noms indiqués. Garder les originaux hors de `public/`.

| Nom de travail | Dossier sous `.docs/` | Fichier d’origine |
| --- | --- | --- |
| `services-fondations.mp4` | `infortrav assets` | `WhatsApp Video 2026-12-17 at 8.10.28 PM (1).mp4` |
| `services-renovation.mp4` | `infortrav assets` | `WhatsApp Video 2026-12-17 at 8.10.27 PM (2).mp4` |
| `services-plafond.mp4` | `infortrav assets 2` | `WhatsApp Video 2026-12-25 at 11.09.14 AM.mp4` |
| `services-electricite.mp4` | `infortrav assets` | `WhatsApp Video 2026-12-17 at 8.10.29 PM.mp4` |
| `services-climatisation.mp4` | `infortrav assets 2` | `WhatsApp Video 2026-12-25 at 2.25.49 PM.mp4` |
| `pexels-electrical-panel-detail.mp4` | stock Pexels, recadré dans le dossier de rendu | Pexels 28886877, `Technician Operating Electrical Control Panel` |
| `pexels-air-conditioning-unit.mp4` | stock Pexels | Pexels 41269610, `Outdoor Air Conditioning Unit in Operation` |

```powershell
npx remotion render video/index.tsx InforTravServices public/medias/services-chantier.mp4 --public-dir .docs/remotion-inputs --codec h264 --muted --crf 29
npx remotion still video/index.tsx InforTravServices public/medias/services-chantier.webp --public-dir .docs/remotion-inputs --image-format webp --frame 0
```

Confirmer l’autorisation de diffusion des plans avant la mise en ligne.
Les deux plans Pexels sont des illustrations et ne représentent pas des réalisations INFOR TRAV. Le plan électrique est recadré sur le tableau et les mains, sans visage visible.

## Film de la page Construction

`InforTravConstruction` dure 10,5 secondes à 24 i/s en 960 × 720. Les trois plans sont montés sans texte incrusté ni piste audio.

Copier les vidéos ci-dessous du dossier `.docs/infortrav assets/` vers un dossier local de rendu sous les noms indiqués.

| Nom de travail | Fichier d’origine |
| --- | --- |
| `services-fondations.mp4` | `WhatsApp Video 2026-12-17 at 8.10.28 PM (1).mp4` |
| `construction-mur.mp4` | `WhatsApp Video 2026-12-17 at 8.10.27 PM.mp4` |
| `facade.mp4` | `WhatsApp Video 2026-12-17 at 8.10.28 PM.mp4` |

```powershell
npx remotion render video/index.tsx InforTravConstruction public/medias/construction-chantier.mp4 --public-dir .docs/remotion-inputs --codec h264 --muted --crf 29
npx remotion still video/index.tsx InforTravConstruction public/medias/construction-chantier.webp --public-dir .docs/remotion-inputs --image-format webp --frame 0
```

Confirmer l’autorisation de diffusion avant la mise en ligne.

## Film de la page Rénovation

`InforTravRenovation` dure 8,25 secondes à 24 i/s en 960 × 720. Les trois plans montrent la préparation d’un mur et d’un plafond en cours de pose. Le montage est muet et sans texte incrusté.

Copier les fichiers sous les noms de travail indiqués dans un dossier local de rendu.

| Nom de travail | Dossier sous `.docs/` | Fichier d’origine |
| --- | --- | --- |
| `services-renovation.mp4` | `infortrav assets` | `WhatsApp Video 2026-12-17 at 8.10.27 PM (2).mp4` |
| `renovation-joints.mp4` | `infortrav assets` | `WhatsApp Video 2026-12-18 at 8.24.24 PM.mp4` |
| `services-plafond.mp4` | `infortrav assets 2` | `WhatsApp Video 2026-12-25 at 11.09.14 AM.mp4` |

```powershell
npx remotion render video/index.tsx InforTravRenovation public/medias/renovation-chantier.mp4 --public-dir .docs/remotion-inputs --codec h264 --muted --crf 29
npx remotion still video/index.tsx InforTravRenovation public/medias/renovation-chantier.webp --public-dir .docs/remotion-inputs --image-format webp --frame 0
```

Le plan plafond utilise les 1,25 premières secondes de la source pour rester sur la structure et l’équipement de pose. Confirmer l’autorisation de diffusion de toutes les images avant la mise en ligne.

## Film de la page Travaux de finition

`InforTravFinishes` assemble quatre plans à 24 i/s en 960 × 720. L’export dure 13,25 secondes, sans texte incrusté ni piste audio.

| Nom de travail | Dossier sous `.docs/` | Fichier d’origine |
| --- | --- | --- |
| `finitions.mp4` | `infortrav assets` | `WhatsApp Video 2026-12-19 at 12.18.13 PM.mp4` |
| `finitions-dalles.mp4` | `infortrav assets 2` | `WhatsApp Video 2026-12-25 at 2.43.06 PM.mp4` |
| `finitions-terrasse.mp4` | `infortrav assets` | `WhatsApp Video 2026-12-18 at 8.35.50 PM.mp4` |
| `pexels-wall-sanding.mp4` | stock Pexels | Pexels 6474189, « A Drywall Sanders Polishing a Wall », Tima Miroshnichenko, [source](https://www.pexels.com/video/a-drywall-sanders-polishing-a-wall-6474189/) |

Le plan stock utilise les secondes 2 à 5 et cadre le mur et l’outil, sans visage visible. Pexels autorise l’usage commercial des vidéos sous sa [licence](https://www.pexels.com/license/). Ce plan reste une illustration et ne représente pas un chantier INFOR TRAV.

```powershell
npx remotion render video/index.tsx InforTravFinishes public/medias/finitions-chantier.mp4 --public-dir .docs/remotion-inputs --codec h264 --muted --crf 22
npx remotion still video/index.tsx InforTravFinishes public/medias/finitions-chantier.webp --public-dir .docs/remotion-inputs --image-format webp --frame 0
```

Confirmer l’autorisation de diffusion avant la mise en ligne.

## Film de la page Électricité

`InforTravElectricity` assemble une photo de tableau, un plan de commandes et un détail de raccordements en 960 × 720 à 24 i/s. Le film dure 9,75 secondes, reste muet et ne contient aucun texte incrusté.

| Nom de travail | Source | Fichier d’origine |
| --- | --- | --- |
| `electricite-armoire.jpeg` | `.docs/infortrav assets 2/` | `WhatsApp Image 2026-12-25 at 2.43.13 PM.jpeg` |
| `electricite.mp4` | `.docs/infortrav assets/` | `WhatsApp Video 2026-12-17 at 8.10.29 PM.mp4` |
| `pexels-electrical-panel-detail.mp4` | stock Pexels | Pexels 28886877, « Technician Operating Electrical Control Panel », [source](https://www.pexels.com/video/technician-operating-electrical-control-panel-28886877/) |

Le plan Pexels utilise les secondes 5 à 8,5 et cadre le tableau et les mains. Aucun visage n’est visible dans le recadrage. La séquence locale utilise les secondes 30 à 33,25 pour montrer les barres de cuivre.

```powershell
npx remotion render video/index.tsx InforTravElectricity public/medias/electricite-chantier.mp4 --public-dir .docs/remotion-inputs --codec h264 --muted --crf 22
npx remotion still video/index.tsx InforTravElectricity public/medias/electricite-chantier.webp --public-dir .docs/remotion-inputs --image-format webp --frame 36
```

Pexels autorise l’usage commercial des vidéos sous sa [licence](https://www.pexels.com/license/), sans attribution requise. Confirmer l’autorisation de diffusion des images locales avant publication.

## Film de la page Climatisation

`InforTravCooling` assemble trois plans en 960 × 720 à 24 i/s. Le film dure 8 secondes et ne contient ni piste audio ni texte incrusté. Il montre une unité intérieure, un ventilateur sur son support et une unité extérieure en fonctionnement. Aucun visage n’apparaît dans le plan Pexels.

Copier les vidéos du dossier `.docs/infortrav assets 2/` vers `.docs/remotion-inputs/` sous les noms de travail suivants.

| Nom de travail | Fichier d’origine |
| --- | --- |
| `climatisation-groupe.mp4` | `WhatsApp Video 2026-12-25 at 2.25.49 PM.mp4` |
| `climatisation-plafond.mp4` | `WhatsApp Video 2026-12-25 at 2.43.06 PM.mp4` |
| `pexels-air-conditioning-unit.mp4` | Vidéo « Outdoor Air Conditioning Unit in Operation » d’Erik Mclean, Pexels 41269610. Page : <https://www.pexels.com/video/outdoor-air-conditioning-unit-in-operation-41269610/>. Licence : <https://www.pexels.com/license/>. |

```powershell
npx remotion render video/index.tsx InforTravCooling public/medias/climatisation-chantier.mp4 --public-dir .docs/remotion-inputs --codec h264 --muted --crf 29
npx remotion still video/index.tsx InforTravCooling public/medias/climatisation-chantier.webp --public-dir .docs/remotion-inputs --image-format webp --frame 90
```

Les extraits locaux utilisés commencent à 0 s (unité intérieure) et 11,5 s (ventilateur sur son support). Le plan Pexels montre l’unité extérieure de 0 à 2,5 s, cadrée sur le ventilateur. Confirmer l’autorisation de diffusion des plans locaux avant leur mise en ligne. Le plan Pexels illustre un équipement et n’est pas présenté comme une réalisation INFOR TRAV.
