import AuthActionTypes from "./auth.types";

export const userSignin = (payload) => ({
    type: AuthActionTypes.SIGNIN_START,
    payload,
});

export const userSigninSuccess = (payload) => ({
    type: AuthActionTypes.SIGNIN_SUCCESS,
    payload,
});

export const userSigninFailure = (payload) => ({
    type: AuthActionTypes.SIGNIN_FAILURE,
    payload,
});

export const userSignOut = (payload) => ({
    type: AuthActionTypes.SIGN_OUT,
    payload,
});

export const userSignup=(payload)=>({
    type:AuthActionTypes.SIGNUP_START,
    payload,
})

export const userSignupSuccess=(payload)=>({
    type:AuthActionTypes.SIGNUP_SUCCESS,
})

export const userSignupFailure = (payload) => ({
    type: AuthActionTypes.SIGNUP_FAILURE,
    payload,
});

export const doctorSignup=(payload)=>({
    type:AuthActionTypes.DOCTOR_SIGNUP_START,
    payload,
})

export const doctorSignupSuccess=(payload)=>({
    type:AuthActionTypes.DOCTOR_SIGNUP_SUCCESS,
})

export const doctorSignupFailure = (payload) => ({
    type: AuthActionTypes.DOCTOR_SIGNUP_FAILURE,
    payload,
});

export const doctorSignin = (payload) => ({
    type: AuthActionTypes.DOCTOR_SIGNIN_START,
    payload,
});

export const doctorSigninSuccess = (payload) => ({
    type: AuthActionTypes.DOCTOR_SIGNIN_SUCCESS,
    payload,
});

export const doctorSigninFailure = (payload) => ({
    type: AuthActionTypes.DOCTOR_SIGNIN_FAILURE,
    payload,
});

export const doctorSignOut = (payload) => ({
    type: AuthActionTypes.SIGN_OUT,
    payload,
});


export const updateReduxStore = (payload) => ({
    type: AuthActionTypes.UPDATE_REDUX_STORE,
    payload,
});
