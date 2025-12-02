import { useState, useContext, useRef, useEffect } from 'react';
import { Card, Button, Modal, Form, Input, Skeleton, Layout, Space, Avatar, Descriptions, message, Menu, Select } from 'antd';
import { AppContext } from '../../context/AppContext';
import Link from 'next/link';
import { useRouter } from 'next/router';
import { useReactToPrint } from 'react-to-print';
import { HomeOutlined, DashboardOutlined, BookOutlined } from '@ant-design/icons';

const { Content, Sider } = Layout;

export default function EmployeeDetail({ employee: initialEmployee, departments }) {
  const { theme, employees, setEmployees } = useContext(AppContext);
  const [employee, setEmployee] = useState(initialEmployee);
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [form] = Form.useForm();
  const componentRef = useRef();
  const router = useRouter();
  const handlePrint = useReactToPrint({
    content: () => componentRef.current,
  });

  const showModal = () => {
    setIsModalVisible(true);
    form.setFieldsValue(employee);
  };

  const handleOk = () => {
    form.validateFields().then((values) => {
      const updatedEmployee = { ...employee, ...values };
      const updatedEmployees = employees.map(emp => emp.id === employee.id ? updatedEmployee : emp);
      setEmployees(updatedEmployees);
      message.success('Employee updated locally');
      setIsModalVisible(false);
      // Update the local employee state to reflect changes
      setEmployee(updatedEmployee);
    });
  };

  const handleCancel = () => {
    setIsModalVisible(false);
  };

  const handleDelete = () => {
    const updatedEmployees = employees.filter(emp => emp.id !== employee.id);
    setEmployees(updatedEmployees);
    message.success('Employee deleted locally');
    router.push('/employees');
  };

  if (!employee) {
    return (
      <Layout style={{ minHeight: '100vh' }}>
        <Sider width={200} style={{ background: theme === 'dark' ? '#001529' : '#fff' }}>
          <Menu
            mode="inline"
            defaultSelectedKeys={['employees']}
            style={{ height: '100%', borderRight: 0 }}
            theme={theme === 'dark' ? 'dark' : 'light'}
          >
            <Menu.Item key="home" icon={<HomeOutlined />}>
              <Link href="/">Home</Link>
            </Menu.Item>
            <Menu.Item key="dashboard" icon={<DashboardOutlined />}>
              <Link href="/dashboard">Dashboard</Link>
            </Menu.Item>
            <Menu.Item key="employees" icon={<BookOutlined />}>
              <Link href="/employees">Employees</Link>
            </Menu.Item>
          </Menu>
        </Sider>
      <Layout>
        <Content style={{
          padding: '24px',
          background: theme === 'dark' ? '#000' : '#fff',
          color: theme === 'dark' ? '#fff' : '#333'
        }}>
            <Skeleton active />
          </Content>
        </Layout>
      </Layout>
    );
  }

  return (
    <Layout style={{ minHeight: '100vh' }}>
      <Sider width={200} style={{ background: theme === 'dark' ? '#001529' : '#fff' }}>
        <Menu
          mode="inline"
          defaultSelectedKeys={['employees']}
          style={{ height: '100%', borderRight: 0 }}
          theme={theme === 'dark' ? 'dark' : 'light'}
        >
          <Menu.Item key="home" icon={<HomeOutlined />}>
            <Link href="/">Home</Link>
          </Menu.Item>
          <Menu.Item key="dashboard" icon={<DashboardOutlined />}>
            <Link href="/dashboard">Dashboard</Link>
          </Menu.Item>
          <Menu.Item key="employees" icon={<BookOutlined />}>
            <Link href="/employees">Employees</Link>
          </Menu.Item>
        </Menu>
      </Sider>
      <Layout>
        <Content style={{ padding: '24px' }}>
          <Card ref={componentRef}>
            <Space direction="vertical" style={{ width: '100%' }}>
              <Avatar size={64} src={employee.image} />
              <Descriptions title="Employee Details" bordered>
                <Descriptions.Item label="Full Name">{employee.firstName} {employee.lastName}</Descriptions.Item>
                <Descriptions.Item label="Email">{employee.email}</Descriptions.Item>
                <Descriptions.Item label="Phone">{employee.phone}</Descriptions.Item>
                <Descriptions.Item label="Age">{employee.age}</Descriptions.Item>
                <Descriptions.Item label="Address">{employee.address.address}, {employee.address.city}, {employee.address.state} {employee.address.postalCode}</Descriptions.Item>
                <Descriptions.Item label="Company">{employee.company.name}</Descriptions.Item>
                <Descriptions.Item label="Department">{employee.company.department}</Descriptions.Item>
              </Descriptions>
              <Space>
                <Link href="/employees">
                  <Button>Back</Button>
                </Link>
                <Button type="primary" onClick={showModal}>Edit Employee</Button>
                <Button onClick={handlePrint}>Print</Button>
              </Space>
            </Space>
          </Card>
          <Modal
            title="Edit Employee"
            visible={isModalVisible}
            onOk={handleOk}
            onCancel={handleCancel}
          >
            <Form form={form} layout="vertical">
              <Form.Item name="firstName" label="First Name" rules={[{ required: true }]}>
                <Input />
              </Form.Item>
              <Form.Item name="lastName" label="Last Name" rules={[{ required: true }]}>
                <Input />
              </Form.Item>
              <Form.Item name="email" label="Email" rules={[{ required: true, type: 'email' }]}>
                <Input />
              </Form.Item>
              <Form.Item name="phone" label="Phone">
                <Input />
              </Form.Item>
            </Form>
          </Modal>
        </Content>
      </Layout>
    </Layout>
  );
}

export async function getStaticPaths() {
  const res = await fetch('https://dummyjson.com/users');
  const data = await res.json();
  const paths = data.users.map(user => ({
    params: { id: user.id.toString() }
  }));
  return { paths, fallback: true };
}

export async function getStaticProps({ params }) {
  const usersRes = await fetch('https://dummyjson.com/users');
  const usersData = await usersRes.json();
  const employee = usersData.users.find(user => user.id == params.id);
  const departments = [...new Set(usersData.users.map(user => user.company.department))];
  return {
    props: {
      employee,
      departments
    },
    revalidate: 60
  };
}
