import { Table, Button, Space, Tag, Popconfirm, Typography } from "antd";
import { PlusOutlined } from "@ant-design/icons";
import { useAuth } from "../../../context/AuthContext";

const InventoryTable = ({ loading, data, onEdit, onDelete, onAdd }) => {
  const { isAdmin } = useAuth();
  const columns = [
    { title: "Nama Barang", dataIndex: "name", key: "name" },
    {
      title: "Status",
      dataIndex: "status",
      render: (status) => (
        <Tag
          color={
            status === "AVAILABLE"
              ? "green"
              : status === "BORROWED"
                ? "blue"
                : "red"
          }
        >
          {status}
        </Tag>
      ),
    },

    ...(isAdmin
      ? [
          {
            title: "Aksi",
            render: (_, record) => (
              <Space>
                <Button size="small" onClick={() => onEdit(record)}>
                  Edit
                </Button>
                <Popconfirm
                  title="Hapus barang?"
                  onConfirm={() => onDelete(record.id)}
                >
                  <Button size="small" danger>
                    Hapus
                  </Button>
                </Popconfirm>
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
        <Typography.Title level={3}>Inventory List</Typography.Title>
        {isAdmin && (
          <Button type="primary" icon={<PlusOutlined />} onClick={onAdd}>
            Tambah
          </Button>
        )}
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

export default InventoryTable;
