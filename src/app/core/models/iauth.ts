export interface ILogin {
 emailOrMobile: string,
  password: string
}

export interface IAuthUser {
  id: string;
  email: string;
  mobileNumber: string;
  fullName: string;
  isEmailVerified: boolean;
  isMobileVerified: boolean;
  createdAt: string;
  role: string;
  isActive: boolean;
}

export interface ILoginResponse {
  token: string;
  refreshToken: string;
  expiresIn: number;
  user: IAuthUser;
}


export interface ISignup {
  fullName: string,
  email: string,
  mobileNumber: string,
  password: string,
  confirmPassword: string,
  termsAccepted: boolean

}
export interface IForgotPassword {
  emailOrMobile: string
}

export interface IResetPassword {
  mobileNumber: string,
  code: string,
  newPassword: string,
  confirmPassword: string
}
