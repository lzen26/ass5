'use client';
import { Typography, Divider, Button, Space, Layout, Card } from 'antd';

const { Title, Paragraph } = Typography;
const { Content } = Layout;

export default function StudentProfile() {
  return (
    <Layout style={{ minHeight: '100vh', background: '#0d1117', padding: '20px' }}>
      <Content style={{ display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
        <Card
          style={{
            background: '#161b22',
            color: '#c9d1d9',
            width: 500,
            borderRadius: 12,
            boxShadow: '0 4px 20px rgba(0,0,0,0.5)',
          }}
          bodyStyle={{ padding: '24px' }}
        >
          {/* Profile Info */}
          <Title level={2} style={{ color: '#58a6ff', marginBottom: 10 }}>ken</Title>
          <Paragraph style={{ color: '#8b949e' }}>
           im just a student programming
          </Paragraph>

          {/* Divider */}
          <Divider style={{ borderColor: '#30363d' }} />

          {/* Action Buttons */}
          <Space>
            <Button type="primary" style={{ background: '#238636', borderColor: '#238636' }}>
              Edit
            </Button>
            <Button danger style={{ background: '#da3633', borderColor: '#da3633' }}>
              Delete
            </Button>
          </Space>
        </Card>
      </Content>
    </Layout>
  );
}
