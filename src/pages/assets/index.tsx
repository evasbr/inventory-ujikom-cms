import { Card } from "antd";
import { useState } from "react";
import { contentList, tabList } from "../../const/assetsTab";

export default function Assets() {
  const [activeTabKey, setActiveTabKey] = useState<string>(tabList[1].key);

  const onTab1Change = (key: string) => {
    setActiveTabKey(key);
  };

  return (
    <Card
      tabList={tabList}
      onTabChange={onTab1Change}
      activeTabKey={activeTabKey}
      title="Assets Management"
    >
      {contentList[activeTabKey]}
    </Card>
  );
}
