import { Row, Col, Card, Typography } from "antd";
import { useAuth } from "../../../context/AuthContext";
const { Title, Text } = Typography;

const DashboardSummary = ({ inventory, loans }) => {
  const { isAdmin } = useAuth();
  const stats = [
    {
      title: "Available",
      count: inventory.filter((i) => i.status === "AVAILABLE").length,
      color: "#52c41a",
    },
    {
      title: "Borrowed",
      count: inventory.filter((i) => i.status === "BORROWED").length,
      color: "#1890ff",
    },
    ...(isAdmin
      ? [
          {
            title: "Pending Approval",
            count: loans.filter((l) => l.status === "PENDING").length,
            color: "#faad14",
          },
        ]
      : []),
  ];

  return (
    <Row gutter={[24, 24]}>
      {stats.map((item, idx) => (
        <Col xs={24} sm={8} key={idx}>
          <Card
            bordered={false}
            style={{
              boxShadow: "0 2px 8px rgba(0,0,0,0.06)",
              borderTop: `4px solid ${item.color}`,
            }}
          >
            <Text type="secondary" strong>
              {item.title}
            </Text>
            <Title level={2} style={{ margin: 0 }}>
              {item.count}
            </Title>
          </Card>
        </Col>
      ))}
    </Row>
  );
};

export default DashboardSummary;
