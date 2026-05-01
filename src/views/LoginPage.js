import { useEffect, useState } from "react";
import { Card, Container, Form } from "react-bootstrap";
import Button from 'react-bootstrap/Button';
import { toast } from "react-toastify";
import { useUser } from "../contexts/UserContext";

export function LoginPage() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const { login, loading, error } = useUser();

    const handleSubmit = async (e) => {
        e.preventDefault();
        await login(email, password);
    }

    useEffect(() => {
        if (error)
            toast.error(error)
    }, [error]);



    return (
        <Container className="d-flex flex-column justify-content-center align-items-center"
            style={{ minHeight: '100dvh' }}
        >
            <h1 className="font-weight-bold">Rent CMS Frontend</h1>
            <Card className="p-3">
                <Form onSubmit={handleSubmit}>
                    <Form.Group className="mb-3" controlId="formBasicEmail">
                        <Form.Label>Email address</Form.Label>
                        <Form.Control
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            type="email"
                            placeholder="Enter email" />
                    </Form.Group>

                    <Form.Group className="mb-3" controlId="formBasicPassword">
                        <Form.Label>Password</Form.Label>
                        <Form.Control
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            type="password"
                            placeholder="Password" />
                    </Form.Group>

                    <Button variant="primary" type="submit" disabled={loading}>
                        {loading ? "Logging in..." : "Submit"}
                    </Button>
                </Form>
            </Card>
        </Container>
    )
}