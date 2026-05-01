import { useState } from "react";
import { Button, Card, Form, Spinner } from "react-bootstrap";
import { toast } from "react-toastify";
import { useForm } from "../hooks/useForm";
import { tenantService } from "../services/tenantService";

export function AddNewTenants({
    propertyId,
    roomId,
    onSubmitNewTenant
}) {
    const [adding, setAdding] = useState(false);
    const [loading, setLoading] = useState(false);

    //// {
    //     "property_id" : 1,
    //     "room_id": 2,
    //     "name": "Ghifari",
    //     "nik": "3275041803980016",
    //     "dob": "1998-03-18 00:00:00",
    //     "occupation": "Employee",
    //     "address": "Jakarta",
    //     "phone": "081385367083",
    //     "lease_start": "2026-04-01 00:00:00",
    //     "lease_end": "2026-04-30 00:00:00",
    //     "security_deposit": 250000
    //// }

    const { values, handleChange, handleSubmit, reset } = useForm(
        {
            name: '',
            nik: '',
            dob: '',
            occupation: '',
            address: '',
            phone: '',
            lease_start: '',
            lease_end: '',
            security_deposit: ''
        }, async () => {
            setLoading(true);
            try {
                const tenantData = {
                    property_id: propertyId,
                    room_id: roomId,
                    name: values.name,
                    nik: values.nik,
                    dob: values.dob,
                    occupation: values.occupation,
                    address: values.address,
                    phone: values.phone,
                    lease_start: values.lease_start,
                    lease_end: values.lease_end,
                    security_deposit: values.security_deposit
                };

                await tenantService.createTenant(tenantData);

                toast.success("Tenant added");
                reset();
                setAdding(false);
                onSubmitNewTenant?.();
            } catch (err) {
                toast.error("Terjadi kesalahan " + err);
            } finally {
                setLoading(false);
            }
        });

    return (!adding ? <Button variant="success" onClick={() => setAdding(!adding)}>
        Add new tenant
    </Button> :
        loading ? <Spinner /> :
            <>
                <Card className="m-2">
                    <div className="m-3">
                        <h5 className="d-flex justify-content-center mt-2" >New Tenant Form</h5>
                        <Form.Label>Name</Form.Label>
                        <Form.Control
                            className="mb-1"
                            name="name"
                            placeholder="Enter tenant name"
                            value={values.name}
                            onChange={handleChange}
                            required
                        />

                        <Form.Label>NIK</Form.Label>
                        <Form.Control
                            className="mb-1"
                            name="nik"
                            placeholder="Enter NIK number"
                            value={values.nik}
                            onChange={handleChange}
                            required
                        />

                        <Form.Label>Date of Birth</Form.Label>
                        <Form.Control
                            className="mb-1"
                            name="dob"
                            type="date"
                            value={values.dob}
                            onChange={handleChange}
                            required
                        />

                        <Form.Label>Occupation</Form.Label>
                        <Form.Control
                            className="mb-1"
                            name="occupation"
                            placeholder="Enter occupation"
                            value={values.occupation}
                            onChange={handleChange}
                            required
                        />

                        <Form.Label>Address</Form.Label>
                        <Form.Control
                            className="mb-1"
                            name="address"
                            placeholder="Enter address"
                            value={values.address}
                            onChange={handleChange}
                            required
                        />

                        <Form.Label>Phone</Form.Label>
                        <Form.Control
                            className="mb-1"
                            name="phone"
                            placeholder="Enter phone number"
                            value={values.phone}
                            onChange={handleChange}
                            required
                        />

                        <Form.Label>Lease Start Date</Form.Label>
                        <Form.Control
                            className="mb-1"
                            name="lease_start"
                            type="date"
                            value={values.lease_start}
                            onChange={handleChange}
                            required
                        />

                        <Form.Label>Lease End Date</Form.Label>
                        <Form.Control
                            className="mb-1"
                            name="lease_end"
                            type="date"
                            value={values.lease_end}
                            onChange={handleChange}
                            required
                        />

                        <Form.Label>Security Deposit</Form.Label>
                        <Form.Control
                            className="mb-1"
                            name="security_deposit"
                            type="number"
                            placeholder="Enter security deposit amount"
                            value={values.security_deposit}
                            onChange={handleChange}
                            required
                        />

                        <div className="d-flex gap-2 mt-3">
                            <Button type="submit" variant="primary" disabled={loading} onClick={handleSubmit}>
                                {loading ? "Saving..." : "Submit"}
                            </Button>
                            <Button variant="danger" onClick={() => setAdding(false)}>
                                Cancel
                            </Button>
                        </div>
                    </div>

                </Card>
            </>
    )
}


