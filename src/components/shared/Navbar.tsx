"use client";

import { useState } from "react";
import { Link, Button } from "@heroui/react";
import { ThemeToggler } from "@/components/shared/ThemeToggler";
import { Bars, Lock, Xmark } from "@gravity-ui/icons";

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navLinks = (
    <>
      <li>
        <Link href="#">Home</Link>
      </li>
      <li>
        <Link href="#">Service</Link>
      </li>
      <li>
        <Link href="#">API</Link>
      </li>
      <li>
        <Link href="#">About Us</Link>
      </li>
      <li>
        <Link href="#">Contact Us</Link>
      </li>
      <li>
        <Link href="#">Blog</Link>
      </li>
    </>
  );

  return (
    <nav className="sticky top-0 z-40 w-full border-b border-separator bg-background/70 backdrop-blur-lg font-sans">
      <header className="mx-auto flex h-16 w-full max-w-275 items-center justify-between px-6">
        <div className="flex items-center gap-4">
          <Button
            aria-expanded={isMenuOpen}
            aria-label="Toggle menu"
            className="md:hidden"
            isIconOnly
            onPress={() => setIsMenuOpen(!isMenuOpen)}
            variant="ghost"
          >
            {isMenuOpen ? <Xmark /> : <Bars />}
          </Button>
          <div className="flex items-center gap-3">
            <p className="text-xl font-extrabold">Inforisen</p>
          </div>
        </div>
        <ul className="hidden items-center gap-8 md:flex font-sans font-normal text-sm text-foreground">{navLinks}</ul>
        <div className="hidden items-center gap-4 md:flex">
          <Link href="#" className="text-sm"> <Lock className="mr-2"/> Sign Up</Link>
          <ThemeToggler></ThemeToggler>
        </div>
      </header>
      {isMenuOpen && (
        <div className="border-t border-separator md:hidden">
          <ul className="flex flex-col gap-2 p-4">
            {navLinks}
            <li className="mt-4 flex flex-col gap-2 border-t border-separator pt-4">
              <Link href="#" className="block py-2">
                Login
              </Link>
              <Button className="w-full">Sign Up</Button>
            </li>
          </ul>
        </div>
      )}
    </nav>
  );
}
