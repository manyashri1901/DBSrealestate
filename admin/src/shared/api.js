import axios from "axios";

// This creates a basic axios instance.
// By NOT setting a `baseURL`, it allows the Vite proxy 
// (in vite.config.js) to catch all requests 
// that start with '/api'.
const api = axios.create();

// The Vite proxy (in vite.config.js) will see 
// a request like "/api/admin/login" and automatically
// forward it to "http://localhost:5000/api/admin/login"

export default api;