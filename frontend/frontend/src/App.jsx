import { useState } from 'react';
import './App.css';
import hatterKep from './hatter4.jpeg';
import blLabda from './ball logo.webp';
import Kviz from './Kviz';
import Parosito from './Parosito';
import KiVagyokEn from './KiVagyokEn';
import Bunteto from './Bunteto';
import CimerKviz from './CimerKviz';

const OraIkon = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#00f0ff" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="13" r="8" />
    <path d="M12 9v4l2.5 2.5" />
    <path d="M9 2h6" />
    <path d="M12 2v3" />
  </svg>
);

const ParbajIkon = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#00f0ff" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="9" cy="8" r="3.5" />
    <path d="M2.5 19c0-3.2 2.9-5.5 6.5-5.5s6.5 2.3 6.5 5.5" />
    <circle cx="17" cy="9" r="2.8" />
    <path d="M16.5 13.8c2.8.3 5 2.2 5 5.2" />
  </svg>
);

export default function App() {
  const [jatekmod, setJatekmod] = useState('udvozlo');

  return (
    <div
      className="oldal-hatter"
      style={{
        backgroundImage: `linear-gradient(rgba(8, 28, 21, 0.25), rgba(8, 28, 21, 0.35)), url(${hatterKep})`,
      }}
    >
      <div className="kontener">
        {jatekmod !== 'udvozlo' && (
          <div className="menu-sav">
            <button
              className="menu-gomb fooldal-gomb"
              onClick={() => setJatekmod('udvozlo')}
            >
              🏠 Kezdőlap
            </button>
            <button
              className={`menu-gomb ${jatekmod === 'kviz' ? 'aktiv' : ''}`}
              onClick={() => setJatekmod('kviz')}
            >
              Focis Kvíz
            </button>
            <button
              className={`menu-gomb ${jatekmod === 'parosito' ? 'aktiv' : ''}`}
              onClick={() => setJatekmod('parosito')}
            >
              Klub Párosító
            </button>
            <button
              className={`menu-gomb ${jatekmod === 'kivagyoken' ? 'aktiv' : ''}`}
              onClick={() => setJatekmod('kivagyoken')}
            >
              Ki vagyok én?
            </button>
            <button
              className={`menu-gomb ${jatekmod === 'bunteto' ? 'aktiv' : ''}`}
              onClick={() => setJatekmod('bunteto')}
            >
              Büntetőpárbaj
            </button>
            <button
              className={`menu-gomb ${jatekmod === 'cimerkviz' ? 'aktiv' : ''}`}
              onClick={() => setJatekmod('cimerkviz')}
            >
              Címer Kvíz
            </button>
          </div>
        )}

        {jatekmod === 'udvozlo' && (
          <div className="udvozlo-doboz">
            <div className="udvozlo-fejlec">
              <div className="focilabda-jelveny">
                <img src={blLabda} alt="BL logó" className="bl-logo-kep" />
              </div>
              <h1>Focis Kvíz Aréna</h1>
              <p className="udvozlo-leiras">
                Válassz játékmódot, és bizonyítsd be, hogy te vagy a legnagyobb futballszakértő!
              </p>
            </div>

            <div className="jatekmod-kartyak">
              {/* 1. FOCIS KVIZ */}
              <div className="jatekmod-kartya" onClick={() => setJatekmod('kviz')}>
                <div className="kartya-teteje">
                  <svg width="38" height="38" viewBox="0 0 48 48" fill="none" xmlns="http://w3.org">
                    <defs>
                      <linearGradient id="kvizGrad" x1="0" y1="0" x2="48" y2="48" gradientUnits="userSpaceOnUse">
                        <stop offset="0%" stopColor="#00f0ff" />
                        <stop offset="100%" stopColor="#9d4edd" />
                      </linearGradient>
                    </defs>
                    <polygon
                      points="24,4 42,14 42,34 24,44 6,34 6,14"
                      fill="#001875"
                      stroke="url(#kvizGrad)"
                      strokeWidth="2.8"
                    />
                    <path
                      d="M19 18.5C19 15.5 21.2 13.5 24.2 13.5C27.2 13.5 29.2 15.3 29.2 17.8C29.2 20.1 27.5 21.3 25.6 22.5C24.4 23.3 24 24.1 24 25.8"
                      stroke="#00f0ff"
                      strokeWidth="3.2"
                      strokeLinecap="round"
                    />
                    <circle cx="24" cy="32.5" r="2.2" fill="#ffffff" />
                  </svg>
                  <span className="ido-cimke"><OraIkon /> 15 mp / kérdés</span>
                </div>
                <h3>Focis Kvíz</h3>
                <p>5 véletlenszerű kérdés képekkel illusztrálva. Válaszolj gyorsan és pontosan!</p>
                <button className="inditas-gomb">Játék indítása</button>
              </div>

              {/* 2. KLUB PAROSITO */}
              <div className="jatekmod-kartya" onClick={() => setJatekmod('parosito')}>
                <div className="kartya-teteje">
                  <svg width="38" height="38" viewBox="0 0 48 48" fill="none" xmlns="http://w3.org">
                    <defs>
                      <linearGradient id="parositoGrad" x1="0" y1="0" x2="48" y2="48" gradientUnits="userSpaceOnUse">
                        <stop offset="0%" stopColor="#00f0ff" />
                        <stop offset="100%" stopColor="#7b2cbf" />
                      </linearGradient>
                    </defs>
                    <path
                      d="M8 10C8 8.89543 8.89543 8 10 8H20C21.1046 8 22 8.89543 22 10V18C22 22.5 15 26 15 26C15 26 8 22.5 8 18V10Z"
                      stroke="#00f0ff"
                      strokeWidth="2.5"
                      fill="#001875"
                    />
                    <path
                      d="M26 22C26 20.8954 26.8954 20 28 20H38C39.1046 20 40 20.8954 40 22V30C40 34.5 33 38 33 38C33 38 26 34.5 26 30V22Z"
                      stroke="#9d4edd"
                      strokeWidth="2.5"
                      fill="#1d1148"
                    />
                    <path
                      d="M27 12H37M37 12L33 8M37 12L33 16"
                      stroke="url(#parositoGrad)"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M21 36H11M11 36L15 32M11 36L15 40"
                      stroke="url(#parositoGrad)"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                  <span className="ido-cimke"><OraIkon /> 30 mp összesen</span>
                </div>
                <h3>Klub Párosító</h3>
                <p>Húzd a sztárfocisták portréit a saját klubjuk címeréhez, mielőtt lejár az idő!</p>
                <button className="inditas-gomb">Játék indítása</button>
              </div>

              {/* 3. KI VAGYOK EN? */}
              <div className="jatekmod-kartya" onClick={() => setJatekmod('kivagyoken')}>
                <div className="kartya-teteje">
                  <svg width="38" height="38" viewBox="0 0 48 48" fill="none" xmlns="http://w3.org">
                    <defs>
                      <linearGradient id="kveGrad" x1="0" y1="0" x2="48" y2="48" gradientUnits="userSpaceOnUse">
                        <stop offset="0%" stopColor="#00f0ff" />
                        <stop offset="100%" stopColor="#9d4edd" />
                      </linearGradient>
                    </defs>
                    <circle cx="24" cy="24" r="20" fill="#001875" stroke="url(#kveGrad)" strokeWidth="2.8" />
                    <circle cx="24" cy="17" r="6" stroke="#00f0ff" strokeWidth="2.5" />
                    <path
                      d="M13 36C13 30.5 17.8 27 24 27C30.2 27 35 30.5 35 36"
                      stroke="#ffffff"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                    />
                  </svg>
                  <span className="ido-cimke"><OraIkon /> 30 mp / történet</span>
                </div>
                <h3>Ki vagyok én?</h3>
                <p>Olvasd el a játékos pályafutását klubnevek nélkül, és találd ki, kiről van szó!</p>
                <button className="inditas-gomb">Játék indítása</button>
              </div>

              {/* 4. BUNTETOPARBAJ */}
              <div className="jatekmod-kartya" onClick={() => setJatekmod('bunteto')}>
                <div className="kartya-teteje">
                  <svg width="38" height="38" viewBox="0 0 48 48" fill="none" xmlns="http://w3.org">
                    <defs>
                      <linearGradient id="kapuGrad" x1="0" y1="0" x2="48" y2="48" gradientUnits="userSpaceOnUse">
                        <stop offset="0%" stopColor="#00f0ff" />
                        <stop offset="100%" stopColor="#9d4edd" />
                      </linearGradient>
                    </defs>
                    <path
                      d="M6 38V14C6 12.8954 6.89543 12 8 12H40C41.1046 12 42 12.8954 42 14V38"
                      stroke="#ffffff"
                      strokeWidth="3"
                      strokeLinecap="round"
                    />
                    <path
                      d="M12 12V38M24 12V38M36 12V38M6 22H42M6 31H42"
                      stroke="url(#kapuGrad)"
                      strokeWidth="1.4"
                      strokeOpacity="0.65"
                    />
                    <circle cx="33" cy="20" r="4.5" fill="#00f0ff" stroke="#000833" strokeWidth="1.5" />
                  </svg>
                  <span className="ido-cimke"><ParbajIkon /> 2 fős párbaj</span>
                </div>
                <h3>Büntetőpárbaj</h3>
                <p>Hívd ki egy barátodat! Célozz a kapuba, válaszolj 15 mp alatt, és lőj gólt!</p>
                <button className="inditas-gomb">Játék indítása</button>
              </div>

              {/* 5. CIMER KVIZ */}
              <div className="jatekmod-kartya" onClick={() => setJatekmod('cimerkviz')}>
                <div className="kartya-teteje">
                  <svg width="38" height="38" viewBox="0 0 48 48" fill="none" xmlns="http://w3.org">
                    <defs>
                      <linearGradient id="cimerGrad" x1="0" y1="0" x2="48" y2="48" gradientUnits="userSpaceOnUse">
                        <stop offset="0%" stopColor="#00f0ff" />
                        <stop offset="100%" stopColor="#9d4edd" />
                      </linearGradient>
                    </defs>
                    <path
                      d="M12 8C12 6.89543 12.8954 6 14 6H34C35.1046 6 36 6.89543 36 8V24C36 33 24 41 24 41C24 41 12 33 12 24V8Z"
                      fill="#001875"
                      stroke="url(#cimerGrad)"
                      strokeWidth="2.8"
                    />
                    <circle cx="24" cy="21" r="6" stroke="#00f0ff" strokeWidth="2.2" />
                  </svg>
                  <span className="ido-cimke"><OraIkon /> 25 mp / címer</span>
                </div>
                <h3>Címer Kvíz</h3>
                <p>Rakd ki betűkockákból a klub nevét a címere alapján, mielőtt lejár az idő!</p>
                <button className="inditas-gomb">Játék indítása</button>
              </div>
            </div>
          </div>
        )}

        {jatekmod === 'kviz' ? <Kviz /> : null}
        {jatekmod === 'parosito' ? <Parosito /> : null}
        {jatekmod === 'kivagyoken' ? <KiVagyokEn /> : null}
        {jatekmod === 'bunteto' ? <Bunteto /> : null}
        {jatekmod === 'cimerkviz' ? <CimerKviz /> : null}
      </div>
    </div>
  );
}
