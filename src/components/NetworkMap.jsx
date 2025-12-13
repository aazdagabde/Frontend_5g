import React, { useCallback } from 'react';
import { Card } from 'react-bootstrap';
import ReactFlow, { 
    Background, 
    Controls, 
    useNodesState, 
    useEdgesState, 
    MarkerType 
} from 'reactflow';
import 'reactflow/dist/style.css'; // IMPORTANT : Import des styles de base
import { FaNetworkWired } from 'react-icons/fa';

// --- CONFIGURATION DES NOEUDS (Positions et Styles) ---
const nodeDefaults = {
    type: 'default',
    style: { 
        background: '#0d1522', 
        color: '#fff', 
        border: '1px solid #00d4ff', 
        borderRadius: '8px', 
        width: 150, 
        fontFamily: 'Rajdhani',
        fontWeight: 'bold',
        textAlign: 'center',
        boxShadow: '0 0 10px rgba(0, 212, 255, 0.2)'
    },
};

// Topologie 5G (free5GC)
const initialNodes = [
    // ACCESS NETWORK
    { id: 'ue', position: { x: 50, y: 150 }, data: { label: 'UE (User Equipment)' }, style: { ...nodeDefaults.style, borderColor: '#fff', borderStyle: 'dashed' } },
    { id: 'ran', position: { x: 250, y: 150 }, data: { label: 'gNB (RAN)' }, style: { ...nodeDefaults.style, borderColor: '#fff' } },

    // CONTROL PLANE (COEUR)
    { id: 'amf', position: { x: 500, y: 50 }, data: { label: 'AMF (Core Access)' }, style: { ...nodeDefaults.style, borderColor: '#00ffa3' } },
    { id: 'smf', position: { x: 500, y: 250 }, data: { label: 'SMF (Session Mgmt)' }, style: { ...nodeDefaults.style, borderColor: '#00ffa3' } },
    
    // DATA & REGISTRY
    { id: 'nrf', position: { x: 750, y: 50 }, data: { label: 'NRF (Repository)' }, style: { ...nodeDefaults.style, borderColor: '#ff2a6d' } },
    { id: 'ausf', position: { x: 750, y: 150 }, data: { label: 'AUSF (Auth)' }, style: { ...nodeDefaults.style, borderColor: '#ff2a6d' } },
    { id: 'udm', position: { x: 750, y: 250 }, data: { label: 'UDM (Data)' }, style: { ...nodeDefaults.style, borderColor: '#ff2a6d' } },

    // USER PLANE
    { id: 'upf', position: { x: 500, y: 400 }, data: { label: 'UPF (User Plane)' }, style: { ...nodeDefaults.style, borderColor: '#ffc107', width: 150 } },
    { id: 'dn', position: { x: 750, y: 400 }, data: { label: 'Data Network (Internet)' }, style: { ...nodeDefaults.style, background: '#fff', color: '#000', borderColor: '#fff' } },
];

// Connexions (Interfaces)
const initialEdges = [
    // Access -> Core
    { id: 'e1', source: 'ue', target: 'ran', animated: true, style: { stroke: '#fff' } },
    { id: 'e2', source: 'ran', target: 'amf', animated: true, label: 'N2', style: { stroke: '#00d4ff' } },
    { id: 'e3', source: 'ran', target: 'upf', animated: true, label: 'N3', style: { stroke: '#ffc107' } },

    // Control Plane Interconnections
    { id: 'e4', source: 'amf', target: 'smf', animated: true, label: 'N11', style: { stroke: '#00ffa3' } },
    { id: 'e5', source: 'amf', target: 'ausf', style: { stroke: '#555' } },
    { id: 'e6', source: 'amf', target: 'nrf', style: { stroke: '#555' } },
    { id: 'e7', source: 'ausf', target: 'udm', style: { stroke: '#555' } },
    { id: 'e8', source: 'smf', target: 'nrf', style: { stroke: '#555' } },
    { id: 'e9', source: 'smf', target: 'udm', style: { stroke: '#555' } },

    // Control -> User Plane
    { id: 'e10', source: 'smf', target: 'upf', animated: true, label: 'N4', style: { stroke: '#ffc107' } },

    // UPF -> Internet
    { id: 'e11', source: 'upf', target: 'dn', animated: true, label: 'N6', style: { stroke: '#ffc107', strokeWidth: 2 } },
];

const NetworkMap = () => {
    const [nodes, , onNodesChange] = useNodesState(initialNodes);
    const [edges, , onEdgesChange] = useEdgesState(initialEdges);

    return (
        <Card className="shadow-sm h-100 border-0">
            <Card.Header className="d-flex align-items-center">
                <FaNetworkWired className="me-2 text-info" />
                <span>5G Core Topology (Service Based Architecture)</span>
            </Card.Header>
            <Card.Body className="p-0 position-relative" style={{ height: '500px', background: '#02040a' }}>
                <ReactFlow
                    nodes={nodes}
                    edges={edges}
                    onNodesChange={onNodesChange}
                    onEdgesChange={onEdgesChange}
                    fitView
                    attributionPosition="bottom-right"
                >
                    <Background color="#1e293b" gap={20} size={1} />
                    <Controls style={{ fill: '#fff' }} />
                </ReactFlow>
                
                {/* Légende flottante */}
                <div style={{
                    position: 'absolute', bottom: 10, left: 10, 
                    background: 'rgba(13, 21, 34, 0.9)', padding: '10px', 
                    borderRadius: '8px', border: '1px solid rgba(255,255,255,0.1)',
                    fontSize: '0.8rem', color: '#94a3b8', pointerEvents: 'none'
                }}>
                    <div className="d-flex align-items-center mb-1"><span style={{width: 10, height: 10, background: '#00ffa3', borderRadius: '50%', marginRight: 5}}></span> Control Plane</div>
                    <div className="d-flex align-items-center mb-1"><span style={{width: 10, height: 10, background: '#ffc107', borderRadius: '50%', marginRight: 5}}></span> User Plane</div>
                    <div className="d-flex align-items-center"><span style={{width: 10, height: 10, background: '#ff2a6d', borderRadius: '50%', marginRight: 5}}></span> Data & Auth</div>
                </div>
            </Card.Body>
        </Card>
    );
};

export default NetworkMap;