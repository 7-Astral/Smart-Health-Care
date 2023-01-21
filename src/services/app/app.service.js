import axios from 'axios';
import {AppConfig} from "../../config/app.config"

const http = axios.create({
    baseURL: AppConfig.API.ENDPOINT
});

export {
    http
}