import Link from "next/link";
import React from "react";
import "./Footer.scss";

export default function Footer() {
  return (
    <footer>
      <div className="container d-flex justify-content-between align-items-center flex-wrap">
        <span className="copyright text-white">
          copyright 2026 or whatever <span>CHooSe YouR PoKemon</span>
        </span>
        <nav>
          <ul className="container d-flex justify-content-end">
            <li>
              <Link href="/">Home</Link>
            </li>
            <li>
              <Link href="/pokedex">Pokedex</Link>
            </li>
            <li>
              <Link href="/fight">Let's Fight</Link>
            </li>
            <li>
              <Link href="/idk">IDK</Link>
            </li>
            <li>
              <Link href="/about">About</Link>
            </li>
          </ul>
        </nav>
      </div>
    </footer>
  );
}
