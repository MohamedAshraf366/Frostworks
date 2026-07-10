export type Flavor = {
  id: string;
  name: string;
  tagline: string;
  color: string;
  fleck?: string;
};

export const flavors: Flavor[] = [
  {
    id: "vanilla",
    name: "Madagascar vanilla",
    tagline: "Slow-steeped bean, no shortcuts",
    color: "#F3E4C2",
  },
  {
    id: "chocolate",
    name: "Belgian chocolate",
    tagline: "Dark cocoa, softened to a swirl",
    color: "#6F4A32",
  },
  {
    id: "strawberry",
    name: "Strawberry field",
    tagline: "Whole berries, folded not flavored",
    color: "#F16D86",
  },
  {
    id: "mint",
    name: "Mint & flecked cacao",
    tagline: "Garden mint, dark chocolate shards",
    color: "#5FC9B4",
    fleck: "#2E3235",
  },
  {
    id: "mango",
    name: "Mango tango",
    tagline: "Ripe mango puree, sun-bright",
    color: "#FFB347",
  },
  {
    id: "blueberry",
    name: "Wild blueberry",
    tagline: "Foraged berries, deep and tart",
    color: "#7267D6",
  },
  {
    id: "caramel",
    name: "Salted caramel",
    tagline: "Burnt sugar, a pinch of salt",
    color: "#D3A24C",
  },
  {
    id: "pistachio",
    name: "Sicilian pistachio",
    tagline: "Roasted nuts, ground fresh daily",
    color: "#93AE6A",
  },
];

export const MAX_FLAVORS = 3;
