import { ConfigProvider, App as AntApp } from "antd";
import { AuthProvider } from "./context/AuthContext";
import AppRoutes from "./routes/AppRoutes";

function App() {
  return (
    <ConfigProvider
      theme={{
        components: {
          Layout: {
            // headerColor: "#FFFFF",
            headerBg: "#FFFFF",
            siderBg: "#FFFFF",
          },
        },
      }}
    >
      <AntApp>
        <AuthProvider>
          <AppRoutes />
        </AuthProvider>
      </AntApp>
    </ConfigProvider>
  );
}

export default App;
