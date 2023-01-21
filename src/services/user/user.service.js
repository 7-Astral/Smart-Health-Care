import { http } from "../../services/app/app.service";

const UserService = {
  
    /**
     * User Sign in
     * @param {object} signInData - the signin payload
     */
    signIn: (signInData) => {
        return http
            .post("/", signInData)
            .then((res) => res.data)
            .catch((error) => ({ error }));
    },

    /**
     * User Sign Up api call
     * @param {object} signUpData - the signup payload
     */
    signUp: (signUpData) => {
        return http
            .post("/", signUpData)
            .then((res) => res.data)
            .catch((error) => ({ error }));
    },
};

export default UserService;
