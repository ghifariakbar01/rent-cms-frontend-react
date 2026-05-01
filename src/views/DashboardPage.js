import { useEffect, useState } from "react";
import { toast } from "react-toastify";
import { RoomTable } from "../components/RoomTable";


export function DashboardPage() {
    const [properties, setProperties] = useState(null);
    const [loading, setLoading] = useState(true);
    const [expandedProperty, setExpandedProperty] = useState(null);

    useEffect(() => {
        loadProperties()
    }, [])

    const loadProperties = async () => {
        try {
            setLoading(true);
            setProperties([]);

            const token = localStorage.getItem('token');
            const response = await fetch('http://127.0.0.1:8000/api/properties',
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
                throw new Error(data.error || 'Get user failed');
            }
            // name, address, total_rooms, total_empty_rooms
            setProperties(data.data);
        } catch (err) {
            toast.error("Terjadi kesalahan " + err);
        } finally {
            setLoading(false);
        }
    }

    const toggleRooms = (propertyId) => {
        if (expandedProperty === propertyId) {
            setExpandedProperty(null); // Close if already open
        } else {
            setExpandedProperty(propertyId); // Open the clicked property
        }
    };

    return (loading ? <p>'Loading...'</p> :
        <table className="table table-striped">
            <thead className="thead-dark">
                <tr>
                    <th scope="col">#</th>
                    <th scope="col">Name</th>
                    <th scope="col">Address</th>
                    <th scope="col">Rooms</th>
                    <th scope="col">Empty Rooms</th>
                    <th scope="col">Total Income</th>
                    <th scope="col">Detail</th>
                </tr>
            </thead>
            {properties.map((e) =>
                <tbody>
                    <tr>
                        <th scope="row">{e.id}</th>
                        <td>{e.name}</td>
                        <td>{e.address}</td>
                        <td>{e.total_rooms}</td>
                        <td>{e.total_empty_rooms}</td>
                        <td><td>{new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR' }).format(e.total_rent_payment)}</td></td>
                        <td>
                            <button
                                className="btn btn-primary btn-sm"
                                onClick={() => toggleRooms(e.id)}
                            >
                                {expandedProperty === e.id ? "Hide Rooms" : "Show Rooms"}
                            </button>
                        </td>
                    </tr>
                    {expandedProperty === e.id && (
                        <tr>
                            <td colSpan={8}>
                                <div className="mt-3">
                                    <h5>Rooms for {e.name}</h5>
                                    <RoomTable propertyId={e.id} onSubmitNewRoom={loadProperties} />
                                </div>
                            </td>
                        </tr>
                    )}
                </tbody>
            )}
        </table>

    );
}




