import React from "react";

import AppListItem from "../common/AppListItem";

import AppShadeBlock from "../common/AppShadeBlock";

function DetailBlock({ list = [], ignores = [], showmode }) {
  return (
    <AppShadeBlock showmode={showmode}>
      {list
        .filter((i) => i)
        .map((li, ind) => {
          const ignore = ignores.find((i) => i === li.title);
          if (ignore) {
            return;
          }
          return (
            <AppListItem
              subtitleLines={2}
              noBottomDivider={li.noBottomDivider || ind === list.length - 1}
              key={ind.toString()}
              {...li}
            />
          );
        })}
    </AppShadeBlock>
  );
}

export default DetailBlock;
