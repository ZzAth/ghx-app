import _, { orderBy } from "lodash";
import findUpgrades from "../components/findUpgrades";
export default function useGems() {
  const folderize = ({ list }) => {
    return Object.values(_.groupBy(list, (i) => i.name));
  };

  const getUpgrades = ({ gem }) => {
    const upgrade = gem.events
      .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
      .filter((i) => i.upgrade);
    return upgrade;
  };
  const getImageList = ({ gem }) => {
    const imgs = [];
    for (const upg of getUpgrades({ gem })) {
      imgs.push(...upg.upgrade.imageLinks);
    }
    const list = [...imgs, ...gem.imageLinks];
    return list;
  };
  const getAdditionalCosts = ({ gem }) => gem.additionalCost;

  const findTotalCost = ({ gem }) => {
    const upgrades = findUpgrades({ gem }).map((i) => ({
      ...i,
      mode: i.type === "Added" ? "added" : "upgrade",
    }));
    const additionalCosts = getAdditionalCosts({ gem }).map((i) => ({
      ...i,
      mode: "additionalCost",
    }));

    return orderBy([...upgrades, ...additionalCosts], ["cratedAt"], "desc");
  };

  return {
    getImageList,
    getUpgrades,
    folderize,
    getAdditionalCosts,
    findTotalCost,
  };
}
