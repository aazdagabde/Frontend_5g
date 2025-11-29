import axios from 'axios';

// URL de ton Backend Spring Boot
// Si tu es en local : http://localhost:8080/api
// Si c'est sur la VM : http://10.61.234.131:8080/api
const API_URL = 'http://localhost:8080/api'; 

const api = axios.create({
    baseURL: API_URL,
    headers: {
        'Content-Type': 'application/json',
    }
});

export default api;