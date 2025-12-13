import React from 'react';
import { Navbar, Container, Nav } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import { BsShieldLockFill } from 'react-icons/bs';
import { RiSignalTowerFill } from "react-icons/ri";

const AppNavbar = () => {
    return (
        <Navbar expand="lg" variant="dark" className="py-3 mb-4 sticky-top">
            <Container fluid className="px-4">
                <Navbar.Brand as={Link} to="/" className="d-flex align-items-center">
                    <div className="d-flex align-items-center justify-content-center me-3" 
                         style={{ 
                             width: '40px', height: '40px', 
                             background: 'linear-gradient(45deg, #00ffa3, #00d4ff)', 
                             borderRadius: '8px',
                             boxShadow: '0 0 15px rgba(0, 255, 163, 0.4)'
                         }}>
                        <BsShieldLockFill size={20} color="#050a10" />
                    </div>
                    <div>
                        <div style={{ fontFamily: 'Rajdhani', fontWeight: 'bold', fontSize: '1.5rem', lineHeight: '1', letterSpacing: '1px' }}>
                            SENTINEL <span style={{ color: '#00d4ff' }}>NEXUS</span>
                        </div>
                        <div style={{ fontSize: '0.7rem', color: '#94a3b8', letterSpacing: '2px', textTransform: 'uppercase' }}>
                            5G Security Core
                        </div>
                    </div>
                </Navbar.Brand>
                
                <Navbar.Toggle aria-controls="basic-navbar-nav" />
                <Navbar.Collapse id="basic-navbar-nav">
                    <Nav className="me-auto ms-4">
                        <Nav.Link as={Link} to="/" className="active text-white fw-bold border-bottom border-2 border-info">Dashboard</Nav.Link>
                        <Nav.Link as={Link} to="/" className="text-muted mx-3">Threat Intelligence</Nav.Link>
                        <Nav.Link as={Link} to="/" className="text-muted">Network Map</Nav.Link>
                    </Nav>
                    <Nav className="align-items-center">
                        <div className="d-flex align-items-center border border-secondary rounded-pill px-3 py-1 bg-dark">
                            <RiSignalTowerFill className="text-success me-2" />
                            <span className="text-muted small me-2">BACKEND:</span>
                            <span className="text-white small fw-bold" style={{ fontFamily: 'JetBrains Mono'}}>ONLINE</span>
                        </div>
                    </Nav>
                </Navbar.Collapse>
            </Container>
        </Navbar>
    );
};

export default AppNavbar;