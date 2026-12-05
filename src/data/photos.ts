/**
 * Photographs used across the site. Every image comes from Wikimedia Commons
 * under a free licence; title, author and licence are shown in the credits.
 * Files live in /public/photos as <id>-960.webp and, when the source was large
 * enough, <id>-1600.webp. `shown` notes when the photo is a related species.
 */
export interface Photo {
  id: string;
  alt: string;
  large: boolean;
  position?: string;
  shown?: string;
  title: string;
  page: string;
  author: string;
  license: string;
  licenseUrl: string;
}

export const PHOTOS: Record<string, Photo> = {
  "green-sea-turtle": {
    "id": "green-sea-turtle",
    "alt": "A green sea turtle swimming over a shallow coral reef, its shell reflected in the surface.",
    "large": true,
    "title": "Total internal reflection of Chelonia mydas.jpg",
    "page": "https://commons.wikimedia.org/wiki/File:Total_internal_reflection_of_Chelonia_mydas.jpg",
    "author": "Brocken Inaglory",
    "license": "CC BY-SA 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0"
  },
  "clownfish": {
    "id": "clownfish",
    "alt": "A clownfish among the tentacles of its host anemone.",
    "large": true,
    "title": "Amphiprion ocellaris (Clown anemonefish) Nemo.jpg",
    "page": "https://commons.wikimedia.org/wiki/File:Amphiprion_ocellaris_(Clown_anemonefish)_Nemo.jpg",
    "author": "Nick Hobgood",
    "license": "CC BY-SA 3.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0"
  },
  "manta-ray": {
    "id": "manta-ray",
    "alt": "A giant manta ray gliding overhead in open blue water.",
    "large": true,
    "title": "Giant Manta AdF.jpg",
    "page": "https://commons.wikimedia.org/wiki/File:Giant_Manta_AdF.jpg",
    "author": "Arturo de Frias Marques",
    "license": "CC BY-SA 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0"
  },
  "great-white-shark": {
    "id": "great-white-shark",
    "alt": "A great white shark swimming in clear blue water.",
    "large": true,
    "title": "Great White Shark (14730796397).jpg",
    "page": "https://commons.wikimedia.org/wiki/File:Great_White_Shark_(14730796397).jpg",
    "author": "Elias Levy",
    "license": "CC BY 2.0",
    "licenseUrl": "https://creativecommons.org/licenses/by/2.0"
  },
  "bottlenose-dolphin": {
    "id": "bottlenose-dolphin",
    "alt": "Dolphins swimming below sunbeams near the surface off Isla Socorro, Mexico.",
    "large": true,
    "shown": "Shown: dolphins photographed off Isla Socorro; species not identified by the photographer.",
    "title": "Isla Socorro, Mexico (Unsplash).jpg",
    "page": "https://commons.wikimedia.org/wiki/File:Isla_Socorro,_Mexico_(Unsplash).jpg",
    "author": "Talia Cohen",
    "license": "CC0",
    "licenseUrl": "http://creativecommons.org/publicdomain/zero/1.0/deed.en"
  },
  "blue-whale": {
    "id": "blue-whale",
    "alt": "A blue whale seen from the air as it surfaces.",
    "large": false,
    "title": "Bluewhale877.jpg",
    "page": "https://commons.wikimedia.org/wiki/File:Bluewhale877.jpg",
    "author": "NMFS Northeast Fisheries Science Center (NOAA)",
    "license": "Public domain",
    "licenseUrl": ""
  },
  "common-octopus": {
    "id": "common-octopus",
    "alt": "A common octopus on a rocky, algae-covered seabed in Portugal.",
    "large": true,
    "title": "Pulpo común (Octopus vulgaris), Parque natural de la Arrábida, Portugal, 2020-07-21, DD 33.jpg",
    "page": "https://commons.wikimedia.org/wiki/File:Pulpo_com%C3%BAn_(Octopus_vulgaris),_Parque_natural_de_la_Arr%C3%A1bida,_Portugal,_2020-07-21,_DD_33.jpg",
    "author": "Diego Delso",
    "license": "CC BY-SA 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0"
  },
  "lanternfish": {
    "id": "lanternfish",
    "alt": "A preserved lanternfish specimen showing its large eye and light organs.",
    "large": false,
    "shown": "Shown: Bolinichthys supralateralis, one lanternfish species.",
    "title": "Bolinichthys supralateralis.jpg",
    "page": "https://commons.wikimedia.org/wiki/File:Bolinichthys_supralateralis.jpg",
    "author": "HulloThere",
    "license": "CC BY-SA 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0"
  },
  "vampire-squid": {
    "id": "vampire-squid",
    "alt": "A juvenile vampire squid in deep blue water.",
    "position": "50% 30%",
    "large": false,
    "title": "MBNMS juvenile vampire squid (49041024167).jpg",
    "page": "https://commons.wikimedia.org/wiki/File:MBNMS_juvenile_vampire_squid_(49041024167).jpg",
    "author": "National Marine Sanctuaries",
    "license": "Public domain",
    "licenseUrl": ""
  },
  "giant-siphonophore": {
    "id": "giant-siphonophore",
    "alt": "A long, translucent siphonophore drifting in deep water.",
    "large": false,
    "position": "85% center",
    "shown": "Shown: a physonect siphonophore off Puerto Rico, a relative of Praya dubia.",
    "title": "Physonect siphonophore Puerto Rico April 2015.png",
    "page": "https://commons.wikimedia.org/wiki/File:Physonect_siphonophore_Puerto_Rico_April_2015.png",
    "author": "NOAA Office of Ocean Exploration and Research, Exploring Puerto Rico’s Seamounts, Trenches, and Troughs",
    "license": "Public domain",
    "licenseUrl": ""
  },
  "hatchetfish": {
    "id": "hatchetfish",
    "alt": "A silver hatchetfish specimen beside a measuring rule.",
    "large": false,
    "shown": "Shown: Argyropelecus aculeatus, one hatchetfish species.",
    "title": "Hatchetfish - Argyropelecus aculeatus.jpg",
    "page": "https://commons.wikimedia.org/wiki/File:Hatchetfish_-_Argyropelecus_aculeatus.jpg",
    "author": "Pavanee Annasawmy",
    "license": "CC BY-SA 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0"
  },
  "swordfish": {
    "id": "swordfish",
    "alt": "A swordfish specimen photographed against a black background.",
    "large": false,
    "title": "Xiphias gladius Linnaeus, 1758 2599925021.jpg",
    "page": "https://commons.wikimedia.org/wiki/File:Xiphias_gladius_Linnaeus,_1758_2599925021.jpg",
    "author": "Naturalis Biodiversity Center",
    "license": "CC0",
    "licenseUrl": "http://creativecommons.org/publicdomain/zero/1.0/deed.en"
  },
  "anglerfish": {
    "id": "anglerfish",
    "alt": "A preserved humpback anglerfish with its lure raised.",
    "large": true,
    "title": "Hal - Melanocetus johnsonii - 4.jpg",
    "page": "https://commons.wikimedia.org/wiki/File:Hal_-_Melanocetus_johnsonii_-_4.jpg",
    "author": "Emőke Dénes",
    "license": "CC BY-SA 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0"
  },
  "giant-squid": {
    "id": "giant-squid",
    "alt": "A giant squid specimen, showing its large eye and arms.",
    "large": true,
    "title": "Architeuthis dux 68146399.jpg",
    "page": "https://commons.wikimedia.org/wiki/File:Architeuthis_dux_68146399.jpg",
    "author": "Auckland War Memorial Museum",
    "license": "CC BY 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by/4.0"
  },
  "dumbo-octopus": {
    "id": "dumbo-octopus",
    "alt": "A dumbo octopus with its ear-like fins, seen in deep water.",
    "large": false,
    "shown": "Shown: a Grimpoteuthis dumbo octopus filmed by NOAA's Okeanos Explorer.",
    "title": "Dumbo-hires (cropped).jpg",
    "page": "https://commons.wikimedia.org/wiki/File:Dumbo-hires_(cropped).jpg",
    "author": "NOAA Okeanos Explorer",
    "license": "Public domain",
    "licenseUrl": ""
  },
  "gulper-eel": {
    "id": "gulper-eel",
    "alt": "The huge mouth of a gulper eel against a black background.",
    "large": false,
    "title": "Eurypharynx head.png",
    "page": "https://commons.wikimedia.org/wiki/File:Eurypharynx_head.png",
    "author": "David Shale",
    "license": "CC BY 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by/4.0"
  },
  "atolla-jellyfish": {
    "id": "atolla-jellyfish",
    "alt": "A red Atolla jellyfish glowing in dark water.",
    "large": false,
    "shown": "Shown: an Atolla jellyfish filmed off Puerto Rico; exact species not identified.",
    "title": "Coronate of the genus Atolla Puerto Rico 28 April 2015.png",
    "page": "https://commons.wikimedia.org/wiki/File:Coronate_of_the_genus_Atolla_Puerto_Rico_28_April_2015.png",
    "author": "NOAA Office of Ocean Exploration and Research, Exploring Puerto Rico’s Seamounts, Trenches, and Troughs",
    "license": "Public domain",
    "licenseUrl": ""
  },
  "abyssal-sea-cucumber": {
    "id": "abyssal-sea-cucumber",
    "alt": "A pale deep-sea sea cucumber crawling over dark sediment.",
    "large": false,
    "shown": "Shown: Oneirophanta sp., filmed by NOAA's Okeanos Explorer.",
    "title": "Oneirophanta sp cropped.png",
    "page": "https://commons.wikimedia.org/wiki/File:Oneirophanta_sp_cropped.png",
    "author": "NOAA Okeanos Explorer",
    "license": "Public domain",
    "licenseUrl": ""
  },
  "abyssal-brittle-star": {
    "id": "abyssal-brittle-star",
    "alt": "A red brittle star clinging to a deep-sea coral.",
    "large": false,
    "position": "20% center",
    "shown": "Shown: a deep-sea brittle star recorded by NOAA; species not identified.",
    "title": "Expl5563 (9734255547).jpg",
    "page": "https://commons.wikimedia.org/wiki/File:Expl5563_(9734255547).jpg",
    "author": "NOAA Photo Library",
    "license": "Public domain",
    "licenseUrl": ""
  },
  "eurythenes-amphipod": {
    "id": "eurythenes-amphipod",
    "alt": "A large pale deep-sea amphipod.",
    "large": false,
    "shown": "Shown: Eurythenes plasticus, a close relative of Eurythenes gryllus.",
    "title": "Eurythenes plasticus (10.11646-zootaxa.4748.1.9) Figure 4 (cropped-female).jpg",
    "page": "https://commons.wikimedia.org/wiki/File:Eurythenes_plasticus_(10.11646-zootaxa.4748.1.9)_Figure_4_(cropped-female).jpg",
    "author": "Weston, J.N.J. et al. (2020), Zootaxa 4748(1)",
    "license": "CC BY 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by/4.0"
  },
  "abyssal-grenadier": {
    "id": "abyssal-grenadier",
    "alt": "An abyssal grenadier swimming above the seafloor.",
    "large": false,
    "title": "Coryphaenoides armatus 1.jpg",
    "page": "https://commons.wikimedia.org/wiki/File:Coryphaenoides_armatus_1.jpg",
    "author": "NOAA/MBARI",
    "license": "Public domain",
    "licenseUrl": ""
  },
  "mariana-snailfish": {
    "id": "mariana-snailfish",
    "alt": "Pale snailfish and cusk eels gathered at a baited deep-sea camera lander.",
    "large": false,
    "shown": "Shown: an unidentified hadal snailfish (Liparidae) in the Diamantina Fracture Zone, Indian Ocean, not the Mariana species itself.",
    "title": "Snailfish and cusk eels.jpg",
    "page": "https://commons.wikimedia.org/wiki/File:Snailfish_and_cusk_eels.jpg",
    "author": "OldMateWA",
    "license": "CC BY-SA 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0"
  },
  "hadal-amphipod": {
    "id": "hadal-amphipod",
    "alt": "A giant white amphipod feeding on bait at a deep-sea lander.",
    "large": false,
    "shown": "Shown: Alicella gigantea, another giant deep-sea amphipod, not Hirondellea gigas.",
    "title": "Live Alicella gigantea feeding.jpg",
    "page": "https://commons.wikimedia.org/wiki/File:Live_Alicella_gigantea_feeding.jpg",
    "author": "Alan Jamieson",
    "license": "CC BY-SA 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0"
  },
  "xenophyophore": {
    "id": "xenophyophore",
    "alt": "A large, brain-like xenophyophore collected by a submersible's robotic arm.",
    "large": false,
    "shown": "Shown: a xenophyophore collected by NOAA; species not identified.",
    "title": "Expl2234 - Flickr - NOAA Photo Library.jpg",
    "page": "https://commons.wikimedia.org/wiki/File:Expl2234_-_Flickr_-_NOAA_Photo_Library.jpg",
    "author": "IFE, URI-IAO, UW, Lost City Science Party; NOAA/OAR/OER; The Lost City 2005 Expedition.",
    "license": "Public domain",
    "licenseUrl": ""
  },
  "zone-twilight": {
    "id": "zone-twilight",
    "alt": "A slender lancetfish in deep blue twilight-zone water.",
    "large": false,
    "title": "Lancetfish Alepisaurus ferox Okeanos 2017.jpg",
    "page": "https://commons.wikimedia.org/wiki/File:Lancetfish_Alepisaurus_ferox_Okeanos_2017.jpg",
    "author": "Mike Ford, Dhugal Lindsay, Amanda N. Netburn",
    "license": "Public domain",
    "licenseUrl": ""
  },
  "zone-abyssal": {
    "id": "zone-abyssal",
    "alt": "Fine sediment of the deep-sea floor lit by a submersible's lights.",
    "large": false,
    "title": "Expn0686 (14526221693).jpg",
    "page": "https://commons.wikimedia.org/wiki/File:Expn0686_(14526221693).jpg",
    "author": "NOAA Photo Library",
    "license": "Public domain",
    "licenseUrl": ""
  }
};

export const photoSrc = (id: string, width: 960 | 1600 = 960) => `/photos/${id}-${width}.webp`;

export const photoSrcSet = (photo: Photo) =>
  photo.large ? `${photoSrc(photo.id, 960)} 960w, ${photoSrc(photo.id, 1600)} 1600w` : `${photoSrc(photo.id, 960)} 960w`;

/** Photo used to represent each depth zone. */
export const ZONE_PHOTO = {
  sunlight: "bottlenose-dolphin",
  twilight: "zone-twilight",
  midnight: "dumbo-octopus",
  abyssal: "zone-abyssal",
  hadal: "mariana-snailfish",
} as const;
