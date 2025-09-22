import type { Pokemon } from '@/types/pokemon';

export const POKEMON_DATA: Pokemon[] = [
  {
    "id": 1,
    "name": "Bulbasaur",
    "types": [
      "Grass",
      "Poison"
    ],
    "baseStats": {
      "hp": 45,
      "attack": 49,
      "defense": 49,
      "specialAttack": 65,
      "specialDefense": 65,
      "speed": 45
    },
    "moves": [
      {
        "name": "Tackle",
        "type": "Normal",
        "category": "Physical",
        "power": 40,
        "accuracy": 100,
        "pp": 35,
        "shortDescription": "A full-body charge attack."
      },
      {
        "name": "Vine Whip",
        "type": "Grass",
        "category": "Physical",
        "power": 45,
        "accuracy": 100,
        "pp": 25,
        "shortDescription": "The target is struck with whips formed out of vines."
      },
      {
        "name": "Poison Powder",
        "type": "Poison",
        "category": "Status",
        "power": null,
        "accuracy": 75,
        "pp": 35,
        "shortDescription": "A cloud of poisonous dust is scattered around the target, which may poison the target."
      },
      {
        "name": "Sleep Powder",
        "type": "Grass",
        "category": "Status",
        "power": null,
        "accuracy": 75,
        "pp": 15,
        "shortDescription": "A soothing lullaby is sung in a calming voice that puts the target into a deep sleep."
      }
    ],
    "sprite": ""
  },
  {
    "id": 2,
    "name": "Ivysaur",
    "types": [
      "Grass",
      "Poison"
    ],
    "baseStats": {
      "hp": 60,
      "attack": 62,
      "defense": 63,
      "specialAttack": 80,
      "specialDefense": 80,
      "speed": 60
    },
    "moves": [
      {
        "name": "Tackle",
        "type": "Normal",
        "category": "Physical",
        "power": 40,
        "accuracy": 100,
        "pp": 35,
        "shortDescription": "A full-body charge attack."
      },
      {
        "name": "Vine Whip",
        "type": "Grass",
        "category": "Physical",
        "power": 45,
        "accuracy": 100,
        "pp": 25,
        "shortDescription": "The target is struck with whips formed out of vines."
      },
      {
        "name": "Poison Powder",
        "type": "Poison",
        "category": "Status",
        "power": null,
        "accuracy": 75,
        "pp": 35,
        "shortDescription": "A cloud of poisonous dust is scattered around the target, which may poison the target."
      },
      {
        "name": "Sleep Powder",
        "type": "Grass",
        "category": "Status",
        "power": null,
        "accuracy": 75,
        "pp": 15,
        "shortDescription": "A soothing lullaby is sung in a calming voice that puts the target into a deep sleep."
      }
    ],
    "sprite": ""
  },
  {
    "id": 3
,
    name: 'Venusaur',
    types: ['Grass', 'Poison'],
    baseStats: { hp: 80, attack: 82, defense: 83, specialAttack: 100, specialDefense: 100, speed: 80 },
    moves: [
      {
        "name": "Tackle",
        "type": "Normal",
        "category": "Physical",
        "power": 40,
        "accuracy": 100,
        "pp": 35,
        "shortDescription": "A full-body charge attack."
      },
      {
        "name": "Vine Whip",
        "type": "Grass",
        "category": "Physical",
        "power": 45,
        "accuracy": 100,
        "pp": 25,
        "shortDescription": "The target is struck with whips formed out of vines."
      },
      {
        "name": "Poison Powder",
        "type": "Poison",
        "category": "Status",
        "power": null,
        "accuracy": 75,
        "pp": 35,
        "shortDescription": "A cloud of poisonous dust is scattered around the target, which may poison the target."
      },
      {
        "name": "Sleep Powder",
        "type": "Grass",
        "category": "Status",
        "power": null,
        "accuracy": 75,
        "pp": 15,
        "shortDescription": "A soothing lullaby is sung in a calming voice that puts the target into a deep sleep."
      }
    ],
    sprite: '',
  },
 { id: 4,
    "name": "Charmander",
    "types": [
      "Fire"
    ],
    "baseStats": {
      "hp": 39,
      "attack": 52,
      "defense": 43,
      "specialAttack": 60,
      "specialDefense": 50,
      "speed": 65
    },
    "moves": [
      {
        "name": "Scratch",
        "type": "Normal",
        "category": "Physical",
        "power": 40,
        "accuracy": 100,
        "pp": 35,
        "shortDescription": "Hard, pointed claws rake the target."
      },
      {
        "name": "Growl",
        "type": "Normal",
        "category": "Status",
        "power": null,
        "accuracy": 100,
        "pp": 40,
        "shortDescription": "The user growls cutely, making the target less wary. This lowers the target's Attack stat."
      },
      {
        "name": "Ember",
        "type": "Fire",
        "category": "Special",
        "power": 40,
        "accuracy": 100,
        "pp": 25,
        "shortDescription": "The target is attacked with small flames. This may also leave the target with a burn."
      },
      {
        "name": "Smokescreen",
        "type": "Normal",
        "category": "Status",
        "power": null,
        "accuracy": 100,
        "pp": 20,
        "shortDescription": "The user obscures the target's vision by blowing a cloud of smoke. This lowers the target's accuracy."
      }
    ],
    "sprite": ""
  },
 { id: 5,
    "name": "Charmeleon",
    "types": [
      "Fire"
    ],
    "baseStats": {
      "hp": 58,
      "attack": 64,
      "defense": 58,
      "specialAttack": 80,
      "specialDefense": 65,
      "speed": 80
    },
    "moves": [
      {
        "name": "Scratch",
        "type": "Normal",
        "category": "Physical",
        "power": 40,
        "accuracy": 100,
        "pp": 35,
        "shortDescription": "Hard, pointed claws rake the target."
      },
      {
        "name": "Growl",
        "type": "Normal",
        "category": "Status",
        "power": null,
        "accuracy": 100,
        "pp": 40,
        "shortDescription": "The user growls cutely, making the target less wary. This lowers the target's Attack stat."
      },
      {
        "name": "Ember",
        "type": "Fire",
        "category": "Special",
        "power": 40,
        "accuracy": 100,
        "pp": 25,
        "shortDescription": "The target is attacked with small flames. This may also leave the target with a burn."
      },
      {
        "name": "Smokescreen",
        "type": "Normal",
        "category": "Status",
        "power": null,
        "accuracy": 100,
        "pp": 20,
        "shortDescription": "The user obscures the target's vision by blowing a cloud of smoke. This lowers the target's accuracy."
      }
    ],
    "sprite": ""
  },
 { id: 6,
    "name": "Charizard",
    "types": [
      "Fire",
      "Flying"
    ],
    "baseStats": {
      "hp": 78,
      "attack": 84,
      "defense": 78,
      "specialAttack": 109,
      "specialDefense": 85,
      "speed": 100
    },
    "moves": [
      {
        "name": "Scratch",
        "type": "Normal",
        "category": "Physical",
        "power": 40,
        "accuracy": 100,
        "pp": 35,
        "shortDescription": "Hard, pointed claws rake the target."
      },
      {
        "name": "Growl",
        "type": "Normal",
        "category": "Status",
        "power": null,
        "accuracy": 100,
        "pp": 40,
        "shortDescription": "The user growls cutely, making the target less wary. This lowers the target's Attack stat."
      },
      {
        "name": "Ember",
        "type": "Fire",
        "category": "Special",
        "power": 40,
        "accuracy": 100,
        "pp": 25,
        "shortDescription": "The target is attacked with small flames. This may also leave the target with a burn."
      },
      {
        "name": "Smokescreen",
        "type": "Normal",
        "category": "Status",
        "power": null,
        "accuracy": 100,
        "pp": 20,
        "shortDescription": "The user obscures the target's vision by blowing a cloud of smoke. This lowers the target's accuracy."
      }
    ],
    "sprite": ""
  },
];
