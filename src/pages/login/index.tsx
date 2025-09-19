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
import Link from "antd/es/typography/Link";
import type { Login } from "../../types/login.types";
import apiService from "../../services/apiService";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

const { Title, Text } = Typography;

export default function Login() {
  const [loading, setLoading] = useState(false);
  const navigation = useNavigate();

  const onFinish = async (values: Login) => {
    setLoading(true);

    try {
      console.log("success : ", values);
      await apiService.post("/auth/login", values);

      message.success("Login succesfull");
      navigation("/dashboard");
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
    } catch (error: any) {
      console.log("error : ", error);
      if (error.response?.status === 401) {
        message.error("Email or password incorrect");
      } else if (error.code === "ERR_NETWORK") {
        message.error("Cannot connect to server. Please check your network.");
      } else {
        message.error("Login failed. Please try again.");
      }
    } finally {
      setLoading(false);
    }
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
        <img
          className="w-5 h-5 aspect-square"
          src="https://logodix.com/logo/1299984.png"
          alt="logo"
        />
        <Title level={4} style={{ margin: 0 }}>
          Uangly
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
              Welcome back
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

            <Form.Item>
              <Flex justify="space-between" align="center">
                <Form.Item name="remember" valuePropName="checked" noStyle>
                  <Checkbox>Remember me</Checkbox>
                </Form.Item>
                <a href="">Forgot password</a>
              </Flex>
            </Form.Item>

            <Form.Item label={null}>
              <Button block type="primary" htmlType="submit" loading={loading}>
                Submit
              </Button>
            </Form.Item>
          </Form>
          <Link style={{ textAlign: "center" }} href="/signup">
            Register new account
          </Link>
        </Flex>
      </Card>
    </Flex>
  );
}
