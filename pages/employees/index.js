import { useState, useEffect, useContext } from 'react';
import { Table, Input, Select, Layout, Card, Space, Button, Menu, message } from 'antd';
import { AppContext } from '../../context/AppContext';
import Link from 'next/link';
import InfiniteScroll from 'react-infinite-scroll-component';
import { CSVLink } from 'react-csv';
import { HomeOutlined, DashboardOutlined, BookOutlined } from '@ant-design/icons';

const { Content, Sider } = Layout;
const { Search } = Input;
const { Option } = Select;

export default function Employees({ employees: initialEmployees, departments }) {
  const { theme, selectedDepartment, employees, setEmployees } = useContext(AppContext);
  const [filteredEmployees, setFilteredEmployees] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterDept, setFilterDept] = useState(selectedDepartment);
  const [hasMore, setHasMore] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);

  const fetchMoreData = () => {
    if (filteredEmployees.length >= employees.length) {
      setHasMore(false);
      return;
    }
    setTimeout(() => {
      const nextPage = currentPage + 1;
      const newEmployees = employees.slice(0, nextPage * 10);
      setFilteredEmployees(newEmployees);
      setCurrentPage(nextPage);
    }, 500);
  };

  useEffect(() => {
    let filtered = employees;
    if (searchTerm) {
      filtered = filtered.filter(emp => emp.firstName.toLowerCase().includes(searchTerm.toLowerCase()) || emp.lastName.toLowerCase().includes(searchTerm.toLowerCase()));
    }
    if (filterDept) {
      filtered = filtered.filter(emp => emp.company.department === filterDept);
    }
    setFilteredEmployees(filtered);
  }, [searchTerm, filterDept, employees]);

  useEffect(() => {
    setEmployees(initialEmployees);
  }, [initialEmployees, setEmployees]);

  useEffect(() => {
    setFilterDept(selectedDepartment);
  }, [selectedDepartment]);

  const handleDelete = (id) => {
    const updatedEmployees = employees.filter(emp => emp.id !== id);
    setEmployees(updatedEmployees);
    message.success('Employee deleted locally');
  };

  const columns = [
    {
      title: 'Name',
      dataIndex: 'firstName',
      key: 'name',
      render: (text, record) => `${record.firstName} ${record.lastName}`,
    },
    {
      title: 'Email',
      dataIndex: 'email',
      key: 'email',
    },
    {
      title: 'Company',
      dataIndex: 'company',
      key: 'company',
      render: (company) => company.name,
    },
    {
      title: 'Department',
      dataIndex: 'company',
      key: 'department',
      render: (company) => company.department,
    },
    {
      title: 'Action',
      key: 'action',
      render: (text, record) => (
        <Space>
          <Link href={`/employees/${record.id}`}>
            <Button type="link">View Details</Button>
          </Link>
          <Button danger onClick={() => handleDelete(record.id)}>Delete</Button>
        </Space>
      ),
    },
  ];

  const csvHeaders = [
    { label: 'First Name', key: 'firstName' },
    { label: 'Last Name', key: 'lastName' },
    { label: 'Email', key: 'email' },
    { label: 'Company', key: 'company.name' },
    { label: 'Department', key: 'company.department' },
  ];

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
          <Card>
            <Space direction="vertical" style={{ width: '100%' }}>
              <Search
                placeholder="Search by name"
                onChange={(e) => setSearchTerm(e.target.value)}
                style={{ width: 200 }}
              />
              <Select
                placeholder="Filter by Department"
                onChange={(value) => setFilterDept(value)}
                value={filterDept}
                style={{ width: 200 }}
              >
                <Option value="">All</Option>
                {departments.map(dept => (
                  <Option key={typeof dept === 'object' ? dept.name : dept} value={typeof dept === 'object' ? dept.name : dept}>{typeof dept === 'object' ? dept.name : dept}</Option>
                ))}
              </Select>
              <CSVLink data={filteredEmployees} headers={csvHeaders} filename="employees.csv">
                <Button type="primary">Export to CSV</Button>
              </CSVLink>
              <InfiniteScroll
                dataLength={filteredEmployees.length}
                next={fetchMoreData}
                hasMore={hasMore}
                loader={<h4>Loading...</h4>}
                endMessage={<p>No more employees</p>}
              >
                <Table
                  dataSource={filteredEmployees}
                  columns={columns}
                  rowKey="id"
                  pagination={false}
                />
              </InfiniteScroll>
            </Space>
          </Card>
        </Content>
      </Layout>
    </Layout>
  );
}

export async function getServerSideProps() {
  const employeesRes = await fetch('https://dummyjson.com/users');
  const employeesData = await employeesRes.json();
  const departments = [...new Set(employeesData.users.map(user => user.company.department))];
  const employees = employeesData.users;

  return {
    props: {
      employees,
      departments
    }
  };
}
