import React from 'react';
import { Card, ListGroup, Badge } from 'react-bootstrap';
import { AiOutlineWarning, AiOutlineCheckCircle } from 'react-icons/ai';

const getSeverityVariant = (severity) => {
    switch (severity.toUpperCase()) {
        case 'CRITICAL': return 'danger';
        case 'HIGH': return 'warning';
        case 'MEDIUM': return 'info';
        default: return 'secondary';
    }
};

const AlertsBoard = ({ alerts }) => {
    return (
        <Card className="shadow-sm border-danger h-100">
            <Card.Header className="bg-danger text-white fw-bold">
                <AiOutlineWarning className="me-2" /> ALERTES DE SÉCURITÉ (Live)
            </Card.Header>
            <Card.Body style={{ height: '300px', overflowY: 'auto' }}>
                {alerts.length === 0 ? (
                    <div className="text-center text-muted p-4">
                        <AiOutlineCheckCircle size={30} className="mb-2"/>
                        <p>Aucune alerte critique en cours.</p>
                    </div>
                ) : (
                    <ListGroup variant="flush">
                        {/* L'ordre des alertes est inversé pour que les plus récentes soient en haut */}
                        {alerts.map((alert, index) => (
                            <ListGroup.Item 
                                key={alert.id || index} 
                                className={`d-flex justify-content-between align-items-start list-group-item-${getSeverityVariant(alert.severity)}`}
                            >
                                <div className="me-auto">
                                    <div className="fw-bold">{alert.alertType} sur {alert.nfName.toUpperCase()}</div>
                                    <small className="text-muted">{new Date(alert.timestamp).toLocaleTimeString()}</small>
                                </div>
                                <Badge bg={getSeverityVariant(alert.severity)} pill>
                                    {alert.severity}
                                </Badge>
                            </ListGroup.Item>
                        ))}
                    </ListGroup>
                )}
            </Card.Body>
        </Card>
    );
};

export default AlertsBoard;