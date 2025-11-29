import { Stomp } from '@stomp/stompjs';
import SockJS from 'sockjs-client/dist/sockjs'; // <--- CORRECTION DU CHEMIN
const WEBSOCKET_URL = 'http://localhost:8080/ws'; // URL configurée dans Spring Boot

let stompClient = null;

/**
 * Connecte le client WebSocket et s'abonne aux canaux /topic/logs et /topic/alerts.
 */
export const connectWebSocket = (onLogReceived, onAlertReceived) => {
    // Utiliser SockJS comme fallback pour une meilleure compatibilité
    stompClient = Stomp.over(() => new SockJS(WEBSOCKET_URL));
    
    stompClient.onConnect = (frame) => {
        console.log('✅ WebSocket connecté.');

        // 1. S'abonner au canal des LOGS LIVE
        stompClient.subscribe('/topic/logs', (message) => {
            const log = JSON.parse(message.body);
            onLogReceived(log);
        });

        // 2. S'abonner au canal des ALERTES LIVE
        stompClient.subscribe('/topic/alerts', (message) => {
            const alert = JSON.parse(message.body);
            onAlertReceived(alert);
        });
    };

    stompClient.onStompError = (frame) => {
        console.error('❌ Erreur STOMP: ' + frame.headers['message']);
    };

    stompClient.activate();
};

/**
 * Déconnecte le client WebSocket.
 */
export const disconnectWebSocket = () => {
    if (stompClient) {
        stompClient.deactivate();
        console.log("🛑 WebSocket déconnecté.");
    }
};