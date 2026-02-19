import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Card, Table, Badge, Button } from 'react-bootstrap';
import api from '../api/axios';

const statusClass = (s) => `badge-status-${s}`;

export default function MyComplaints() {
  const [complaints, setComplaints] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get('/complaints/my').then((r) => setComplaints(r.data)).catch(() => {}).finally(() => setLoading(false));
  }, []);

  if (loading) return <p className="text-white">Loading...</p>;

  return (
    <>
      <h1 className="mb-4">My complaints</h1>
      <Card>
        <Card.Body>
          {complaints.length === 0 ? (
            <p className="mb-0 text-white">You have not submitted any complaints yet.</p>
          ) : (
            <Table responsive>
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Title</th>
                  <th>Category</th>
                  <th>Status</th>
                  <th>Assigned to</th>
                  <th>Date</th>
                  <th></th>
                </tr>
              </thead>
              <tbody>
                {complaints.map((c) => (
                  <tr key={c._id}>
                    <td>{c.complaintId}</td>
                    <td>{c.title}</td>
                    <td>{c.category}</td>
                    <td><Badge className={statusClass(c.status)}>{c.status}</Badge></td>
                    <td>{c.assignedTo?.fullName || '—'}</td>
                    <td>{new Date(c.createdAt).toLocaleDateString()}</td>
                    <td>
                      <Button as={Link} to={`/complaint/${c._id}`} size="sm" variant="outline-primary">View</Button>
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
