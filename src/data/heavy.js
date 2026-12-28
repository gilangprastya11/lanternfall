// The heavy blows of the bosses: a long violet warning, then a fixed amount of health, whatever armour the hero wears.
export const HEAVY = {
  share: 0.7, // of FULL health, so it is deadly for a hero who has less than that left
  leaves: 0.15, // the Demon King's charge leaves this much of full health; a hero who has no more than that dies
  color: 0xb44bff,
  first: 9, // seconds into the fight before the first one
  every: [17, 24], // seconds between two of them
};
