
import { useEffect, useState } from "react";
import { Button, Col, Form, Modal, ModalBody, ModalFooter, ModalHeader, Table } from "react-bootstrap";
import { NumericFormat } from "react-number-format";
import { toast } from "react-toastify";
import { useForm } from "../hooks/useForm";
import { tenantService } from "../services/tenantService";
import { AddNewRepairs } from "./AddNewRepairs";
import { AddNewTenants } from "./AddNewTenant";

export function TenantTable({ propertyId, roomId }) {
    const [tenants, setTenants] = useState([]);
    const [loading, setLoading] = useState(false);

    const loadTenants = async () => {
        try {
            setLoading(true);

            const token = localStorage.getItem('token');
            const response = await fetch(`http://127.0.0.1:8000/api/tenants?room_id=${parseInt(roomId)}&is_due_details=0`,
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
                throw new Error(data.error || 'Failed to load tenants');
            }

            setTenants(data.data);
        } catch (err) {
            toast.error("Error: " + err);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        loadTenants()
    }, [roomId]);

    if (loading) return <p>Loading tenants...</p>;

    return (
        <>
            <Table striped bordered hover>
                <thead>
                    <tr>
                        <th>#</th>
                        <th>Name</th>
                        <th>NIK</th>
                        <th>Age</th>
                        {/* <th>Occupation</th> */}
                        {/* <th>Phone</th> */}
                        <th>Lease Period</th>
                        <th>S.Deposit</th>
                        <th>P.Info</th>
                        <th>Penalty</th>
                        <th>-</th>
                        <th>Rent</th>
                        <th>Repair</th>
                    </tr>
                </thead>
                {tenants.map((tenant, index) => (
                    <tbody>
                        <tr key={tenant.id}>
                            <td>{index + 1}</td>
                            <td>{tenant.name}</td>
                            <td>{tenant.nik}</td>
                            <td>{tenant.age}</td>
                            {/* <td>{tenant.occupation}</td> */}
                            {/* <td>{tenant.phone}</td> */}
                            <td>
                                {new Date(tenant.lease_start).toLocaleDateString()} - {new Date(tenant.lease_end).toLocaleDateString()}
                            </td>
                            <td>{new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR' }).format(tenant.security_deposit)}</td>
                            <td>{tenant.penalty_cause === null ? '-' : tenant.penalty_cause + "\nAmount : " + Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR' }).format(tenant.penalty_fee)}</td>
                            <td>
                                <AddNewPenalty tenant={tenant} onSubmit={loadTenants} />
                            </td>
                            <td>
                                <PenaltyPayment tenant={tenant} onSubmit={loadTenants} />
                            </td>
                            <td>
                                <RentPayment tenant={tenant} onSubmit={loadTenants} />
                            </td>
                            <td>
                                <AddNewRepairs tenant={tenant} onSubmit={loadTenants} />
                            </td>
                        </tr>

                    </tbody>
                ))
                }
            </Table>
            <AddNewTenants propertyId={propertyId} roomId={roomId} onSubmitNewTenant={loadTenants} />
        </>
    );
}

function AddNewPenalty({ tenant, onSubmit }) {
    const [loading, setLoading] = useState(false);
    const [modal, setModal] = useState(false);
    const [paymentAmount, setPaymentAmount] = useState();

    const toggle = () => setModal(!modal);

    const { values, handleChange, handleSubmit, reset } = useForm(
        {
            penalty_cause: tenant.penalty_cause != null ? tenant.penalty_cause : '',
            penalty_fee: tenant.penalty_fee != null ? tenant.penalty_fee : '',
        }, async () => {
            setLoading(true);
            try {
                const data = {
                    tenant_id: tenant.id,
                    penalty_cause: values.penalty_cause,
                    penalty_fee: paymentAmount,
                };

                await tenantService.penalty(data);

                toast.success("Penalty added");
                reset();
                onSubmit();
            } catch (err) {
                toast.error("Terjadi kesalahan " + err);
            } finally {
                setLoading(false);
            }
        });

    return (
        <div>
            <Button variant="success" onClick={toggle} >
                {tenant.penalty_fee === null ? "Add" : "Update"}
            </Button>
            <Modal show={modal} toggle={toggle}>
                <ModalHeader toggle={toggle}>Modal title</ModalHeader>
                <ModalBody>
                    Enter description and amount penalty for tenant

                    <div className="m-3">
                        <Form.Label>Cause</Form.Label>
                        <Form.Control
                            className="mb-1"
                            name="penalty_cause"
                            placeholder="Enter Penalty Cause"
                            value={values.penalty_cause}
                            onChange={handleChange}
                            required
                        />

                        <Col md={5}>
                            <Form.Label>Fee</Form.Label>
                            <NumericFormat
                                displayType="input"
                                prefix="Rp "
                                defaultValue={tenant.penalty_fee}
                                allowLeadingZeros thousandSeparator=","
                                value={paymentAmount}
                                onValueChange={(values, sourceInfo) => {
                                    setPaymentAmount(values.value);
                                }}></NumericFormat>
                        </Col>
                    </div>
                </ModalBody>
                <ModalFooter>
                    <Button onClick={toggle} disabled={loading} onClick={handleSubmit}>
                        {loading ? "Saving..." : "Submit"}
                    </Button>{' '}
                    <Button onClick={toggle} disabled={loading} >
                        Cancel
                    </Button>
                </ModalFooter>
            </Modal>
        </div>
    );
}


function PenaltyPayment({ tenant, onSubmit }) {
    const [loading, setLoading] = useState(false);
    const [modal, setModal] = useState(false);
    const [paymentAmount, setPaymentAmount] = useState();

    const toggle = () => setModal(!modal);

    const penalty = async () => {
        setLoading(true);
        try {
            const data = {
                room_id: tenant.room_id,
                tenant_id: tenant.id,
                payment_amount: parseInt(paymentAmount),
            };

            await tenantService.penalty(data);

            toast.success("Penalty paid");
            onSubmit();
        } catch (err) {
            toast.error("Terjadi kesalahan " + err);
        } finally {
            setLoading(false);
        }
    }

    return (
        <div>
            {tenant.penalty_fee === null ? <Button variant="secondary" >
                -
            </Button> : <Button variant="primary" onClick={toggle} >
                Pay
            </Button>}
            <Modal show={modal} toggle={toggle}>
                <ModalBody>
                    <div className="m-3">
                        <Form.Label>Amount</Form.Label>
                        <NumericFormat
                            displayType="input"
                            prefix="Rp "
                            defaultValue={tenant.penalty_fee}
                            allowLeadingZeros thousandSeparator=","
                            value={paymentAmount}
                            onValueChange={(values, sourceInfo) => {
                                setPaymentAmount(values.value);
                            }}
                        />
                    </div>
                </ModalBody>
                <ModalFooter>
                    <Button onClick={toggle} disabled={loading} onClick={penalty}>
                        {loading ? "Saving..." : "Submit"}
                    </Button>{' '}
                    <Button onClick={toggle} disabled={loading} >
                        Cancel
                    </Button>
                </ModalFooter>
            </Modal>
        </div>
    );
}

function RentPayment({ tenant, onSubmit }) {
    const [loading, setLoading] = useState(false);
    const [modal, setModal] = useState(false);
    const [paymentAmount, setPaymentAmount] = useState(0);

    const toggle = () => setModal(!modal);

    const pay = async () => {
        setLoading(true);
        try {
            const data = {
                room_id: tenant.room_id,
                tenant_id: tenant.id,
                payment_amount: parseInt(paymentAmount),
            };

            await tenantService.payment(data);

            toast.success("Rent paid");
            onSubmit();
        } catch (err) {
            toast.error("Terjadi kesalahan " + err);
        } finally {
            setLoading(false);
        }
    }

    return (
        <div>
            {
                tenant.due_payment === null ? <Button variant="secondary" >
                    -
                </Button> : tenant.can_publish_new_rent === false ?

                    <Button variant="primary" disabled >
                        Pay
                    </Button> :
                    <Button variant="primary" onClick={toggle} >
                        Pay
                    </Button>
            }
            <Modal show={modal} toggle={toggle}>
                <ModalBody>
                    <div className="m-3">
                        <Form.Label>Amount</Form.Label>
                        <NumericFormat
                            displayType="input"
                            prefix="Rp "
                            defaultValue={tenant.penalty_fee}
                            allowLeadingZeros thousandSeparator=","
                            value={paymentAmount}
                            onValueChange={(values, sourceInfo) => {
                                setPaymentAmount(values.value);
                            }}
                        />
                    </div>
                </ModalBody>
                <ModalFooter>
                    <Button onClick={toggle} disabled={loading} onClick={pay}>
                        {loading ? "Saving..." : "Submit"}
                    </Button>{' '}
                    <Button onClick={toggle} disabled={loading} >
                        Cancel
                    </Button>
                </ModalFooter>
            </Modal>
        </div>
    );
}