import React, { useState, useEffect, useMemo } from 'react';
import { Container, Row, Col, Card, Badge } from 'react-bootstrap';
import LogsTable from '../components/LogsTable';
import AlertsBoard from '../components/AlertsBoard';
import NetworkMap from '../components/NetworkMap';
import ChartComponent from '../components/Charts';
import { fetchAllLogs } from '../services/logService';
import { connectWebSocket, disconnectWebSocket } from '../services/websocket';
import { AiOutlineDashboard } from 'react-icons/ai';

const Dashboard = () => {
    const [logs, setLogs] = useState([]);
    const [alerts, setAlerts] = useState([]);
    const [status, setStatus] = useState('Chargement...');

    // --- CORRECTION : Calcul des métriques avec useMemo ---
    // Au lieu de calculer les métriques dans le state (ce qui est lourd et source d'erreurs),
    // on les calcule à la volée quand les logs/alertes changent.
    const metrics = useMemo(() => {
        const nfCounts = {};
        const severityCounts = { CRITICAL: 0, HIGH: 0, MEDIUM: 0, LOW: 0 };

        logs.forEach(log => {
            const nfName = log.nfName ? log.nfName.toUpperCase() : 'UNKNOWN';
            nfCounts[nfName] = (nfCounts[nfName] || 0) + 1;
        });

        alerts.forEach(alert => {
            const severity = alert.severity ? alert.severity.toUpperCase() : 'LOW';
            if (severityCounts[severity] !== undefined) {
                severityCounts[severity]++;
            }
        });

        return { nfCounts, severityCounts };
    }, [logs, alerts]);

    // Initialisation
    useEffect(() => {
        const loadInitialData = async () => {
            try {
                const initialLogs = await fetchAllLogs();
                // S'assurer que c'est un tableau
                const safeLogs = Array.isArray(initialLogs) ? initialLogs : [];
                setLogs(safeLogs);

                // Filtrer les alertes initiales
                const initialAlerts = safeLogs.filter(log => log.isAlert).reverse();
                setAlerts(initialAlerts);

                setStatus('Connecté');
            } catch (error) {
                console.error(error);
                setStatus('Erreur API');
            }
        };

        loadInitialData();

        // Callbacks WebSocket simplifiés
        const handleLogReceived = (newLog) => {
            setLogs(prevLogs => [...prevLogs, newLog]);
        };

        const handleAlertReceived = (newAlert) => {
            setAlerts(prevAlerts => [newAlert, ...prevAlerts]);
        };

        // Connexion WebSocket
        connectWebSocket(handleLogReceived, handleAlertReceived);

        return () => {
            disconnectWebSocket();
        };
    }, []); // Le tableau vide [] assure que cela ne s'exécute qu'une seule fois au montage

    return (
        <Container fluid>
            <h1 className="my-4 text-center">
                <AiOutlineDashboard className="me-2" /> 5G IDS Dashboard
            </h1>
            <Row className="mb-4">
                {/* Panel de Statut */}
                <Col lg={4} className="mb-4">
                    <Card className="shadow-sm h-100 border-info">
                        <Card.Header className="bg-info text-white fw-bold">Statut du SIEM</Card.Header>
                        <Card.Body>
                            <p>Backend Status: <Badge bg={status === 'Connecté' ? 'success' : 'danger'}>{status}</Badge></p>
                            <p>Logs Totaux: <strong>{logs.length}</strong></p>
                            <p>Alertes Critiques: <strong>{metrics.severityCounts.CRITICAL || 0}</strong></p>
                        </Card.Body>
                    </Card>
                </Col>

                {/* Tableau des Alertes LIVE */}
                <Col lg={8} className="mb-4">
                    <AlertsBoard alerts={alerts} />
                </Col>
            </Row>

            {/* GRAPHIQUES */}
            <ChartComponent data={metrics} />

            {/* Carte du Réseau (NetworkMap) */}
            <Row className="mb-4">
                <Col md={12}>
                    <NetworkMap />
                </Col>
            </Row>

            {/* Tableau des Logs LIVE */}
            <Row>
                <Col md={12}>
                    <LogsTable logs={logs} />
                </Col>
            </Row>
        </Container>
    );
};

export default Dashboard;