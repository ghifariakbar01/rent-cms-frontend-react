import { useState } from "react";
import { Button, Card, Form, Spinner } from "react-bootstrap";
import { toast } from "react-toastify";
import { useForm } from "../hooks/useForm";
import { roomService } from "../services/roomService";

export function AddNewRoom({
    propertyId,
    onSubmitNewRoom
}) {
    const [adding, setAdding] = useState(false);
    const [loading, setLoading] = useState(false);

    const { values, handleChange, handleSubmit, reset } = useForm(
        { roomName: '', roomPrice: '', date: '' }, async () => {
            setLoading(true);
            try {
                const roomData = {
                    property_id: propertyId,  // Use the prop value
                    room_name: values.roomName,      // Use state value
                    rent_price: values.roomPrice,    // Use state value
                    rent_due: values.date,
                };

                await roomService.createRoom(roomData);

                toast.success("Room added");
                reset();
                setAdding(false);
                onSubmitNewRoom?.();
            } catch (err) {
                toast.error("Terjadi kesalahan " + err);
            } finally {
                setLoading(false);
            }
        });

    return (!adding ? <Button variant="success" onClick={() => setAdding(!adding)}>
        Add new room
    </Button> :
        loading ? <Spinner /> :
            <>
                <Card className="m-2">
                    <h5 className="d-flex justify-content-center mt-2" >Add new room</h5>
                    <Form className="m-4" onSubmit={handleSubmit}>
                        <Form.Label>Room Name</Form.Label>
                        <Form.Control
                            className="mb-1"
                            name="roomName"
                            placeholder="Enter room name"
                            value={values.roomName}
                            onChange={handleChange}
                            required
                        />
                        <Form.Label>Rent Price</Form.Label>
                        <Form.Control
                            className="mb-1"
                            name="roomPrice"
                            type="number"
                            placeholder="Enter room price"
                            value={values.roomPrice}
                            onChange={handleChange}
                            required
                        />
                        <Form.Label>Rent Due Date</Form.Label>
                        <Form.Control
                            className="mb-1"
                            name="date"
                            type="date"
                            value={values.date}
                            onChange={handleChange}
                        />
                    </Form>

                    <div className="d-flex mx-4 mb-4">
                        <Button className="primary" onClick={handleSubmit} variant="success">Submit</Button>
                        <Button variant="danger" onClick={() => setAdding(false)}>Close</Button>
                    </div>
                </Card>
            </>
    )
}


