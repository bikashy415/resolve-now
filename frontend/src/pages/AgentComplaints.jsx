import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Card, Table, Badge, Button, Form } from 'react-bootstrap';
import api from '../api/axios';

const statusClass = (s) => `badge-status-${s}`;

export default function AgentComplaints() {
  const [complaints, setComplaints] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState({ status: '' });

  useEffect(() => {
    const params = new URLSearchParams();
    if (filter.status) params.set('status', filter.status);
    api.get(`/complaints/list?${params}`).then((r) => setComplaints(r.data.complaints || [])).catch(() => {}).finally(() => setLoading(false));
  }, [filter]);

  if (loading) return <p className="text-muted">Loading...</p>;

  return (
    <>
      <h1 className="mb-4">Assigned complaints</h1>
      <Card>
        <Card.Header className="d-flex justify-content-between align-items-center">
          <span className='text-white'>Complaints assigned to you</span>
          <Form.Select
            style={{ width: 'auto' }}
            value={filter.status}
            onChange={(e) => setFilter((f) => ({ ...f, status: e.target.value }))}
          >
            <option value="">All statuses</option>
            <option value="assigned">assigned</option>
            <option value="in_progress">in_progress</option>
            <option value="resolved">resolved</option>
            <option value="closed">closed</option>
          </Form.Select>
        </Card.Header>
        <Card.Body>
          {complaints.length === 0 ? (
            <p className="text-white mb-0">No complaints assigned to you.</p>
          ) : (
            <Table responsive>
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Title</th>
                  <th>User</th>
                  <th>Category</th>
                  <th>Status</th>
                  <th>Date</th>
                  <th></th>
                </tr>
              </thead>
              <tbody>
                {complaints.map((c) => (
                  <tr key={c._id}>
                    <td>{c.complaintId}</td>
                    <td>{c.title}</td>
                    <td>{c.user?.fullName}</td>
                    <td>{c.category}</td>
                    <td><Badge className={statusClass(c.status)}>{c.status}</Badge></td>
                    <td>{new Date(c.createdAt).toLocaleDateString()}</td>
                    <td>
                      <Button as={Link} to={`/complaint/${c._id}`} size="sm" variant="outline-primary">View & reply</Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </Table>
          )}
        </Card.Body>
      </Card>
    </>
  );
}
