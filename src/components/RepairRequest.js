import { useEffect, useState } from "react";
import { Table } from "react-bootstrap";
import { toast } from "react-toastify";

export function RepairRequestTable({ roomId }) {
    const [repairRequest, setRepairRequest] = useState([]);
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        loadRepairRequest();
    }, [roomId]);


    const loadRepairRequest = async () => {
        try {
            setLoading(true);

            const token = localStorage.getItem('token');
            const response = await fetch(`http://127.0.0.1:8000/api/repair_request?room_id=${parseInt(roomId)}`,
                {
                    method: 'GET',
                    headers: {
                        'Authorization': `Bearer ${token}`,
                        'Accept': 'application/json',
                        'Content-Type': 'application/json',
                    },
                });

            const data = await response.json();
            if (!response.ok) {
                throw new Error(data.error || 'Failed to load repairs');
            }

            setRepairRequest(data.data);
        } catch (err) {
            toast.error("Error: " + err);
        } finally {
            setLoading(false);
        }
    };


    if (loading) return <p>Loading repairs...</p>;

    return (
        <Table bordered striped hover>
            <thead>
                <tr>
                    <th>#</th>
                    <th>Total Payment Amount</th>
                    <th>Request By</th>
                    <th>Notes</th>
                    <th>Repair Done Date</th>
                    <th>Action</th>
                </tr>
            </thead>
            <tbody>
                {repairRequest.map((request, index) => (
                    <tr>
                        <td>{index + 1}</td>
                        <td>{new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR' }).format(request.total_payment_amount)}</td>
                        <td>{request.repair_request_by || '-'}</td>
                        <td>{request.notes || '-'}</td>
                        <td>{request.repair_done_date ? new Date(request.repair_done_date).toLocaleDateString() : '-'}</td>
                        <td>
                            <button
                                className="btn btn-info btn-sm"

                            >
                                View Details
                            </button>
                        </td>
                    </tr>
                ))}
            </tbody>
        </Table>
    );
}

