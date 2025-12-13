import React from 'react';
import { Card, ListGroup, Badge } from 'react-bootstrap';
import { AiOutlineWarning, AiFillSafetyCertificate } from 'react-icons/ai';
import { FiActivity } from "react-icons/fi";

const getSeverityStyles = (severity) => {
    if (!severity) return { bg: 'secondary', label: 'UNKNOWN' };
    switch (severity.toUpperCase()) {
        case 'CRITICAL': return { bg: 'danger', label: 'CRITICAL' };
        case 'HIGH': return { bg: 'warning', label: 'HIGH' };
        case 'MEDIUM': return { bg: 'info', label: 'MEDIUM' };
        default: return { bg: 'secondary', label: 'LOW' };
    }
};

const AlertsBoard = ({ alerts }) => {
    return (
        <Card className="h-100 border-0 shadow-sm">
            <Card.Header className="d-flex justify-content-between align-items-center">
                <span><AiOutlineWarning className="me-2 mb-1" /> Active Threats</span>
                <Badge bg="dark" className="text-danger border border-danger">{alerts.length} DETECTED</Badge>
            </Card.Header>
            <Card.Body className="p-0" style={{ height: '350px', overflowY: 'auto' }}>
                {alerts.length === 0 ? (
                    <div className="d-flex flex-column align-items-center justify-content-center h-100 text-muted">
                        <AiFillSafetyCertificate size={50} className="mb-3 text-success opacity-50"/>
                        <p style={{ fontFamily: 'JetBrains Mono' }}>SYSTEM SECURE</p>
                    </div>
                ) : (
                    <ListGroup variant="flush">
                        {alerts.map((alert, index) => {
                            // --- CORRECTION MAJEURE ICI ---
                            // On vérifie snake_case (backend standard) et camelCase (JS standard)
                            const name = alert.nfName || alert.nf_name || alert.target || 'System';
                            const type = alert.alertType || alert.alert_type || alert.type || 'Security Incident';
                            const severityInfo = getSeverityStyles(alert.severity);

                            return (
                                <ListGroup.Item 
                                    key={index} 
                                    className="d-flex justify-content-between align-items-center bg-transparent border-bottom border-dark py-3 px-4"
                                    style={{ borderBottomColor: 'rgba(255,255,255,0.05)' }}
                                >
                                    <div className="d-flex align-items-center">
                                        <div className={`me-3 rounded-circle bg-${severityInfo.bg} bg-opacity-10 p-2 d-flex`}>
                                            <FiActivity className={`text-${severityInfo.bg}`} size={18} />
                                        </div>
                                        <div>
                                            <div className="fw-bold text-white mb-1" style={{fontFamily: 'Rajdhani', fontSize: '1.1rem'}}>
                                                {type.toUpperCase()} {/* Affiche le type d'attaque (ex: SYN FLOOD) */}
                                            </div>
                                            <div className="text-muted small" style={{fontFamily: 'JetBrains Mono', fontSize: '0.75rem'}}>
                                                TARGET: <span className="text-info">{name.toUpperCase()}</span>
                                            </div>
                                        </div>
                                    </div>
                                    
                                    <div className="text-end">
                                        <Badge bg={severityInfo.bg} className="mb-1 d-block">
                                            {severityInfo.label}
                                        </Badge>
                                        <small className="text-muted" style={{fontSize: '0.7rem'}}>
                                            {alert.timestamp ? new Date(alert.timestamp).toLocaleTimeString() : 'NOW'}
                                        </small>
                                    </div>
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