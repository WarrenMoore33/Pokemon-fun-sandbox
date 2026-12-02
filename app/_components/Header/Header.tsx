import Link from 'next/link'
import React from 'react'
import './Header.scss'

export default function Header() {
  return (
    <header>
          <div className="container d-flex justify-content-between align-items-center flex-wrap">
            <h1 className="">
              CHooSe YouR PoKemon <span>AND STUFF</span>
            </h1>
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
        </header>
  )
}
