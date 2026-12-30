// Edit these draft entries or add a new object with a unique id.
const DEVLOG_POSTS = [
  {
    "id": "xense-acoustic-engine",
    "date": "2026-12-30",
    "category": "Technology",
    "title": "XENSE — Sound beyond distance",
    "image": "assets/xense-logo.webp",
    "alt": "XENSE — Advanced Sound Engine logo",
    "imageFit": "contain",
    "summary": "A look at Xenon-17’s facility-wide acoustic engine and how the environment shapes what players hear.",
    "illustration": {
      "src": "assets/xense-acoustics.svg",
      "alt": "Top-down diagram of two rooms, with a dotted muffled direct sound path through a wall and a cyan path through an open doorway to the listener.",
      "caption": "Concept diagram — sound blocked by a wall is muffled; a path through an open doorway can be clearer.",
      "afterParagraph": 2
    },
    "body": [
      "Sound in Xenon-17 should be more than a volume slider that gets quieter as you move away. A sound in a narrow hallway should feel different from the same sound in a large room, and a closed wall should have a noticeable effect on what you hear. That is the idea behind XENSE, the Advanced Sound Engine.",
      "XENSE started as a facility-wide acoustic system. Instead of treating distance as the only factor, the prototype considers the relationship between a sound source, the listener and nearby geometry. A direct path can remain clear, while an obstructed path can sound quieter and muffled. Open doorways and connected rooms can also affect the acoustic result.",
      "The reflection system samples possible paths and checks whether a reflected ray reaches the listener's detection area. Direct, transmitted and reflected contributions are used to adjust the sound's volume, filtering, echo and reverb. This gives a sense of the environment without requiring a full physical simulation.",
      "The goal is to make the facility feel like a real space. Machinery, doors and ambient noises can take on a different character depending on where the player is standing. The approach is deliberately approximate: the earlier prototype combines the contributions into a single sound and effects chain, rather than reproducing every reflection as independent audio.",
      "XENSE is part of Xenon-17's wider approach to immersion. A more believable soundscape should help make the world feel connected, while keeping performance and a clear, enjoyable experience in mind."
    ]
  },
  {
    "id": "scp-world-interactions",
    "date": "2026-12-30",
    "category": "Gameplay",
    "title": "Making anomalies part of the world",
    "image": "assets/img-a197467cd5540d.png",
    "alt": "A hooded anomalous character inside a Xenon-17 containment room",
    "summary": "A look at how anomalies, their surroundings and facility systems can become part of the same gameplay loop.",
    "body": [
      "A big part of the direction for Xenon-17 is to make anomalies feel like they actually exist within the facility rather than behaving as isolated encounters. Their relationship with the environment should matter.",
      "I want facility conditions and anomalous behaviour to influence one another, creating situations that are not always predictable. Containment should be more than simply closing a door.",
      "This is a look at the design direction, rather than a promise that every interaction is already implemented."
    ]
  },
  {
    "id": "intelligence-warfare",
    "date": "2026-12-30",
    "category": "Systems",
    "title": "Intelligence warfare",
    "image": "assets/img-e5161d268f8cdd.png",
    "alt": "A Xenon-17 character at a bank of cyan CRT monitors",
    "summary": "Exploring conflict beyond combat through information, communications and counterintelligence.",
    "body": [
      "The Foundation and Chaos Insurgency have different structures and resources, and I want that difference to carry over into their intelligence mechanics.",
      "Information gathering and counterintelligence are intended to give players meaningful things to do away from direct combat. The idea is to make information relevant to the wider game, rather than a completely isolated minigame.",
      "The systems are still a work in progress, and the aim is to make their effects understandable and enjoyable for both sides."
    ]
  },
  {
    "id": "tactical-realism",
    "date": "2026-12-30",
    "category": "Gameplay",
    "title": "Tactical realism without unnecessary complexity",
    "image": "assets/img-36a9fab6518a37.png",
    "alt": "An Epsilon-11 character in a Xenon-17 facility corridor",
    "summary": "A design note on the custom movement and equipment systems, and why quality of life still matters.",
    "body": [
      "Tactical realism is an important part of Xenon-17, but it should not come at the cost of the experience itself. Detailed movement and equipment systems need to work together with clear interfaces.",
      "I want interactions to feel responsive and natural without making everything needlessly complicated. The inventory, animations and visual feedback all play a part in that.",
      "The goal is to make the facility feel grounded while keeping the game accessible to new players."
    ]
  }
];
