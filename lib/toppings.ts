export type ToppingId =
  | "sprinkles"
  | "chocoChips"
  | "crushedNuts"
  | "caramelDrizzle"
  | "marshmallows"
  | "cherry";

export type Topping = {
  id: ToppingId;
  name: string;
  hint: string;
  swatch: string;
};

export const toppings: Topping[] = [
  { id: "sprinkles", name: "Rainbow sprinkles", hint: "A handful, not a dusting", swatch: "linear-gradient(90deg,#F16D86,#FFB347,#5FC9B4,#7267D6)" },
  { id: "chocoChips", name: "Chocolate chips", hint: "Dark, shaved to order", swatch: "#4A3222" },
  { id: "crushedNuts", name: "Crushed nuts", hint: "Toasted, coarsely chopped", swatch: "#B98F5E" },
  { id: "caramelDrizzle", name: "Caramel drizzle", hint: "Warm, poured last", swatch: "#C6811F" },
  { id: "marshmallows", name: "Mini marshmallows", hint: "Soft, a little sticky", swatch: "#FFFDF8" },
  { id: "cherry", name: "Cherry on top", hint: "The finishing touch", swatch: "#D6273C" },
];

export const MAX_TOPPINGS = 3;
