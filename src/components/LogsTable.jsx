import React from 'react';
import { Table, Badge, Card } from 'react-bootstrap';
import { VscTerminal } from "react-icons/vsc";

const LogsTable = ({ logs }) => {
    return (
        <Card className="shadow-sm h-100">
            <Card.Header className="d-flex align-items-center">
                <VscTerminal className="me-2 text-primary" />
                <span>System Event Logs</span>
            </Card.Header>
            <Card.Body className="p-0">
                <div style={{ maxHeight: '400px', overflowY: 'auto' }}>
                    {/* Ajout de variant="dark" bien que le CSS surcharge tout */}
                    <Table hover responsive className="mb-0 text-nowrap align-middle">
                        <thead className="sticky-top" style={{zIndex: 2, backgroundColor: '#0d1522'}}>
                            <tr>
                                <th style={{width: '150px'}}>TIMESTAMP</th>
                                <th style={{width: '100px'}}>LEVEL</th>
                                <th style={{width: '150px'}}>SOURCE</th>
                                <th>MESSAGE PAYLOAD</th>
                            </tr>
                        </thead>
                        <tbody style={{ fontFamily: 'JetBrains Mono', fontSize: '0.85rem' }}>
                            {logs.length === 0 ? (
                                <tr>
                                    <td colSpan="4" className="text-center py-5 text-muted">
                                        Waiting for incoming data streams...
                                    </td>
                                </tr>
                            ) : (
                                [...logs].reverse().map((log, index) => (
                                    <tr key={index}>
                                        <td className="text-muted">
                                            {new Date(log.timestamp).toLocaleTimeString()}
                                        </td>
                                        <td>
                                            <Badge bg={log.level === 'ERROR' ? 'danger' : log.level === 'WARN' ? 'warning' : 'success'} 
                                                   style={{width: '60px'}}>
                                                {log.level || 'INFO'}
                                            </Badge>
                                        </td>
                                        <td className="text-info fw-bold">
                                            {log.nfName || 'CORE'}
                                        </td>
                                        {/* Force white color pour le message */}
                                        <td className="text-white" style={{ whiteSpace: 'normal', opacity: 0.9 }}>
                                            {log.message}
                                        </td>
                                    </tr>
                                ))
                            )}
                        </tbody>
                    </Table>
                </div>
            </Card.Body>
        </Card>
    );
};

export default LogsTable;