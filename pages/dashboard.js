import { useState, useEffect, useContext } from 'react';
import { Card, List, Avatar, Layout, Space, Statistic, Menu } from 'antd';
import { AppContext } from '../context/AppContext';
import Link from 'next/link';
import { HomeOutlined, DashboardOutlined, BookOutlined } from '@ant-design/icons';

const { Content, Sider } = Layout;

export default function Dashboard({ totalEmployees, departments }) {
  const { theme } = useContext(AppContext);
  const [randomEmployee, setRandomEmployee] = useState(null);

  useEffect(() => {
    fetch('https://dummyjson.com/users')
      .then(res => res.json())
      .then(data => {
        const random = data.users[Math.floor(Math.random() * data.users.length)];
        setRandomEmployee(random);
      });
  }, []);

  return (
    <Layout style={{ minHeight: '100vh' }}>
      <Sider width={200} style={{ background: theme === 'dark' ? '#001529' : '#fff' }}>
        <Menu
          mode="inline"
          defaultSelectedKeys={['dashboard']}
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
          <Space direction="vertical" style={{ width: '100%' }}>
            <Card>
              <Statistic title="Total Employees" value={totalEmployees} />
            </Card>
            <Card title="Departments">
              <List
                dataSource={departments}
                renderItem={item => (
                  <List.Item>{typeof item === 'object' ? item.name : item}</List.Item>
                )}
              />
            </Card>
            <Card title="Random Employee of the Day">
              {randomEmployee ? (
                <Space>
                  <Avatar src={randomEmployee.image} />
                  <div>
                    <p>{randomEmployee.firstName} {randomEmployee.lastName}</p>
                    <p>{randomEmployee.company.name}</p>
                  </div>
                </Space>
              ) : (
                <p>Loading...</p>
              )}
            </Card>
          </Space>
        </Content>
      </Layout>
    </Layout>
  );
}

export async function getServerSideProps() {
  const usersRes = await fetch('https://dummyjson.com/users');
  const usersData = await usersRes.json();
  const departments = [...new Set(usersData.users.map(user => user.company.department))];
  return {
    props: {
      totalEmployees: usersData.total,
      departments
    }
  };
}
