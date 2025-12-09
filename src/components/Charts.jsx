import React from 'react';
import { Card, Col, Row } from 'react-bootstrap';
import { Bar, Doughnut } from 'react-chartjs-2';
// IMPORTANT : Import corrigé ici (pas de 'Defaults')
import { Chart as ChartJS, CategoryScale, LinearScale, BarElement, ArcElement, Title, Tooltip, Legend } from 'chart.js';

ChartJS.register(CategoryScale, LinearScale, BarElement, ArcElement, Title, Tooltip, Legend);
ChartJS.defaults.color = '#94a3b8';
ChartJS.defaults.borderColor = 'rgba(255, 255, 255, 0.05)';

const ChartComponent = ({ data }) => {
    
    // Configuration Bar Chart
    const nfData = {
        labels: Object.keys(data.nfCounts).length > 0 ? Object.keys(data.nfCounts) : ['No Data'],
        datasets: [
            {
                label: 'Events',
                data: Object.values(data.nfCounts).length > 0 ? Object.values(data.nfCounts) : [0],
                backgroundColor: 'rgba(0, 255, 163, 0.8)',
                borderColor: '#00ffa3',
                borderWidth: 1,
                borderRadius: 4,
                hoverBackgroundColor: '#ffffff',
                barPercentage: 0.5,
                maxBarThickness: 50, // Empêche les barres géantes
            },
        ],
    };

    const barOptions = {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
            legend: { display: false },
        },
        scales: {
            x: { grid: { display: false } },
            y: { 
                grid: { color: 'rgba(255,255,255,0.05)' },
                beginAtZero: true 
            }
        }
    };

    // Configuration Doughnut
    const severityData = {
        labels: ['Critical', 'High', 'Medium', 'Low'],
        datasets: [
            {
                data: [
                    data.severityCounts.CRITICAL || 0,
                    data.severityCounts.HIGH || 0,
                    data.severityCounts.MEDIUM || 0,
                    data.severityCounts.LOW || 0
                ],
                backgroundColor: ['#ff2a6d', '#ffc107', '#00d4ff', '#1e293b'],
                borderColor: '#0d1522', // Couleur du fond pour couper les segments
                borderWidth: 5,
                hoverOffset: 4
            },
        ],
    };

    const doughnutOptions = {
        responsive: true,
        maintainAspectRatio: false,
        cutout: '75%', 
        plugins: {
            legend: { 
                position: 'right', 
                labels: { 
                    usePointStyle: true, 
                    boxWidth: 8,
                    padding: 20,
                    color: '#fff'
                } 
            }
        }
    };

    return (
        <Row className="g-4 mb-4">
            <Col lg={8} md={12}>
                <Card className="h-100 shadow-sm">
                    <Card.Header>Traffic Flow (Network Functions)</Card.Header>
                    <Card.Body style={{ height: '350px', padding: '20px' }}>
                        <Bar options={barOptions} data={nfData} />
                    </Card.Body>
                </Card>
            </Col>

            <Col lg={4} md={12}>
                <Card className="h-100 shadow-sm">
                    <Card.Header>Threat Severity</Card.Header>
                    <Card.Body style={{ height: '350px', position: 'relative', padding: '20px' }}>
                        <Doughnut options={doughnutOptions} data={severityData} />
                        <div style={{
                            position: 'absolute', top: '50%', left: '35%', transform: 'translate(-50%, -50%)',
                            textAlign: 'center', pointerEvents: 'none'
                        }}>
                            <div className="text-white fw-bold fs-2" style={{fontFamily: 'Rajdhani'}}>
                                {Object.values(data.severityCounts).reduce((a, b) => a + b, 0)}
                            </div>
                        </div>
                    </Card.Body>
                </Card>
            </Col>
        </Row>
    );
};

export default ChartComponent;