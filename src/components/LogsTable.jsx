import React from 'react';
import { Table, Badge, Card } from 'react-bootstrap';

const LogsTable = ({ logs }) => {
    return (
        <Card className="shadow-sm mt-4">
            <Card.Header className="bg-dark text-white fw-bold">
                Derniers Logs Reçus
            </Card.Header>
            <Card.Body p-0 style={{ maxHeight: '400px', overflowY: 'auto' }}>
                <Table striped bordered hover responsive className="mb-0">
                    <thead className="table-light sticky-top">
                        <tr>
                            <th>Timestamp</th>
                            <th>Niveau</th>
                            <th>Service (NF)</th>
                            <th>Message</th>
                        </tr>
                    </thead>
                    <tbody>
                        {logs.length === 0 ? (
                            <tr>
                                <td colSpan="4" className="text-center">En attente de logs...</td>
                            </tr>
                        ) : (
                            // On inverse pour voir les plus récents en premier
                            [...logs].reverse().map((log, index) => (
                                <tr key={index}>
                                    <td>{new Date(log.timestamp).toLocaleTimeString()}</td>
                                    <td>
                                        <Badge bg={log.level === 'ERROR' ? 'danger' : log.level === 'WARN' ? 'warning' : 'success'}>
                                            {log.level}
                                        </Badge>
                                    </td>
                                    <td>{log.nfName}</td>
                                    <td style={{ wordBreak: 'break-word' }}>{log.message}</td>
                                </tr>
                            ))
                        )}
                    </tbody>
                </Table>
            </Card.Body>
        </Card>
    );
};

export default LogsTable;