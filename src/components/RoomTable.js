import { useEffect, useState } from "react";
import { Table } from "react-bootstrap";
import { toast } from "react-toastify";
import { AddNewRoom } from "./AddNewRoom";
import { RepairRequestTable } from "./RepairRequest";
import { TenantTable } from "./TenantTable";

export function RoomTable({ propertyId, onSubmitNewRoom }) {
    const [rooms, setRooms] = useState([]);
    const [loading, setLoading] = useState(false);
    const [expandedTenant, setExpandedTenant] = useState(null);
    const [expandedRepair, setExpandedRepair] = useState(null);

    useEffect(() => {
        loadRooms()
    }, [])

    const toggleTenants = (roomId) => {
        if (expandedTenant === roomId) {
            setExpandedTenant(null);
        } else {
            setExpandedTenant(roomId);
        }
    };

    const toggleRepairs = (roomId) => {
        if (expandedRepair === roomId) {
            setExpandedRepair(null);
        } else {
            setExpandedRepair(roomId);
        }
    };

    const loadRooms = async () => {
        try {
            setLoading(true);
            setRooms([]);

            const token = localStorage.getItem('token');
            const response = await fetch(`http://127.0.0.1:8000/api/rooms/?property_id=${propertyId}`,
                {
                    method: 'GET',
                    credentials: 'include',
                    headers: {
                        'Authorization': `Bearer ${token}`,
                        'Accept': 'application/json',
                        'Content-Type': 'application/json',
                    },
                });

            const data = await response.json();
            if (!response.ok) {
                throw new Error(data.error || 'Get rooms failed');
            }
            // name, address, total_rooms, total_empty_rooms
            setRooms(data.data);
        } catch (err) {
            toast.error("Terjadi kesalahan " + err);
        } finally {
            setLoading(false);
        }
    }

    return (loading ? <p>'Loading...'</p> :
        <>
            <Table striped>
                <thead className="thead-dark">
                    <tr>
                        <th scope="col">#</th>
                        <th scope="col">Name</th>
                        <th scope="col">Price</th>
                        <th scope="col">Tenants</th>
                        <th scope="col">Total Income</th>
                        {/* <th scope="col">Lease End Date</th> */}
                        <th scope="col">Days ULE</th>
                    </tr>
                </thead>
                {rooms.map((room, index) =>
                    <tbody>
                        <tr>
                            <th scope="row">{room.id}</th>
                            <td>{room.room_name}</td>
                            <td>{room.rent_price.toLocaleString('id-ID', {
                                style: 'currency',
                                currency: 'IDR'
                            })}</td>
                            <td>{room.tenants_qty}</td>
                            <td>{room.total_rent_payment.toLocaleString('id-ID', {
                                style: 'currency',
                                currency: 'IDR'
                            })}</td>
                            <td>{room.days_until_lease_end}</td>
                            {
                                room.tenants_qty > 0 ?
                                    <td>
                                        <button
                                            className="btn btn-primary btn-sm"
                                            onClick={() => toggleTenants(room.id)}
                                        >
                                            {expandedTenant === room.id ? "Hide Tenants" : "Show Tenants"}
                                        </button>
                                    </td>
                                    :
                                    <td>
                                        <button
                                            className="btn btn-primary btn-sm disabled"
                                        >Empty</button>
                                    </td>
                            }
                            {/* {
                                <td>
                                    <button
                                        className="btn btn-primary btn-sm"
                                        onClick={() => toggleRepairs(room.id)}
                                    >
                                        {expandedRepair === room.id ? "Hide Repairs" : "Show Repairs"}
                                    </button>
                                </td>
                            } */}

                        </tr>
                        {expandedTenant === room.id && (
                            <tr>
                                <td colSpan={8}>
                                    <div className="mt-3">
                                        <h5 className="mb-3">Tenants for {room.room_name}</h5>
                                        <TenantTable propertyId={propertyId} roomId={room.id} />
                                    </div>
                                </td>
                            </tr>
                        )}
                        {expandedRepair === room.id && (
                            <tr>
                                <td colSpan={8}>
                                    <div className="mt-3">
                                        <h5>Repairs for {room.room_name}</h5>
                                        <RepairRequestTable roomId={room.id} />
                                    </div>
                                </td>
                            </tr>
                        )}

                    </tbody>
                )}
            </Table>
            <AddNewRoom propertyId={propertyId} onSubmitNewRoom={onSubmitNewRoom} />
        </>
    );
}

