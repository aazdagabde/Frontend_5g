import React from 'react';
import { Card } from 'react-bootstrap';
import { FaNetworkWired } from 'react-icons/fa';

const NetworkMap = () => {
    return (
        <Card className="shadow-sm h-100">
            <Card.Header className="bg-light text-dark fw-bold">
                <FaNetworkWired className="me-2" /> Carte du Cœur 5G (free5GC)
            </Card.Header>
            <Card.Body className="text-center" style={{ minHeight: '150px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#f8f9fa' }}>
                <p className="text-muted">
                    Diagramme interactif (React Flow / D3.js) à implémenter au Sprint 3.
                    <br/>**Placeholder de l'architecture réseau.**
                </p>
            </Card.Body>
        </Card>
    );
};

export default NetworkMap;