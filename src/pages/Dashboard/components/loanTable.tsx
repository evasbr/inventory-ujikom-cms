import { Table, Button, Space, Tag, Typography, Popconfirm } from "antd";
import { PlusOutlined } from "@ant-design/icons";
import { useAuth } from "../../../context/AuthContext";

const LoanTable = ({ loading, data, onApprove, onReject, onReturn, onAdd }) => {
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
            s === "PENDING"
              ? "orange"
              : s === "ONGOING"
                ? "blue"
                : s === "REJECTED"
                  ? "red"
                  : "green"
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
                  <>
                    <Popconfirm
                      title="Setujui pengajuan?"
                      onConfirm={() => onApprove(record.id)}
                    >
                      <Button type="primary" ghost size="small">
                        Approve
                      </Button>
                    </Popconfirm>

                    <Popconfirm
                      title="Tolak pengajuan?"
                      onConfirm={() => onReject(record.id)}
                    >
                      <Button
                        type="default"
                        size="small"
                        style={{
                          color: "red",
                          borderColor: "red",
                        }}
                      >
                        Reject
                      </Button>
                    </Popconfirm>
                  </>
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
