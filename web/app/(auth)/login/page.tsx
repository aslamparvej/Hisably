import React from "react";

import AuthForm from "@/components/auth/auth-form";

export const metadata = {
  title: "Sign In | Hisably",
  description: "Sign in to your Hisably POS account.",
};

const SignIn = () => {
  return (
    <AuthForm mode={"login"} />
  )
}

export default SignIn;