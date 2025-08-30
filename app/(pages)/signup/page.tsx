"use client";

import Header from "../../components/common/Header";
import AuthForm from "../../components/auth/AuthForm";

export default function SignUp() {
  return (
    <>
      <Header showLogin={false} />
      <div className="my-4 mx-2">
        <AuthForm mode="signup" />
      </div>
    </>
  );
}
