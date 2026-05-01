import { useEffect, useState } from "react";
import { toast } from "react-toastify";


export function RoomsPage() {
    const [rooms, setRooms] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        loadRooms()
    }, [])

    const loadRooms = async () => {
        try {
            setLoading(true);
            setRooms([]);

            const token = localStorage.getItem('token');
            const response = await fetch('http://127.0.0.1:8000/api/rooms',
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
            setRooms(data.data);
        } catch (err) {
            toast.error("Terjadi kesalahan " + err);
        } finally {
            setLoading(false);
        }
    }

    return (loading ? <p>'Loading...'</p> :
        <table className="table table-striped">
            <thead className="thead-dark">
                <tr>
                    <th scope="col">#</th>
                    <th scope="col">Name</th>
                    <th scope="col">Address</th>
                    <th scope="col">Rooms</th>
                    <th scope="col">Empty Rooms</th>
                    <th scope="col">Detail</th>
                </tr>
            </thead>
            {rooms.map((e) =>
                <tbody>
                    <tr>
                        <th scope="row">{e.id}</th>
                        <td>{e.name}</td>
                        <td>{e.address}</td>
                        <td>{e.total_rooms}</td>
                        <td>{e.total_empty_rooms}</td>
                        <td>Link</td>
                    </tr>
                </tbody>
            )}
        </table>

    );
}
