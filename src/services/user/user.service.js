import { http } from "../../services/app/app.service";
import axios from 'axios';

const UserService = {

    /**
     * User Sign in
     * @param {object} signInData - the signin payload
     */
    signIn: (signInData) => {
        return http
            .post("/user/login", signInData)
            .then((res) => res.data)
            .catch((error) => ({ error }));
    },
    signIn1: (signInData) => {

        return http.post("/doctor/login", signInData)
            .then((res) => res.data)
            .catch((error) => ({ error }));
    },

    /**
     * User Sign Up api call
     * @param {object} signUpData - the signup payload
     */
    signUp: (signUpData) => {
        return http
            .post("/user/registerUser", signUpData)
            .then((res) => res.data)
            .catch((error) => ({ error }));
    },
    signUp1: (signUpData) => {
        return http
            .post("/doctor/register", signUpData)
            .then((res) => res.data)
            .catch((error) => ({ error }));
    },

    saveMessage: (messageData) => {
        return http
            .post("/", messageData)
            .then(res => res.data)
            .catch(error => ({ error }));
    },

    getMessage: (messageId) => {
        return http
            .get("/", messageId)
            .then(res => res.data).catch(error => ({ error }))
    }
};

export default UserService;
