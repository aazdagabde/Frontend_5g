import React, { useState, useEffect } from 'react';
import { Navbar, Container, Nav } from 'react-bootstrap';
import { BsShieldLockFill } from 'react-icons/bs';
import { RiSignalTowerFill } from "react-icons/ri";

const AppNavbar = () => {
    const [activeSection, setActiveSection] = useState('overview');

    // Fonction pour scroller en douceur vers une section
    const scrollToSection = (sectionId) => {
        const element = document.getElementById(sectionId);
        if (element) {
            setActiveSection(sectionId); // Met à jour l'état actif immédiatement
            element.scrollIntoView({ 
                behavior: 'smooth',
                block: 'start'
            });
        }
    };

    // (Optionnel) Détecter le scroll pour mettre à jour le lien actif automatiquement
    useEffect(() => {
        const handleScroll = () => {
            const sections = ['overview', 'threats', 'network-map'];
            const scrollPosition = window.scrollY + 150; // Offset pour la détection

            for (const section of sections) {
                const element = document.getElementById(section);
                if (element && element.offsetTop <= scrollPosition) {
                    setActiveSection(section);
                }
            }
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    // Styles pour les liens (Actif vs Inactif)
    const getLinkStyle = (section) => {
        const isActive = activeSection === section;
        return isActive 
            ? "nav-link active text-white fw-bold border-bottom border-2 border-info mx-2" 
            : "nav-link text-muted mx-2";
    };

    return (
        <Navbar expand="lg" variant="dark" className="py-3 mb-4 sticky-top">
            <Container fluid className="px-4">
                {/* LOGO (Clic ramène en haut) */}
                <Navbar.Brand 
                    href="#overview" 
                    onClick={(e) => { e.preventDefault(); scrollToSection('overview'); }}
                    className="d-flex align-items-center"
                >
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
                        <Nav.Link 
                            className={getLinkStyle('overview')}
                            onClick={() => scrollToSection('overview')}
                        >
                            Dashboard
                        </Nav.Link>
                        
                        <Nav.Link 
                            className={getLinkStyle('threats')}
                            onClick={() => scrollToSection('threats')}
                        >
                            Threat Intelligence
                        </Nav.Link>
                        
                        <Nav.Link 
                            className={getLinkStyle('network-map')}
                            onClick={() => scrollToSection('network-map')}
                        >
                            Network Map
                        </Nav.Link>
                    </Nav>

                    {/* Indicateur Backend */}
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