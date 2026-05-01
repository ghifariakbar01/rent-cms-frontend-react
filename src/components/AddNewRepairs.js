import { useEffect, useState } from "react";
import { Button, Card, Dropdown, Form, Spinner } from "react-bootstrap";
import { NumericFormat } from "react-number-format";
import { toast } from "react-toastify";
import { useForm } from "../hooks/useForm";
import { repairService } from "../services/repairService";

export function AddNewRepairs({
    tenant: tenant,
    onSubmitNewTenant: onSubmit
}) {
    const [adding, setAdding] = useState(false);
    const [loading, setLoading] = useState(false);

    //  // {
    //    //     "room_id": 1,
    //    //     "tenant_id": 1,
    //    //     "repair_master_id": 1,
    //    //     "notes": "tv rusak karena jatuh",
    //    //     "extra_payment_amount": 250000
    //    // }

    const { values, handleChange, handleSubmit, reset } = useForm(
        {
            repair_master_id: '',
            notes: '',
            extra_payment_amount: ''
        }, async () => {
            setLoading(true);
            try {
                const body = {
                    room_id: tenant.room_id,
                    tenant_id: tenant.id,
                    repair_master_id: values.repair_master_id,
                    notes: values.notes,
                    extra_payment_amount: values.extra_payment_amount
                };

                console.log(body);
                await repairService.createRepair(body);

                toast.success("Repair added");
                reset();
                setAdding(false);
                onSubmit?.();
            } catch (err) {
                toast.error("Terjadi kesalahan " + err);
            } finally {
                setLoading(false);
            }
        });

    return (!adding ? <Button variant="success" onClick={() => setAdding(!adding)}>
        Add
    </Button> :
        loading ? <Spinner /> :
            <>
                <Card className="m-2">
                    <div className="m-3">
                        <h5 className="d-flex justify-content-center mt-2" >New Repair Request</h5>
                        <Form.Label>Notes</Form.Label>
                        <Form.Control
                            className="mb-2"
                            name="notes"
                            placeholder="Enter repair cause"
                            value={values.notes}
                            onChange={handleChange}
                            required
                        />

                        <Form.Label>Extra Amount</Form.Label>
                        <NumericFormat
                            className="mb-2"
                            displayType="input"
                            prefix="Rp "
                            // defaultValue={tenant.penalty_fee}
                            allowLeadingZeros thousandSeparator=","
                            value={values.extra_payment_amount}
                            onValueChange={(values, sourceInfo) => {
                                handleChange(values.value);
                            }}></NumericFormat>

                        <Form.Label>Category</Form.Label>
                        <RepairMasterDropdown className="mb-2"></RepairMasterDropdown>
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



function RepairMasterDropdown({ onSelected }) {
    const [repair, setRepair] = useState();
    const [loading, setLoading] = useState(true);

    const loadMasters = async () => {
        const data = await repairService.getRepairMaster()
        console.log(data)
        setRepair(data.data);

        setLoading(false);
    };


    const [selectedValue, setSelectedValue] = useState(1);
    const [selectedRepair, setSelectedRepair] = useState(null);


    const handleSelect = (eventKey) => {
        setSelectedValue(eventKey);
        const found = repair.find(e => e.id === selectedValue);
        setSelectedRepair(found);
        onSelected(found.id);
    };

    useEffect(() => {
        loadMasters();
    }, []);

    return (
        loading ?
            <Spinner></Spinner> :
            <Dropdown onSelect={handleSelect} >
                <Dropdown.Toggle variant="success" id="dropdown-basic">
                    {selectedRepair?.name || "Select a repair"}
                </Dropdown.Toggle>

                <Dropdown.Menu>
                    {repair.map((e, index) => <
                        Dropdown.Item id={e.id} eventKey={e.id}>
                        {e.name}
                    </Dropdown.Item>)
                    }
                </Dropdown.Menu>
            </Dropdown>
    );
}