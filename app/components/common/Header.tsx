'use client';

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import Modal from "./Modal";
import { useToast } from "../../contexts/ToastContext";
import { useAuthContext } from "../../contexts/AuthContext";

interface HeaderProps {
  showLogin?: boolean;
}

export default function Header({ showLogin = true }: HeaderProps) {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const { isAuthenticated, logout } = useAuthContext();
  const { showToast } = useToast();

  const openModal = () => setIsModalOpen(true);
  const closeModal = () => setIsModalOpen(false);

  const handleLogout = () => {
    logout();
    showToast('Successfully logged out!', 'success');
  };

  const handleAuthSuccess = () => {
    closeModal();
    showToast('Successfully logged in!', 'success');
  };

  return (
    <>
      <header className="flex justify-between items-center pl-10 pr-7 py-7">
        <div className="flex items-center gap-2">
          <Image
            src="/mouse.svg"
            alt="Mouse logo"
            width={34}
            height={34}
          />
          <span className="text-black font-bold">foo-rum</span>
        </div>

        <div className="flex items-center">
          {showLogin ? (
            isAuthenticated ? (
              <>
                <button
                  onClick={handleLogout}
                  className="text-black text-sm font-semibold hover:opacity-80 transition-opacity cursor-pointer flex gap-2"
                >
                  Logout
                <Image
                  src="/log-in-2.svg"
                  alt="Logout icon"
                  width={20}
                  height={20}
                />
                </button>
              </>
            ) : (
              <>
                <button
                  onClick={openModal}
                  className="text-black text-sm font-semibold hover:opacity-80 transition-opacity cursor-pointer flex gap-2"
                >
                  Login
                  <Image
                    src="/log-in-2.svg"
                    alt="Login icon"
                    width={20}
                    height={20}
                  />
                </button>
              </>
            )
          ) : (
            <Link href="/" className="hover:opacity-80 transition-opacity">
              <span className="text-black text-sm font-semibold">Back to home</span>
            </Link>
          )}
        </div>
      </header>

      <Modal isOpen={isModalOpen} onClose={closeModal} onAuthSuccess={handleAuthSuccess} />
    </>
  );
}
