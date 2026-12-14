"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { useTranslations } from "next-intl";

interface HCBUser {
  name: string;
  avatar: string;
}

export function SignIn() {
  const t = useTranslations("Hcb");
  const [user, setUser] = useState<HCBUser | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const checkUser = async () => {
      try {
        const response = await fetch("https://hcb.hackclub.com/api/current_user", {
          credentials: "include",
        });

        if (response.ok) {
          const userData = await response.json();
          setUser(userData);
        }
      } catch (error) {
        console.error("Failed to fetch HCB user:", error);
      } finally {
        setIsLoading(false);
      }
    };

    checkUser();
  }, []);

  const hasUser = !isLoading && Boolean(user);
  const label = hasUser ? t("continueToHcb") : t("signIn");

  return (
    <>
      <a
        href="https://hcb.hackclub.com"
        className={`fiscal-signin${hasUser ? " fiscal-signin--has-user" : ""}`}
      >
        {hasUser && user && (
          <span className="fiscal-signin__avatar-ring">
            <Image
              src={user.avatar}
              alt={t("avatarAlt", { name: user.name })}
              width={28}
              height={28}
              className="fiscal-signin__avatar"
            />
          </span>
        )}
        <span className="fiscal-signin__label">
          {label}
          <span className="fiscal-signin__arrow" aria-hidden="true">
            →
          </span>
        </span>
      </a>
      <style jsx global>{`
        .fiscal-signin {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 10px;
          box-sizing: border-box;
          width: fit-content;
          max-width: 100%;
          min-width: 0;
          height: 50px;
          padding: 0 14px;
          border-radius: 9999px;
          border: 1.5px solid transparent;
          background: transparent;
          color: rgba(255, 255, 255, 0.92);
          font-size: 16px;
          font-family: var(--font-phantom);
          font-weight: 700;
          line-height: 1;
          letter-spacing: 0.02em;
          text-decoration: none;
          text-transform: uppercase;
          transition:
            background 0.2s ease,
            border-color 0.2s ease,
            color 0.2s ease,
            box-shadow 0.2s ease;
          white-space: nowrap;
        }

        .fiscal-signin--has-user {
          justify-content: flex-start;
          padding: 0 20px 0 12px;
          box-shadow: 0 8px 18px rgba(255, 255, 255, 0.08);
          border: 1.5px solid rgba(255, 255, 255, 0.8);
          background: rgba(255, 255, 255, 0.08);
          color: #ffffff;
        }

        .fiscal-signin:hover {
          background: rgba(255, 255, 255, 0.14);
          color: #ffffff;
        }

        .fiscal-signin:hover .fiscal-signin__arrow {
          transform: translateX(3px);
        }

        .fiscal-signin__arrow {
          display: inline-block;
          margin-left: 6px;
          transition: transform 0.2s ease;
        }

        .fiscal-signin:focus-visible {
          outline: 2px solid rgba(255, 255, 255, 0.9);
          outline-offset: 3px;
        }

        .fiscal-signin__avatar-ring {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          flex: none;
          width: 32px;
          height: 32px;
          border-radius: 9999px;
          overflow: hidden;
          background: rgba(255, 255, 255, 0.16);
        }

        .fiscal-signin__avatar {
          flex: none;
          border-radius: 50%;
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
        }

        .fiscal-signin__label {
          display: inline-flex;
          align-items: center;
          white-space: nowrap;
          line-height: 1;
        }
      `}</style>
    </>
  );
}
