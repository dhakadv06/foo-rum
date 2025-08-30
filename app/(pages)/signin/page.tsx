"use client";

import Header from "../../components/common/Header";
import AuthForm from "../../components/auth/AuthForm";

export default function SignIn() {
  return (
    <>
      <Header showLogin={false} />
      <div className="my-10 mx-2">
        <AuthForm mode="signin" />
      </div>
    </>
  );
}
