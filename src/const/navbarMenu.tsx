import {
  AppstoreOutlined,
  BarChartOutlined,
  HomeOutlined,
  PieChartOutlined,
  SettingOutlined,
  SnippetsOutlined,
  UserOutlined,
} from "@ant-design/icons";

export const menuItems = [
  {
    key: "dashboard",
    label: "Dashboard",
    icon: <HomeOutlined />,
  },
  {
    key: "performance-group",
    label: "Web Performance",
    icon: <BarChartOutlined />,
    children: [
      {
        key: "user-performance",
        label: "User",
        icon: <UserOutlined />,
      },
      {
        key: "analytics",
        label: "Analytics",
        icon: <PieChartOutlined />,
      },
    ],
  },
  {
    key: "management-group",
    label: "Web Management",
    icon: <SnippetsOutlined />,
    children: [
      {
        key: "assets",
        label: "Assets",
        icon: <AppstoreOutlined />,
      },
    ],
  },
  {
    key: "settings",
    label: "Settings",
    icon: <SettingOutlined />,
  },
];

export const keyMap: Record<string, string> = {
  "/dashboard": "dashboard",
  "/users": "user-performance",
  "/analytics": "analytics",
  "/assets": "assets",
  "/settings": "settings",
};
