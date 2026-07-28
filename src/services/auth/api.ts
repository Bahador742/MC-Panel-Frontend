import api from "../../axios";
import type { ResetPassDto, SignInDto } from "../../type & schema/schema/auth";

const prefix = "/auth";

export function me() {
  return api.get(`${prefix}/me`);
}

export function signIn(data: SignInDto) {
  return api.post(`${prefix}/sign-in`, data);
}

export function signOut() {
  return api.get(`${prefix}/sign-out`);
}

export function sendVerificationCode(email: string) {
  return api.post(`${prefix}/forgot-pass`, { email });
}

export function resetPass(data: ResetPassDto) {
  return api.post(`${prefix}/reset-pass`, data);
}
