import { Table, Button, Space, Tag, Typography } from "antd";
import { PlusOutlined } from "@ant-design/icons";
import { useAuth } from "../../../context/AuthContext";

const LoanTable = ({ loading, data, onApprove, onReturn, onAdd }) => {
  const { isAdmin } = useAuth();
  const columns = [
    { title: "Peminjam", dataIndex: "borrowerName" },
    { title: "Barang", dataIndex: ["inventory", "name"] },
    {
      title: "Status",
      dataIndex: "status",
      render: (s) => (
        <Tag
          color={
            s === "PENDING" ? "orange" : s === "ONGOING" ? "blue" : "green"
          }
        >
          {s}
        </Tag>
      ),
    },

    ...(isAdmin
      ? [
          {
            title: "Aksi",
            render: (_, record) => (
              <Space>
                {record.status === "PENDING" && (
                  <Button
                    type="primary"
                    ghost
                    size="small"
                    onClick={() => onApprove(record.id)}
                  >
                    Approve
                  </Button>
                )}
                {record.status === "ONGOING" && (
                  <Button
                    danger
                    ghost
                    size="small"
                    onClick={() => onReturn(record.id)}
                  >
                    Return
                  </Button>
                )}
              </Space>
            ),
          },
        ]
      : []),
  ];

  return (
    <>
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          marginBottom: 16,
        }}
      >
        <Typography.Title level={3}>Loan Transactions</Typography.Title>
        <Button type="primary" ghost icon={<PlusOutlined />} onClick={onAdd}>
          Pinjam
        </Button>
      </div>
      <Table
        loading={loading}
        columns={columns}
        dataSource={data}
        rowKey="id"
      />
    </>
  );
};

export default LoanTable;
