import React, { useState, useEffect, useMemo } from 'react';
import { Container, Row, Col, Card } from 'react-bootstrap';
import LogsTable from '../components/LogsTable';
import AlertsBoard from '../components/AlertsBoard';
import NetworkMap from '../components/NetworkMap';
import ChartComponent from '../components/Charts';
import GrafanaChart from '../components/GrafanaChart'; // <--- Composant Grafana
import { fetchAllLogs } from '../services/logService';
import { connectWebSocket, disconnectWebSocket } from '../services/websocket';

// Icons
import { BiRadar, BiPulse } from "react-icons/bi";
import { MdSecurity, MdOutlineGppGood } from "react-icons/md";

// Carte Statistique (Définie à l'extérieur pour la performance)
const StatCard = ({ title, value, icon, color, subtext }) => (
    <Card className={`h-100 border-${color} shadow-sm position-relative overflow-hidden`}>
        {/* Effet de lueur en arrière-plan */}
        <div style={{
            position: 'absolute', right: '-20px', top: '-20px', 
            width: '100px', height: '100px', 
            background: `var(--bs-${color})`, filter: 'blur(50px)', opacity: 0.15 
        }}></div>
        
        <Card.Body className="d-flex align-items-center justify-content-between p-4">
            <div>
                <div className="text-muted text-uppercase fw-bold small mb-2" style={{letterSpacing: '1px'}}>
                    {title}
                </div>
                <div className="fw-bold text-white" style={{fontFamily: 'Rajdhani', fontSize: '2.5rem', lineHeight: 1}}>
                    {value}
                </div>
                {subtext && <div className={`text-${color} small mt-2`}>{subtext}</div>}
            </div>
            <div className={`rounded-3 p-3 bg-${color} bg-opacity-10 text-${color} border border-${color} border-opacity-25`}>
                {icon}
            </div>
        </Card.Body>
    </Card>
);

const Dashboard = () => {
    const [logs, setLogs] = useState([]);
    const [alerts, setAlerts] = useState([]);
    const [status, setStatus] = useState("OFFLINE");

    // Calcul des métriques
    const metrics = useMemo(() => {
        const nfCounts = {};
        const severityCounts = { CRITICAL: 0, HIGH: 0, MEDIUM: 0, LOW: 0 };
        logs.forEach(log => {
            const nfName = log.nfName ? log.nfName.toUpperCase() : 'UNKNOWN';
            nfCounts[nfName] = (nfCounts[nfName] || 0) + 1;
        });
        alerts.forEach(alert => {
            const severity = alert.severity ? alert.severity.toUpperCase() : 'LOW';
            if (severityCounts[severity] !== undefined) severityCounts[severity]++;
        });
        return { nfCounts, severityCounts };
    }, [logs, alerts]);

    useEffect(() => {
        const loadInitialData = async () => {
            try {
                const initialLogs = await fetchAllLogs();
                const safeLogs = Array.isArray(initialLogs) ? initialLogs : [];
                setLogs(safeLogs);
                setAlerts(safeLogs.filter(log => log.isAlert).reverse());
                setStatus("ONLINE");
            } catch (error) {
                console.error(error);
                setStatus("ERROR");
            }
        };
        loadInitialData();
        connectWebSocket(
            (newLog) => setLogs(prev => [...prev, newLog]),
            (newAlert) => setAlerts(prev => [newAlert, ...prev])
        );
        return () => disconnectWebSocket();
    }, []);

    return (
        // ID "overview" pour le scroll vers le haut
        <Container fluid className="px-4 py-4" id="overview">
            
            {/* KPI ROW */}
            <Row className="g-4 mb-4">
                <Col xl={3} md={6}>
                    <StatCard 
                        title="Critical Threats" 
                        value={metrics.severityCounts.CRITICAL} 
                        icon={<MdSecurity size={30}/>} 
                        color="danger"
                        subtext="Immediate Attention"
                    />
                </Col>
                <Col xl={3} md={6}>
                    <StatCard 
                        title="Total Events" 
                        value={logs.length} 
                        icon={<BiRadar size={30}/>} 
                        color="primary"
                        subtext="Logs processed"
                    />
                </Col>
                <Col xl={3} md={6}>
                    <StatCard 
                        title="Active NFs" 
                        value={Object.keys(metrics.nfCounts).length} 
                        icon={<BiPulse size={30}/>} 
                        color="info"
                        subtext="Network Functions"
                    />
                </Col>
                <Col xl={3} md={6}>
                    <Card className="h-100 border-success shadow-sm">
                         <Card.Body className="d-flex align-items-center justify-content-between p-4">
                            <div>
                                <div className="text-muted text-uppercase fw-bold small mb-2">System Status</div>
                                <div className="fw-bold text-success" style={{fontFamily: 'Rajdhani', fontSize: '2rem'}}>
                                    {status}
                                </div>
                                <div className="text-success small mt-2">Engine Running</div>
                            </div>
                            <div className="rounded-3 p-3 bg-success bg-opacity-10 text-success border border-success border-opacity-25">
                                <MdOutlineGppGood size={30} />
                            </div>
                        </Card.Body>
                    </Card>
                </Col>
            </Row>

            {/* GRAPHIQUES INTERNES + GRAFANA */}
            <ChartComponent data={metrics} />
            
            <Row className="mb-4">
                <Col xs={12}>
                    <GrafanaChart />
                </Col>
            </Row>

            {/* ALERTES ET LOGS */}
            {/* ID "threats" pour le scroll depuis la navbar + Marge pour ne pas être caché */}
            <div id="threats" style={{ scrollMarginTop: '100px' }}>
                <Row className="g-4 mt-2">
                    <Col lg={4} className="d-flex flex-column">
                        <AlertsBoard alerts={alerts} />
                    </Col>
                    <Col lg={8} className="d-flex flex-column">
                        <LogsTable logs={logs} />
                    </Col>
                </Row>
            </div>
            
            {/* Carte Réseau */}
            {/* ID "network-map" pour le scroll depuis la navbar */}
            <Row className="mt-4" id="network-map" style={{ scrollMarginTop: '100px' }}>
                 <Col xs={12}>
                    <NetworkMap />
                 </Col>
            </Row>
        </Container>
    );
};

export default Dashboard;