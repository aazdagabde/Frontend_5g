import React from 'react';
import { Card, Col, Row } from 'react-bootstrap';
// Import des composants et enregistrement des éléments Chart.js
import { Bar } from 'react-chartjs-2';
import { Chart as ChartJS, CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend } from 'chart.js';

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);

const ChartComponent = ({ data }) => {
    // Configuration pour le graphique des Logs par NF
    const nfData = {
        labels: Object.keys(data.nfCounts),
        datasets: [
            {
                label: 'Logs reçus',
                data: Object.values(data.nfCounts),
                backgroundColor: 'rgba(54, 162, 235, 0.6)', // Bleu
                borderColor: 'rgba(54, 162, 235, 1)',
                borderWidth: 1,
            },
        ],
    };

    // Configuration pour le graphique des Alertes par Sévérité
    const severityData = {
        labels: Object.keys(data.severityCounts),
        datasets: [
            {
                label: 'Nombre d\'Alertes',
                data: Object.values(data.severityCounts),
                // Couleurs basées sur la sévérité (CRITICAL, HIGH, MEDIUM, LOW)
                backgroundColor: ['#dc3545', '#ffc107', '#0dcaf0', '#6c757d'], 
                borderColor: ['#dc3545', '#ffc107', '#0dcaf0', '#6c757d'],
                borderWidth: 1,
            },
        ],
    };

    const options = {
        responsive: true,
        plugins: {
            legend: {
                position: 'top',
            },
            title: {
                display: false,
            },
        },
    };

    return (
        <Row className="mb-4">
            {/* Logs par NF */}
            <Col md={6} className="mb-4">
                <Card className="shadow-sm h-100">
                    <Card.Header className="fw-bold">Distribution des Logs par Fonction Réseau (NF)</Card.Header>
                    <Card.Body>
                        <Bar options={options} data={nfData} />
                    </Card.Body>
                </Card>
            </Col>

            {/* Alertes par Sévérité */}
            <Col md={6} className="mb-4">
                <Card className="shadow-sm h-100">
                    <Card.Header className="fw-bold">Distribution des Alertes par Sévérité</Card.Header>
                    <Card.Body>
                        <Bar options={options} data={severityData} />
                    </Card.Body>
                </Card>
            </Col>
        </Row>
    );
};

export default ChartComponent;