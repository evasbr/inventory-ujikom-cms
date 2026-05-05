import { useState, useEffect, useCallback } from "react";
import {
  Layout,
  Divider,
  Typography,
  message,
  Form,
  Modal,
  Input,
  Select,
  DatePicker,
  Button,
  Space,
} from "antd";
import axios from "axios";
import DashboardSummary from "./components/dashboardSummary";
import InventoryTable from "./components/inventoryTable";
import LoanTable from "./components/loanTable";
import { useAuth } from "../../context/AuthContext";
import { useNavigate } from "react-router-dom";

// Import Sub-Komponen yang sudah dipecah

const { Header, Content } = Layout;
const { Title } = Typography;

// Konfigurasi Axios
const api = axios.create({
  baseURL: "http://localhost:3000",
});

const InventorySystem = () => {
  const navigate = useNavigate();
  // --- States ---

  const [inventory, setInventory] = useState([]);
  const [loans, setLoans] = useState([]);
  const [loading, setLoading] = useState(false);

  const [isInvModalVisible, setIsInvModalVisible] = useState(false);
  const [isLoanModalVisible, setIsLoanModalVisible] = useState(false);
  const [editingItem, setEditingItem] = useState(null);

  const [invForm] = Form.useForm();
  const [loanForm] = Form.useForm();

  const { user, isAdmin, logout } = useAuth();

  // --- Fetching Data ---
  const fetchAllData = useCallback(async () => {
    setLoading(true);
    const hide = message.loading("Mengambil data terbaru...", 0);
    try {
      const [invRes, loanRes] = await Promise.all([
        api.get("/inventory"),
        api.get("/loans"),
      ]);
      setInventory(invRes.data);
      setLoans(loanRes.data);
      hide();
    } catch (err) {
      hide();
      message.error("Gagal terhubung ke server");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchAllData();
  }, [fetchAllData]);

  // --- Inventory Handlers ---
  const handleSaveInventory = async (values) => {
    try {
      if (editingItem) {
        await api.patch(`/inventory/${editingItem.id}`, values);
        message.success("Data barang berhasil diperbarui");
      } else {
        await api.post("/inventory", values);
        message.success("Barang baru berhasil didaftarkan");
      }
      setIsInvModalVisible(false);
      invForm.resetFields();
      fetchAllData();
    } catch (err) {
      message.error("Gagal menyimpan data barang");
    }
  };

  const handleDeleteInventory = async (id) => {
    try {
      await api.delete(`/inventory/${id}`);
      message.success("Barang telah dihapus dari sistem");
      fetchAllData();
    } catch (err) {
      message.error("Gagal menghapus! Barang mungkin sedang dipinjam");
    }
  };

  // --- Loan Handlers ---
  const handleRequestLoan = async (values) => {
    try {
      await api.post("/loans", {
        ...values,
        dueDate: values.dueDate ? values.dueDate.toISOString() : null,
      });
      message.success("Permintaan peminjaman berhasil dikirim");
      setIsLoanModalVisible(false);
      loanForm.resetFields();
      fetchAllData();
    } catch (err) {
      message.error(err.response?.data?.message || "Gagal membuat permintaan");
    }
  };

  const handleApprove = async (id) => {
    try {
      await api.patch(`/loans/${id}/approve`);
      message.success("Peminjaman telah disetujui");
      fetchAllData();
    } catch (err) {
      message.error("Gagal menyetujui peminjaman");
    }
  };

  const handleReject = async (id) => {
    try {
      await api.patch(`/loans/${id}/reject`);
      message.success("Peminjaman telah ditolak");
      fetchAllData();
    } catch (err) {
      message.error("Gagal menyetujui peminjaman");
    }
  };

  const handleReturn = async (id) => {
    try {
      await api.patch(`/loans/${id}/return`);
      message.success("Barang dikembalikan. Status barang kini 'AVAILABLE'");
      fetchAllData();
    } catch (err) {
      message.error("Proses pengembalian gagal");
    }
  };

  const handleLogout = () => {
    logout(); // Menghapus user dari state & localStorage
    message.success("Berhasil keluar");
    navigate("/login"); // Tendang ke halaman login
  };

  return (
    <Layout style={{ minHeight: "100vh", background: "#f5f5f5" }}>
      <Header
        style={{
          background: "#fff",
          padding: "0 24px",
          position: "sticky",
          top: 0,
          zIndex: 10,
          boxShadow: "0 2px 8px rgba(0,0,0,0.06)",
          // Tambahkan Flexbox di sini
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <Title level={4} style={{ margin: 0 }}>
          Sistem Inventaris Kantor
        </Title>

        <Space>
          <Typography.Text type="secondary">
            Hello, {user?.name}
          </Typography.Text>
          <Button type="primary" danger ghost onClick={handleLogout}>
            Logout
          </Button>
        </Space>
      </Header>

      <Content style={{ padding: "24px" }}>
        {isAdmin && <DashboardSummary inventory={inventory} loans={loans} />}

        <Divider />

        <InventoryTable
          loading={loading}
          data={inventory}
          onAdd={() => {
            setEditingItem(null);
            invForm.resetFields();
            setIsInvModalVisible(true);
          }}
          onEdit={(item) => {
            setEditingItem(item);
            invForm.setFieldsValue(item);
            setIsInvModalVisible(true);
          }}
          onDelete={handleDeleteInventory}
        />

        <Divider />

        <LoanTable
          loading={loading}
          data={loans}
          onAdd={() => {
            loanForm.resetFields();
            loanForm.setFieldsValue({
              borrowerName: user?.name,
            });
            setIsLoanModalVisible(true);
          }}
          onApprove={handleApprove}
          onReject={handleReject}
          onReturn={handleReturn}
        />
      </Content>

      {/* --- MODAL INVENTORY (TAMBAH/EDIT) --- */}
      <Modal
        title={editingItem ? "Update Data Barang" : "Registrasi Barang Baru"}
        open={isInvModalVisible}
        onCancel={() => setIsInvModalVisible(false)}
        onOk={() => invForm.submit()}
        okText="Simpan"
        destroyOnClose
      >
        <Form form={invForm} layout="vertical" onFinish={handleSaveInventory}>
          <Form.Item
            name="name"
            label="Nama Barang"
            rules={[{ required: true, message: "Nama tidak boleh kosong" }]}
          >
            <Input placeholder="Contoh: MacBook Pro M3" />
          </Form.Item>
          <Form.Item name="description" label="Deskripsi/Keterangan">
            <Input.TextArea
              rows={3}
              placeholder="Warna, nomor seri, atau kondisi fisik..."
            />
          </Form.Item>
        </Form>
      </Modal>

      {/* --- MODAL LOAN (REQUEST PINJAM) --- */}
      <Modal
        title="Formulir Permintaan Peminjaman"
        open={isLoanModalVisible}
        onCancel={() => setIsLoanModalVisible(false)}
        onOk={() => loanForm.submit()}
        okText="Kirim Permintaan"
        destroyOnClose
      >
        <Form form={loanForm} layout="vertical" onFinish={handleRequestLoan}>
          <Form.Item
            name="inventoryId"
            label="Barang yang Ingin Dipinjam"
            rules={[{ required: true }]}
          >
            <Select placeholder="Cari barang yang tersedia">
              {inventory
                .filter((i) => i.status === "AVAILABLE")
                .map((i) => (
                  <Select.Option key={i.id} value={i.id}>
                    {i.name}
                  </Select.Option>
                ))}
            </Select>
          </Form.Item>
          <Form.Item
            name="borrowerName"
            label="Nama Peminjam"
            rules={[{ required: true }]}
          >
            <Input disabled={!isAdmin} placeholder="Masukkan nama pemohon" />
          </Form.Item>
          <Form.Item name="dueDate" label="Estimasi Tanggal Pengembalian">
            <DatePicker style={{ width: "100%" }} />
          </Form.Item>
          <Form.Item name="notes" label="Alasan Peminjaman">
            <Input.TextArea placeholder="Misal: Untuk meeting di luar kantor" />
          </Form.Item>
        </Form>
      </Modal>
    </Layout>
  );
};

export default InventorySystem;
