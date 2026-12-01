import api from "@/services/api/axios";
import type { APIResponse, RegisterPayload, LoginPayload,ForgotPasswordPayload,ResetPasswordPayload } from "@/utils/types/auth.types";
import { authRegisterRoute, authLoginRoute,authForgotPasswordRoute ,authResetPasswordRoute,authVerifyEmailRoute} from "../../utils/constants/apiEndPoints";

export const registerUser = async (payload: RegisterPayload): Promise<APIResponse> => {
  const { data } = await api.post<APIResponse>(
    authRegisterRoute,
    payload
  );
  return data;
};

export const loginUser = async (payload: LoginPayload): Promise<APIResponse> => {
  const { data } = await api.post<APIResponse>(
    authLoginRoute,
    payload
  );
  return data;
};


export const forgotPassword = async (payload: ForgotPasswordPayload): Promise<APIResponse> => {
  const { data } = await api.post<APIResponse>(
    authForgotPasswordRoute,
    payload
  );
  return data;
};

export const resetPassword = async (resetToken: string,payload: ResetPasswordPayload): Promise<APIResponse> => {
  const { data } = await api.post<APIResponse>(
    `${authResetPasswordRoute}${encodeURIComponent(resetToken)}`,
    payload
  );

  return data;
};

export const verifyEmail = async (verificationToken: string): Promise<APIResponse> => {
  const { data } = await api.get<APIResponse>(
    `${authVerifyEmailRoute}${encodeURIComponent(verificationToken)}`,
  );

  return data;
};