# ABYSS — Life at Every Depth

A marine science site that takes you from the sunlit surface to the hadal trenches.
Scroll through five depth zones, meet 24 photographed species in the field guide,
test yourself with challenges and keep a local field journal.

**Live:** https://abyss-blond.vercel.app

## Stack

Next.js 15 (App Router), React 19, TypeScript, Tailwind CSS 3, Zustand,
Framer Motion and Recharts. Tests run with Vitest.

## Run it

```bash
npm install
npm run dev        # http://localhost:3000
npm run typecheck
npm test
npm run build
```

## Pages

- `/` home, with the zone overview and featured species
- `/explorer` the dive: one section per depth zone, a depth gauge and the species of each zone
- `/encyclopedia` field guide with search and filters, and one page per species
- `/science` ocean science charts (modelled values, labelled as such)
- `/quizzes` three challenge levels
- `/journal` progress, recorded species and achievements, stored in the browser

## Photos

All photographs come from Wikimedia Commons under public domain or Creative
Commons licences, mostly from NOAA. They are stored as WebP in `public/photos`
(`<id>-960.webp`, plus `<id>-1600.webp` when the source was large enough).
Credits are also shown on each species page and zone section, and the data
lives in `src/data/photos.ts`.

Where no free photo of the exact species was available, a close relative is
shown and the site says so in the caption.

| Photo | Source file | Author | Licence | Note |
|---|---|---|---|---|
| `green-sea-turtle` | [Total internal reflection of Chelonia mydas.jpg](https://commons.wikimedia.org/wiki/File:Total_internal_reflection_of_Chelonia_mydas.jpg) | Brocken Inaglory | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0) | |
| `clownfish` | [Amphiprion ocellaris (Clown anemonefish) Nemo.jpg](https://commons.wikimedia.org/wiki/File:Amphiprion_ocellaris_(Clown_anemonefish)_Nemo.jpg) | Nick Hobgood | [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0) | |
| `manta-ray` | [Giant Manta AdF.jpg](https://commons.wikimedia.org/wiki/File:Giant_Manta_AdF.jpg) | Arturo de Frias Marques | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0) | |
| `great-white-shark` | [Great White Shark (14730796397).jpg](https://commons.wikimedia.org/wiki/File:Great_White_Shark_(14730796397).jpg) | Elias Levy | [CC BY 2.0](https://creativecommons.org/licenses/by/2.0) | |
| `bottlenose-dolphin` | [Isla Socorro, Mexico (Unsplash).jpg](https://commons.wikimedia.org/wiki/File:Isla_Socorro,_Mexico_(Unsplash).jpg) | Talia Cohen | [CC0](http://creativecommons.org/publicdomain/zero/1.0/deed.en) | Shows dolphins photographed off Isla Socorro; species not identified by the photographer.|
| `blue-whale` | [Bluewhale877.jpg](https://commons.wikimedia.org/wiki/File:Bluewhale877.jpg) | NMFS Northeast Fisheries Science Center (NOAA) | Public domain | |
| `common-octopus` | [Pulpo común (Octopus vulgaris), Parque natural de la Arrábida, Portugal, 2020-07-21, DD 33.jpg](https://commons.wikimedia.org/wiki/File:Pulpo_com%C3%BAn_(Octopus_vulgaris),_Parque_natural_de_la_Arr%C3%A1bida,_Portugal,_2020-07-21,_DD_33.jpg) | Diego Delso | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0) | |
| `lanternfish` | [Bolinichthys supralateralis.jpg](https://commons.wikimedia.org/wiki/File:Bolinichthys_supralateralis.jpg) | HulloThere | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0) | Shows Bolinichthys supralateralis, one lanternfish species.|
| `vampire-squid` | [MBNMS juvenile vampire squid (49041024167).jpg](https://commons.wikimedia.org/wiki/File:MBNMS_juvenile_vampire_squid_(49041024167).jpg) | National Marine Sanctuaries | Public domain | |
| `giant-siphonophore` | [Physonect siphonophore Puerto Rico April 2015.png](https://commons.wikimedia.org/wiki/File:Physonect_siphonophore_Puerto_Rico_April_2015.png) | NOAA Office of Ocean Exploration and Research, Exploring Puerto Rico’s Seamounts, Trenches, and Troughs | Public domain | Shows a physonect siphonophore off Puerto Rico, a relative of Praya dubia.|
| `hatchetfish` | [Hatchetfish - Argyropelecus aculeatus.jpg](https://commons.wikimedia.org/wiki/File:Hatchetfish_-_Argyropelecus_aculeatus.jpg) | Pavanee Annasawmy | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0) | Shows Argyropelecus aculeatus, one hatchetfish species.|
| `swordfish` | [Xiphias gladius Linnaeus, 1758 2599925021.jpg](https://commons.wikimedia.org/wiki/File:Xiphias_gladius_Linnaeus,_1758_2599925021.jpg) | Naturalis Biodiversity Center | [CC0](http://creativecommons.org/publicdomain/zero/1.0/deed.en) | |
| `anglerfish` | [Hal - Melanocetus johnsonii - 4.jpg](https://commons.wikimedia.org/wiki/File:Hal_-_Melanocetus_johnsonii_-_4.jpg) | Emőke Dénes | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0) | |
| `giant-squid` | [Architeuthis dux 68146399.jpg](https://commons.wikimedia.org/wiki/File:Architeuthis_dux_68146399.jpg) | Auckland War Memorial Museum | [CC BY 4.0](https://creativecommons.org/licenses/by/4.0) | |
| `dumbo-octopus` | [Dumbo-hires (cropped).jpg](https://commons.wikimedia.org/wiki/File:Dumbo-hires_(cropped).jpg) | NOAA Okeanos Explorer | Public domain | Shows a Grimpoteuthis dumbo octopus filmed by NOAA's Okeanos Explorer.|
| `gulper-eel` | [Eurypharynx head.png](https://commons.wikimedia.org/wiki/File:Eurypharynx_head.png) | David Shale | [CC BY 4.0](https://creativecommons.org/licenses/by/4.0) | |
| `atolla-jellyfish` | [Coronate of the genus Atolla Puerto Rico 28 April 2015.png](https://commons.wikimedia.org/wiki/File:Coronate_of_the_genus_Atolla_Puerto_Rico_28_April_2015.png) | NOAA Office of Ocean Exploration and Research, Exploring Puerto Rico’s Seamounts, Trenches, and Troughs | Public domain | Shows an Atolla jellyfish filmed off Puerto Rico; exact species not identified.|
| `abyssal-sea-cucumber` | [Oneirophanta sp cropped.png](https://commons.wikimedia.org/wiki/File:Oneirophanta_sp_cropped.png) | NOAA Okeanos Explorer | Public domain | Shows Oneirophanta sp., filmed by NOAA's Okeanos Explorer.|
| `abyssal-brittle-star` | [Expl5563 (9734255547).jpg](https://commons.wikimedia.org/wiki/File:Expl5563_(9734255547).jpg) | NOAA Photo Library | Public domain | Shows a deep-sea brittle star recorded by NOAA; species not identified.|
| `eurythenes-amphipod` | [Eurythenes plasticus (10.11646-zootaxa.4748.1.9) Figure 4 (cropped-female).jpg](https://commons.wikimedia.org/wiki/File:Eurythenes_plasticus_(10.11646-zootaxa.4748.1.9)_Figure_4_(cropped-female).jpg) | Weston, J.N.J. et al. (2020), Zootaxa 4748(1) | [CC BY 4.0](https://creativecommons.org/licenses/by/4.0) | Shows Eurythenes plasticus, a close relative of Eurythenes gryllus.|
| `abyssal-grenadier` | [Coryphaenoides armatus 1.jpg](https://commons.wikimedia.org/wiki/File:Coryphaenoides_armatus_1.jpg) | NOAA/MBARI | Public domain | |
| `mariana-snailfish` | [Snailfish and cusk eels.jpg](https://commons.wikimedia.org/wiki/File:Snailfish_and_cusk_eels.jpg) | OldMateWA | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0) | Shows an unidentified hadal snailfish (Liparidae) in the Diamantina Fracture Zone, Indian Ocean, not the Mariana species itself.|
| `hadal-amphipod` | [Live Alicella gigantea feeding.jpg](https://commons.wikimedia.org/wiki/File:Live_Alicella_gigantea_feeding.jpg) | Alan Jamieson | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0) | Shows Alicella gigantea, another giant deep-sea amphipod, not Hirondellea gigas.|
| `xenophyophore` | [Expl2234 - Flickr - NOAA Photo Library.jpg](https://commons.wikimedia.org/wiki/File:Expl2234_-_Flickr_-_NOAA_Photo_Library.jpg) | IFE, URI-IAO, UW, Lost City Science Party; NOAA/OAR/OER; The Lost City 2005 Expedition. | Public domain | Shows a xenophyophore collected by NOAA; species not identified.|
| `zone-twilight` | [Lancetfish Alepisaurus ferox Okeanos 2017.jpg](https://commons.wikimedia.org/wiki/File:Lancetfish_Alepisaurus_ferox_Okeanos_2017.jpg) | Mike Ford, Dhugal Lindsay, Amanda N. Netburn | Public domain | |
| `zone-abyssal` | [Expn0686 (14526221693).jpg](https://commons.wikimedia.org/wiki/File:Expn0686_(14526221693).jpg) | NOAA Photo Library | Public domain | |

CC BY-SA images are used unmodified apart from resizing, format conversion and,
for `atolla-jellyfish` and `mariana-snailfish`, cropping. Those adaptations are
shared under the same licence as the original.

## Data sources

Taxonomy, depth ranges and conservation statuses cite WoRMS, FishBase, NOAA,
the Smithsonian and the IUCN Red List. Each species page lists its sources.
