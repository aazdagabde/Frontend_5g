import React from 'react';
import { Card, ListGroup, Badge } from 'react-bootstrap';
import { AiOutlineWarning, AiOutlineCheckCircle } from 'react-icons/ai';

const getSeverityVariant = (severity) => {
    if (!severity) return 'secondary';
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
                        {alerts.map((alert, index) => {
                            // 1. ASTUCE : On récupère les valeurs, qu'elles soient en snake_case ou camelCase
                            const name = alert.nfName || alert.nf_name || 'Inconnu';
                            const type = alert.alertType || alert.alert_type || alert.eventType || 'Alerte';
                            const severity = alert.severity || 'CRITICAL'; // Force CRITICAL si manquant

                            return (
                                <ListGroup.Item 
                                    key={alert.id || index} 
                                    className={`d-flex justify-content-between align-items-start list-group-item-${getSeverityVariant(severity)}`}
                                >
                                    <div className="me-auto">
                                        <div className="fw-bold">
                                            {type} sur {name.toUpperCase()}
                                        </div>
                                        <small className="text-muted">
                                            {alert.timestamp ? new Date(alert.timestamp).toLocaleTimeString() : '--:--'}
                                        </small>
                                    </div>
                                    <Badge bg={getSeverityVariant(severity)} pill>
                                        {severity}
                                    </Badge>
                                </ListGroup.Item>
                            );
                        })}
                    </ListGroup>
                )}
            </Card.Body>
        </Card>
    );
};

export default AlertsBoard;