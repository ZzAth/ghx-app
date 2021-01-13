export default function findUpgrades({ gem }) {
  const upgrades = gem.events
    .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
    .filter((i) => i.upgrade)
    .map((i) => i.upgrade);

  const added = {
    type: "Added",
    newWeight: gem.originalWeight || gem.weight,
    createdAt: gem.createdAt,
    cost: gem.amount,
    imageLinks: gem.imageLinks,
  };

  return [...upgrades, added];
}
