"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Input from "../common/Input";
import Button from "../common/Button";
import Image from "next/image";
import { useAuthContext } from "../../contexts/AuthContext";
import { useToast } from "../../contexts/ToastContext";

interface AuthFormProps {
  mode: 'signin' | 'signup';
  isLoading?: boolean;
  className?: string;
  onModeChange?: (mode: 'signin' | 'signup') => void;
  isInModal?: boolean;
  onAuthSuccess?: () => void;
}

interface FormData {
  email: string;
  password: string;
  repeatPassword: string;
}

export default function AuthForm({ mode, isLoading = false, className = '', onModeChange, isInModal, onAuthSuccess }: AuthFormProps) {
  const router = useRouter();
  const isSignIn = mode === 'signin';
  const { showToast } = useToast();
  const { login } = useAuthContext();
  
  const [formData, setFormData] = useState<FormData>({
    email: '',
    password: '',
    repeatPassword: ''
  });
  
  const [errors, setErrors] = useState<Partial<FormData>>({});
  
  const config = {
    signin: {
      title: "Sign in to continue",
      subtitle: "Sign in to access all the features on this app",
      buttonText: "Sign In",
      linkText: "Do not have an account?",
      linkHref: "/signup",
      linkAction: "Sign Up"
    },
    signup: {
      title: "Create an account to continue",
      subtitle: "Create an account to access all the features on this app",
      buttonText: "Sign Up",
      linkText: "Already have an account?",
      linkHref: "/signin",
      linkAction: "Sign In"
    }
  };

  const currentConfig = config[mode];



  // Check if any field is empty
  const isFormValid = () => {
    if (isSignIn) {
      return formData.email.trim() !== '' && formData.password.trim() !== '';
    } else {
      return formData.email.trim() !== '' && 
             formData.password.trim() !== '' && 
             formData.repeatPassword.trim() !== '';
    }
  };



  // Validate password for signup
  const validatePassword = (password: string) => {
    return password.length >= 8;
  };

  // Handle input changes
  const handleInputChange = (field: keyof FormData, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    
    // Clear error when user starts typing
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: undefined }));
    }
  };

  // Handle form submission
  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Clear previous errors
    setErrors({});
    
    // Validate email/username is not empty
    if (!formData.email.trim()) {
      setErrors(prev => ({ ...prev, email: 'Email or username is required' }));
      return;
    }
    
    // Validate password for signup
    if (!isSignIn && !validatePassword(formData.password)) {
      setErrors(prev => ({ ...prev, password: 'Password must be at least 8 characters long' }));
      return;
    }
    
    // Validate repeat password for signup
    if (!isSignIn && formData.password !== formData.repeatPassword) {
      setErrors(prev => ({ ...prev, repeatPassword: 'Passwords do not match' }));
      return;
    }
    
    // Check authentication
    const isValidAuth = checkAuthentication(formData.email, formData.password);
    
    if (isValidAuth) {
      // Set authentication using the auth context
      login();
      
      showToast('Authentication successful!', 'success');
      
      // Call onAuthSuccess callback if provided (for modal)
      if (onAuthSuccess) {
        onAuthSuccess();
      }
      
      // Redirect to root page immediately
      router.push('/');
    } else {
      showToast('Invalid credentials, Please try again', 'error');
    }
  };

  // Check authentication against hardcoded credentials
  const checkAuthentication = (email: string, password: string) => {
    const validCredentials = [
      { email: 'demo@example.com', password: 'password123' },
      { email: 'test@user.com', password: 'testpass' }
    ];
    
    return validCredentials.some(cred => 
      cred.email === email && cred.password === password
    );
  };



  const handleAuthLinkClick = () => {
    if (isInModal && onModeChange) {
      // If in modal, switch modes within the modal
      onModeChange(isSignIn ? 'signup' : 'signin');
    } else {
      // If not in modal, navigate to the page
      router.push(currentConfig.linkHref);
    }
  };


  return (
    <div className={`bg-white ${className}`}>
      {/* Main content */}
      <div className="flex items-center justify-center">
        {/* Main container with EBEBEB background and 30px corners */}
        <div className="mx-auto bg-[#EBEBEB] rounded-[30px] px-2.5 pt-2.5 pb-5 w-full max-w-[496px]">
          {/* White inner container with 30px corners */}
          <div className="bg-white rounded-[21px] px-12 pb-14 pt-7.5">
            {/* Auth icon */}
            <div className="flex justify-center mb-5">
              <div className="w-[53px] h-[53px] bg-[#F8F8F8] rounded-full flex items-center justify-center pr-1">
                <Image
                  src="/log-in-2.svg"
                  alt={`${mode} icon`}
                  width={24}
                  height={24}
                />
              </div>
            </div>
            
            {/* Title and subtitle */}
            <div className="text-center mb-16">
              <h1 className="text-xl font-bold text-black mb-[5px]">
                {currentConfig.title}
              </h1>
              <p className="text-sm text-black opacity-48">
                {currentConfig.subtitle}
              </p>
            </div>
            
            {/* Form */}
            <form onSubmit={handleFormSubmit} className="space-y-4">
              {/* Email/Username input */}
              <div>
                <Input
                  label="Email or username"
                  placeholder="Enter your email or username"
                  type="text"
                  required
                  value={formData.email}
                  onChange={(e) => handleInputChange('email', e.target.value)}
                />
                {errors.email && (
                  <p className="text-red-500 text-sm mt-1">{errors.email}</p>
                )}
              </div>
              
              {/* Password input */}
              <div>
                <Input
                  label="Password"
                  placeholder="Enter your password"
                  type="password"
                  required
                  value={formData.password}
                  onChange={(e) => handleInputChange('password', e.target.value)}
                />
                {errors.password && (
                  <p className="text-red-500 text-sm mt-1">{errors.password}</p>
                )}
              </div>
              
              {/* Repeat password input - only for signup */}
              {!isSignIn && (
                <div>
                  <Input
                    label="Repeat password"
                    placeholder="Enter your password again"
                    type="password"
                    required
                    value={formData.repeatPassword}
                    onChange={(e) => handleInputChange('repeatPassword', e.target.value)}
                  />
                  {errors.repeatPassword && (
                    <p className="text-red-500 text-sm mt-1">{errors.repeatPassword}</p>
                  )}
                </div>
              )}
              
              {/* Submit button */}
              <Button 
                type="submit" 
                className="mt-1.5"
                disabled={!isFormValid() || isLoading}
              >
                {isLoading ? "Loading..." : currentConfig.buttonText}
              </Button>
            </form>
            
          </div>
          {/* Auth link */}
          <div className="text-center mt-3.5">
            <span className="text-[14px] text-black opacity-60">
              {currentConfig.linkText}{" "}
            </span>
            {isInModal ? (
              <button 
                type="button"
                className="text-[14px] text-[#5057EA] font-semibold hover:underline cursor-pointer"
                onClick={handleAuthLinkClick}
              >
                {currentConfig.linkAction}
              </button>
            ) : (
              <a 
                href={currentConfig.linkHref} 
                className="text-[14px] text-[#5057EA] font-semibold hover:underline"
              >
                {currentConfig.linkAction}
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
