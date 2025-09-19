import { ConfigProvider } from "antd";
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
      <AuthProvider>
        <AppRoutes />
      </AuthProvider>
    </ConfigProvider>
  );
}

export default App;
