import { Button, Layout, Menu } from "antd";
import Sider from "antd/es/layout/Sider";
import { Outlet, useLocation, useNavigate } from "react-router-dom";
import { LeftCircleOutlined, RightCircleOutlined } from "@ant-design/icons";
import { useState } from "react";
import { Content } from "antd/es/layout/layout";
import { keyMap, menuItems } from "../../const/navbarMenu";

const DashboardLayout = () => {
  const location = useLocation();
  const navigate = useNavigate();

  const currentPath = location.pathname;

  const routeMap = Object.fromEntries(
    Object.entries(keyMap).map(([path, key]) => [key, path])
  );

  const [isCollapsed, setIsCollapsed] = useState(false);

  return (
    <Layout style={{ height: "100vh", maxHeight: "100vh", padding: 8, gap: 8 }}>
      <Sider
        width={250}
        style={{ backgroundColor: "#ffffff", borderRadius: 8 }}
        trigger={null}
        collapsible
        collapsed={isCollapsed}
      >
        <div className="h-16 flex items-center justify-between font-bold text-base w-full pl-6 pr-1">
          {!isCollapsed && <div>Logo</div>}

          <Button
            type="text"
            icon={
              isCollapsed ? <RightCircleOutlined /> : <LeftCircleOutlined />
            }
            onClick={() => setIsCollapsed(!isCollapsed)}
          />
        </div>
        <Menu
          style={{ backgroundColor: "transparent" }}
          mode="inline"
          items={menuItems}
          selectedKeys={[keyMap[currentPath]]}
          onClick={({ key }) => navigate(routeMap[key])}
        />
      </Sider>
      <Layout color="gray-5" style={{ gap: 8 }}>
        {/* <Card>Dashboard</Card> */}

        <Content>
          <Outlet />
        </Content>
      </Layout>
    </Layout>
  );
};

export default DashboardLayout;
