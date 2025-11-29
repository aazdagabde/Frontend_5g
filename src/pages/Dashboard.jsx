import React, { useState, useEffect, useCallback } from 'react';
import { Container, Row, Col, Card, Badge } from 'react-bootstrap';
import LogsTable from '../components/LogsTable';
import AlertsBoard from '../components/AlertsBoard';
import NetworkMap from '../components/NetworkMap';
import ChartComponent from '../components/Charts'; // <--- NOUVEAU
import { fetchAllLogs } from '../services/logService';
import { connectWebSocket, disconnectWebSocket } from '../services/websocket';
import { AiOutlineDashboard } from 'react-icons/ai';

const Dashboard = () => {
    const [logs, setLogs] = useState([]);
    const [alerts, setAlerts] = useState([]);
    const [status, setStatus] = useState('Chargement...');
    const [metrics, setMetrics] = useState({ nfCounts: {}, severityCounts: { CRITICAL: 0, HIGH: 0, MEDIUM: 0, LOW: 0 } }); // <--- NOUVEL ÉTAT

    // --- LOGIQUE D'AGRÉGATION DE DONNÉES ---
    const updateMetrics = useCallback((currentLogs, currentAlerts) => {
        const nfCounts = {};
        const severityCounts = { CRITICAL: 0, HIGH: 0, MEDIUM: 0, LOW: 0 };
        
        // Comptage des logs par NF
        currentLogs.forEach(log => {
            const nfName = log.nfName.toUpperCase();
            nfCounts[nfName] = (nfCounts[nfName] || 0) + 1;
        });

        // Comptage des alertes par Sévérité
        currentAlerts.forEach(alert => {
            const severity = alert.severity.toUpperCase();
            severityCounts[severity] = (severityCounts[severity] || 0) + 1;
        });

        setMetrics({ nfCounts, severityCounts });
    }, []);
    // ----------------------------------------

    // Fonction de rappel pour recevoir les nouveaux logs via WebSocket
    const handleLogReceived = useCallback((newLog) => {
        setLogs(prevLogs => {
            const updatedLogs = [...prevLogs, newLog];
            // Mise à jour des métriques dès qu'un nouveau log arrive
            updateMetrics(updatedLogs, alerts); 
            return updatedLogs;
        });
    }, [alerts, updateMetrics]);

    // Fonction de rappel pour recevoir les nouvelles alertes via WebSocket
    const handleAlertReceived = useCallback((newAlert) => {
        setAlerts(prevAlerts => {
            const updatedAlerts = [newAlert, ...prevLogs]; // Ajout en tête de liste
            // Mise à jour des métriques
            updateMetrics(logs, updatedAlerts);
            return updatedAlerts;
        });
    }, [logs, updateMetrics]);

    // Initialisation des données et du WebSocket
    useEffect(() => {
        const loadInitialData = async () => {
            try {
                const initialLogs = await fetchAllLogs();
                setLogs(initialLogs);
                
                // Filtrer les alertes initiales
                const initialAlerts = initialLogs.filter(log => log.isAlert).reverse();
                setAlerts(initialAlerts);
                
                // Calcul initial des métriques
                updateMetrics(initialLogs, initialAlerts); 
                
                setStatus('Connecté');
            } catch (error) {
                setStatus('Erreur API');
            }
        };

        loadInitialData();
        connectWebSocket(handleLogReceived, handleAlertReceived);

        return () => {
            disconnectWebSocket();
        };
    }, [handleLogReceived, handleAlertReceived, updateMetrics]);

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
            
            {/* GRAPHIQUES (NOUVEAU) */}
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