"use client";
import React from "react";
import { GoogleLogin } from "@react-oauth/google";
import { useAuth } from "@/context/AuthContext";
import toast from "react-hot-toast";

export default function GoogleLoginButton({ onSuccessLogin, text = "continue_with" }) {
  const { googleLogin } = useAuth();

  const handleSuccess = async (res) => {
    if (!res?.credential) {
      toast.error("Google login failed: no credential received");
      return;
    }
    const result = await googleLogin(res.credential);
    if (result?.success) {
      onSuccessLogin?.(result.data);
    }
  };

  return (
    <div className="w-100 d-flex justify-content-center">
      <GoogleLogin
        onSuccess={handleSuccess}
        onError={() => toast.error("Google login failed")}
        theme="outline"
        size="large"
        text={text}
        shape="rectangular"
        width="360"
      />
    </div>
  );
}

