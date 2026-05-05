import {
  Button,
  Card,
  Checkbox,
  Flex,
  Form,
  Input,
  message,
  Typography,
} from "antd";
import "antd/dist/reset.css";
import type { Login } from "../../types/login.types";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

const { Title, Text } = Typography;

export default function Login() {
  const [loading, setLoading] = useState(false);
  const navigation = useNavigate();

  const { login } = useAuth();

  const onFinish = async (values) => {
    setLoading(true);

    setTimeout(() => {
      const { email, password } = values;

      const dummyUsers = [
        {
          email: "admin@inventory.com",
          password: "123",
          role: "admin",
          name: "Admin",
        },
        {
          email: "user@inventory.com",
          password: "123",
          role: "user",
          name: "User Biasa",
        },
      ];

      const foundUser = dummyUsers.find(
        (u) => u.email === email && u.password === password,
      );

      if (foundUser) {
        message.success("Login successful");
        login(foundUser);
        navigation("/dashboard");
      } else {
        message.error(
          "Email or password incorrect (Coba: admin@uangly.com / 123)",
        );
      }
      setLoading(false);
    }, 1000);
  };

  return (
    <Flex
      vertical={true}
      justify="center"
      align="center"
      className="bg-blue-300 w-full h-screen"
    >
      <Flex
        style={{ marginBottom: 24 }}
        gap={10}
        justify="center"
        align="center"
      >
        <Title level={4} style={{ margin: 0 }}>
          Sistem Manajemen Invetoris
        </Title>
      </Flex>
      <Card>
        <Flex vertical={true} gap={24}>
          <div>
            <Title
              style={{ fontWeight: "bold" }}
              level={5}
              className="text-center"
            >
              Login
            </Title>

            <Text type="secondary">
              We missed you! Please enter your account details
            </Text>
          </div>

          <Form name="login" onFinish={onFinish}>
            <Form.Item
              label="Email"
              name="email"
              layout="vertical"
              rules={[
                {
                  required: true,
                  message: "Email is required",
                },
                {
                  type: "email",
                  message: "Invalid email format",
                },
              ]}
            >
              <Input placeholder="ex: joe@example.com" />
            </Form.Item>

            <Form.Item
              label="Password"
              name="password"
              layout="vertical"
              rules={[
                {
                  required: true,
                  message: "Password is required",
                },
              ]}
            >
              <Input.Password placeholder="Enter your password" />
            </Form.Item>

            <Form.Item label={null}>
              <Button block type="primary" htmlType="submit" loading={loading}>
                Submit
              </Button>
            </Form.Item>
          </Form>
        </Flex>
      </Card>
    </Flex>
  );
}
