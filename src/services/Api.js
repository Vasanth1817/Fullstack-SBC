import axios from "axios";
const api=axios.create({
    baseURL:"https://fullstack-sbc.onrender.com/" || "http://localhost:8080",
});
export default api;                     