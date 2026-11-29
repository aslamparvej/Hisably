import React from "react";

import AuthForm from "@/components/auth/auth-form";

export const metadata = {
  title: "Create Account | Hisably",
  description: "Create your Hisably account and manage your business smarter.",
};

const SignUp = () => {
  return (
    <AuthForm mode={"signup"} />
  )
}

export default SignUp