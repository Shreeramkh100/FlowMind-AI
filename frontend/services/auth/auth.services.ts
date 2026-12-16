import {
  RegistrationFormValues,
  LoginFormValues,
  ForgetPasswordFormValues,
  ResetPasswordFormValues,
} from "@flowmind/shared";

import api from "@/services/api/axios";

import {
  authRegisterRoute,
  authLoginRoute,
  authForgotPasswordRoute,
  authResetPasswordRoute,
  authVerifyEmailRoute,
} from "../../utils/constants/apiEndPoints";

import type { APIResponse } from "@/utils/types/auth.types";

export const registerUser = async (payload: RegistrationFormValues): Promise<APIResponse> => {
  const { data } = await api.post<APIResponse>(authRegisterRoute, payload);
  return data;
};

export const loginUser = async (payload: LoginFormValues): Promise<APIResponse> => {
  const { data } = await api.post<APIResponse>(authLoginRoute, payload);
  return data;
};

export const forgotPassword = async (payload: ForgetPasswordFormValues): Promise<APIResponse> => {
  const { data } = await api.post<APIResponse>(authForgotPasswordRoute, payload);
  return data;
};

export const resetPassword = async (resetToken: string, payload: ResetPasswordFormValues): Promise<APIResponse> => {
  const { data } = await api.post<APIResponse>(`${authResetPasswordRoute}${encodeURIComponent(resetToken)}`, payload);

  return data;
};

export const verifyEmail = async (verificationToken: string): Promise<APIResponse> => {
  const { data } = await api.get<APIResponse>(`${authVerifyEmailRoute}${encodeURIComponent(verificationToken)}`);

  return data;
};
