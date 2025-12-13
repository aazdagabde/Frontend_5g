import React, { useState } from 'react';
import { Card, Row, Col, Form, Button } from 'react-bootstrap';
import { VscGraph } from "react-icons/vsc";
import { FiRefreshCw, FiClock } from "react-icons/fi";

const GrafanaChart = () => {
    // Base URL pointing to your VM
    const baseUrl = "http://192.168.146.128:3001/d-solo/adh92bx/container-cpu-usage-seconds-total";

    // State to manage time range (Default: 30 minutes)
    const [timeRange, setTimeRange] = useState("now-30m");
    
    // State to force manual refresh (timestamp trick)
    const [refreshTrigger, setRefreshTrigger] = useState(Date.now());

    // Available time options
    const timeOptions = [
        { label: "Last 5 minutes", value: "now-5m" },
        { label: "Last 15 minutes", value: "now-15m" },
        { label: "Last 30 minutes", value: "now-30m" },
        { label: "Last 1 hour", value: "now-1h" },
        { label: "Last 3 hours", value: "now-3h" },
        { label: "Last 6 hours", value: "now-6h" },
        { label: "Last 12 hours", value: "now-12h" },
        { label: "Last 24 hours", value: "now-24h" },
        { label: "Last 2 days", value: "now-2d" },
        { label: "Last 7 days", value: "now-7d" }
    ];

    // Construct dynamic URL parameters
    // Note: removed 'pointerEvents' below to allow scroll/zoom
    const getIframeSrc = (panelId) => {
        return `${baseUrl}?panelId=${panelId}&orgId=1&from=${timeRange}&to=now&timezone=browser&theme=dark&__feature.dashboardSceneSolo=true&_t=${refreshTrigger}`;
    };

    // Configuration of the 3 panels
    const panels = [
        { id: "panel-3", title: "Panel 3", size: 4 }, 
        { id: "panel-2", title: "Panel 2", size: 4 }, 
        { id: "panel-1", title: "Panel 1", size: 4 }  
    ];

    const handleRefresh = () => {
        setRefreshTrigger(Date.now());
    };

    return (
        <Card className="shadow-sm h-100">
            {/* Header with Controls */}
            <Card.Header className="d-flex justify-content-between align-items-center py-2">
                <div className="d-flex align-items-center">
                    <VscGraph className="me-2 text-warning" />
                    <span className="fw-bold">Infrastructure Monitoring</span>
                </div>

                {/* Control Zone (Selector + Refresh) */}
                <div className="d-flex align-items-center">
                    <div className="input-group input-group-sm me-2">
                        <span className="input-group-text bg-dark border-secondary text-muted">
                            <FiClock />
                        </span>
                        <Form.Select 
                            size="sm" 
                            value={timeRange} 
                            onChange={(e) => setTimeRange(e.target.value)}
                            className="bg-dark text-white border-secondary shadow-none"
                            style={{ maxWidth: '150px', cursor: 'pointer' }}
                        >
                            {timeOptions.map((opt) => (
                                <option key={opt.value} value={opt.value}>
                                    {opt.label}
                                </option>
                            ))}
                        </Form.Select>
                    </div>

                    <Button 
                        variant="outline-secondary" 
                        size="sm" 
                        onClick={handleRefresh}
                        title="Rafraîchir les graphiques"
                    >
                        <FiRefreshCw />
                    </Button>
                </div>
            </Card.Header>

            <Card.Body className="p-3" style={{ minHeight: '350px' }}>
                <Row className="h-100 g-3">
                    {panels.map((panel, index) => (
                        <Col lg={panel.size} md={12} key={index} style={{ height: '300px' }}>
                            <div className="h-100 w-100 border border-secondary rounded overflow-hidden position-relative" 
                                 style={{ borderColor: 'rgba(255,255,255,0.1)' }}>
                                <iframe
                                    src={getIframeSrc(panel.id)}
                                    width="100%"
                                    height="100%"
                                    frameBorder="0"
                                    title={panel.title}
                                    // SCROLL FIX: Removed "pointerEvents: none"
                                    // Added sandbox permissions to ensure interactivity
                                    sandbox="allow-scripts allow-same-origin allow-popups allow-forms"
                                ></iframe>
                            </div>
                        </Col>
                    ))}
                </Row>
            </Card.Body>
        </Card>
    );
};

export default GrafanaChart;