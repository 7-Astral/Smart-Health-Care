import { takeLeading, put, all, call } from "redux-saga/effects";
import AuthActionTypes from "./auth.types";
import { userSigninFailure, userSigninSuccess, userSignupSuccess, userSignupFailure } from "./auth.actions";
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
                console.log(res,"fg")
                const data = res["data"];
                yield put(userSigninSuccess({ signinSuccess: true, loading: true, user: data }));
            } else {
                console.log("HJK");
                console.log(res.status,"fg")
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
        console.log("dd",res)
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
/**
 * Initialise all local sagas
 */
export function* authSagas() {
    yield all([call(userSigninSaga), call(userSignupSaga)]);
}
