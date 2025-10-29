"use client";
import { useEffect, useState } from "react";
import axios from "axios";
import {
  Layout,
  Menu,
  Divider,
  Table,
  Button,
  Modal,
  Form,
  Input,
  Select,
  message,
  Popconfirm,
} from "antd";
import { MenuOutlined, PlusOutlined } from "@ant-design/icons";
import Link from "next/link";

const { Header, Content, Sider } = Layout;

export default function StudentsPage() {
  const [collapsed, setCollapsed] = useState(false);
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingStudent, setEditingStudent] = useState(null);
  const [form] = Form.useForm();

  const fetchStudents = async () => {
    try {
      setLoading(true);
      const res = await axios.get("/api/students");
      setStudents(res.data.body?.data || []);
    } catch (err) {
      message.error("Gagal mengambil data siswa");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStudents();
  }, []);

  const handleSubmit = async () => {
    try {
      const values = await form.validateFields();

      if (editingStudent) {
        await axios.put(`/api/students/${editingStudent.id}`, values);
        message.success("Siswa berhasil diperbarui!");
      } else {
        await axios.post("/api/students", values);
        message.success("Siswa berhasil ditambahkan!");
      }

      setIsModalOpen(false);
      form.resetFields();
      setEditingStudent(null);
      fetchStudents();
    } catch (err) {
      message.error("Gagal menyimpan data siswa");
    }
  };

  const handleEdit = (record) => {
    if (!String(record.id).startsWith("local-")) {
      return message.warning("Hanya data lokal yang bisa diedit");
    }
    setEditingStudent(record);
    form.setFieldsValue(record);
    setIsModalOpen(true);
  };

  const handleDelete = async (record) => {
    if (!String(record.id).startsWith("local-")) {
      return message.warning("Hanya data lokal yang bisa dihapus");
    }
    try {
      await axios.delete(`/api/students/${record.id}`);
      message.success("Siswa berhasil dihapus!");
      fetchStudents();
    } catch {
      message.error("Gagal menghapus siswa");
    }
  };

  const columns = [
    { title: "Name", dataIndex: "name", key: "name" },
    { title: "NIS", dataIndex: "nis", key: "nis" },
    { title: "Class", dataIndex: "class_name", key: "class_name" },
    { title: "Major", dataIndex: "major", key: "major" },
    {
      title: "Action",
      key: "action",
      render: (_, record) => (
        <>
          <Button onClick={() => handleEdit(record)} type="link">Edit</Button>
          <Popconfirm
            title="Yakin hapus siswa ini?"
            onConfirm={() => handleDelete(record)}
            okText="Ya"
            cancelText="Batal"
          >
            <Button type="link" danger>Delete</Button>
          </Popconfirm>
        </>
      ),
    },
  ];

  return (
    <Layout>
      <Sider
        style={{ backgroundColor: "black", color: "white", height: "150vh" }}
        collapsed={collapsed}
      >
        <Menu
          theme="dark"
          mode="inline"
          items={[{ key: "1", label: <Link href="/">Home</Link> }]}
          style={{ backgroundColor: "black", marginTop: "100px", padding: "40px" }}
        />
      </Sider>

      <Layout>
        <Header style={{ backgroundColor: "black", color: "white" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "30px" }}>
            <MenuOutlined
              onClick={() => setCollapsed(!collapsed)}
              style={{ fontSize: "30px", cursor: "pointer" }}
            />
            <p style={{ fontSize: "40px" }}>\Nando</p>
          </div>
        </Header>

        <Content style={{ padding: "50px" }}>
          <p style={{ fontSize: "50px" }}>Student List</p>
          <Divider />
          <Button
            type="primary"
            icon={<PlusOutlined />}
            onClick={() => {
              form.resetFields();
              setEditingStudent(null);
              setIsModalOpen(true);
            }}
            style={{ marginBottom: "20px" }}
          >
            Add Student
          </Button>

          <Table
            dataSource={students}
            columns={columns}
            rowKey="id"
            loading={loading}
            bordered
          />

          <Modal
            title={editingStudent ? "Edit Student" : "Add New Student"}
            open={isModalOpen}
            onCancel={() => setIsModalOpen(false)}
            onOk={handleSubmit}
            okText="Submit"
          >
            <Form form={form} layout="vertical">
              <Form.Item
                label="Name"
                name="name"
                rules={[{ required: true, message: "Masukkan nama siswa" }]}
              >
                <Input placeholder="Nama siswa" />
              </Form.Item>
              <Form.Item
                label="NIS"
                name="nis"
                rules={[{ required: true, message: "Masukkan NIS siswa" }]}
              >
                <Input placeholder="NIS siswa" />
              </Form.Item>
              <Form.Item
                label="Class"
                name="class_name"
                rules={[{ required: true, message: "Pilih kelas siswa" }]}
              >
                <Select placeholder="Pilih kelas">
                  <Select.Option value="X RPL 1">X RPL 1</Select.Option>
                  <Select.Option value="X RPL 2">X RPL 2</Select.Option>
                  <Select.Option value="X RPL 3">X RPL 3</Select.Option>
                  <Select.Option value="X RPL 4">X RPL 4</Select.Option>
                  <Select.Option value="X RPL 5">X RPL 5</Select.Option>
                </Select>
              </Form.Item>
              <Form.Item
                label="Major"
                name="major"
                rules={[{ required: true, message: "Masukkan jurusan" }]}
              >
                <Input placeholder="Rekayasa Perangkat Lunak" />
              </Form.Item>
            </Form>
          </Modal>
        </Content>
      </Layout>
    </Layout>
  );
}
