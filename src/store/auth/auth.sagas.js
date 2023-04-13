import { takeLeading, put, all, call } from "redux-saga/effects";
import AuthActionTypes from "./auth.types";
import { userSigninFailure, userSigninSuccess, userSignupSuccess, userSignupFailure, doctorSigninFailure, doctorSigninSuccess, doctorSignupFailure, doctorSignupSuccess } from "./auth.actions";
//import APP_Config from "../../config/app.config";
import UserService from "../../services/user/user.service";


/** performs user signin */
export function* userSignin({ payload }) {
    try {
        const signInData = {
            email: payload.email,
            password: payload.password,
        };
        console.log(signInData);
        const res = yield UserService.signIn(signInData);
        console.log(res);
        if (res.error != null) {
            yield put(
                userSigninFailure({
                    signinSuccess: false,
                    loading: false,
                    err: res.error.response.data.message,
                })
            );
        } else {
            if (res.status) {
                console.log("hey");
                console.log(res, "fg")
                const data = res["data"];
                yield put(userSigninSuccess({ signinSuccess: true, loading: true, user: data }));
                localStorage.setItem("user", JSON.stringify(data));
            } else {
                console.log("HJK");
                console.log(res.status, "fg")
                yield put(
                    userSigninFailure({
                        signinSuccess: false,
                        loading: false,
                        err: res["message"],
                    })
                );
            }
        }
    } catch (err) {
        yield put(userSigninFailure({ signinSuccess: false, loading: false, err: err }));
    }
}

export function* doctorSignup({ payload }) {
    try {
        const signupData = {
            name: payload.name,
            password: payload.password,
            email: payload.email,
            phoneno: payload.phoneno,
            dob: payload.dob,
            file: payload.file,
            cloud_id:payload.cloud_id,
            gender: payload.gender,
        };
        console.log(payload);
        console.log(signupData);
        // const formData = new FormData();
        // formData.append("name", payload.name);
        // formData.append("passworrd", payload.password);
        // formData.append("email", payload.email);
        // formData.append("phoneno", payload.phoneno);
        // formData.append("dob", payload.dob);
        // formData.append("file", payload.file);
        // formData.append("gender", payload.gender);
        // console.log(payload.file);
         
        // console.log("s",formData.file)
        const res = yield UserService.signUp1(signupData);
        console.log("dd", res)
        if (res.error != null) {
            yield put(
                doctorSignupFailure({
                    signupSuccess: false,
                    loading: false,
                    err: res.error.response.data.message,
                })
            );
        } else {
            if (res.status) {
                const data = res["data"];
                yield put(doctorSignupSuccess({ signupSuccess: true, loading: true }));
            } else {
                yield put(
                    doctorSignupFailure({
                        signupSuccess: false,
                        loading: false,
                        err: res["message"],
                    })
                );
            }
        }
    } catch (err) {
        yield put(doctorSignupFailure({ signupSuccess: false, loading: false, err: err }));
    }
}

export function* doctorSignin({ payload }) {
    try {
        const signInData = {
            email: payload.email,
            password: payload.password,
        };
        console.log(signInData);
        const res = yield UserService.signIn1(signInData);
        console.log(res);
        if (res.error != null) {
            yield put(
                doctorSigninFailure({
                    signinSuccess: false,
                    loading: false,
                    err: res.error.response.data.message,
                })
            );
        } else {
            if (res.status) {
                console.log("hey");
                console.log(res, "fg")
                const data = res["data"];
                yield put(doctorSigninSuccess({ signinSuccess: true, loading: true, doctor: data }));
                localStorage.setItem("doctor", JSON.stringify(data));
            } else {
                console.log("HJK");
                console.log(res.status, "fg")
                yield put(
                    doctorSigninFailure({
                        signinSuccess: false,
                        loading: false,
                        err: res["message"],
                    })
                );
            }
        }
    } catch (err) {
        yield put(doctorSigninFailure({ signinSuccess: false, loading: false, err: err }));
    }
}

export function* userSignup({ payload }) {
    try {
        const signupData = {
            name: payload.name,
            password: payload.password,
            email: payload.email,
            phoneno: payload.phoneno,
            dob: payload.dob,
        };
        console.log("s")
        const res = yield UserService.signUp(signupData);
        console.log("dd", res)
        console.log(res);
        if (res.error != null) {
            yield put(
                userSignupFailure({
                    signupSuccess: false,
                    loading: false,
                    err: res.error.response.data.message,
                })
            );
        } else {
            if (res.status) {
                const data = res["data"];
                yield put(userSignupSuccess({ signupSuccess: true, loading: true }));
            } else {
                yield put(
                    userSignupFailure({
                        signupSuccess: false,
                        loading: false,
                        err: res["message"],
                    })
                );
            }
        }
    } catch (err) {
        yield put(userSignupFailure({ signupSuccess: false, loading: false, err: err }));
    }
}

/** Saga for user signin */
export function* userSigninSaga() {
    yield takeLeading(AuthActionTypes.SIGNIN_START, userSignin);
}

export function* userSignupSaga() {
    yield takeLeading(AuthActionTypes.SIGNUP_START, userSignup);
}
export function* doctorSigninSaga() {
    yield takeLeading(AuthActionTypes.DOCTOR_SIGNIN_START, doctorSignin);
}

export function* doctorSignupSaga() {
    yield takeLeading(AuthActionTypes.DOCTOR_SIGNUP_START, doctorSignup);
}
/**
 * Initialise all local sagas
 */
export function* authSagas() {
    yield all([call(userSigninSaga), call(userSignupSaga), call(doctorSigninSaga), call(doctorSignupSaga)]);
}
