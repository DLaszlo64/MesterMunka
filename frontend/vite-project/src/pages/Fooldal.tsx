import { NavLink } from "react-router-dom";

export default function Fooldal(){
    return(
        <div className="hero-desc">
            <h1>League of Legends - Karakterkezelö (SPA)</h1>
            <p className="hero-desc">Üdvözlünk a LOL Karakterkezelö alkalmazásban! Az oldal a{' '}
                <strong>React Router</strong> és a{' '}
                <strong>MySQL + Express Rest API</strong> összekapcsolásával valósitja meg a teljes CRUD müködést (listázas, szürés, új karakter felvétele, módositás és törlés).
            </p>

            <p className="hero-api-info">
                Az adatok a helyi MySQL <code>lol.db</code> adatbásisbol érkeznek a{' '}
                <code>http://localhost:3000/api/champions</code> végponton keresztül.
            </p>
            <div className="hero-buttons">
                <NavLink to="/karakterek" className="btn btn-gold">karakterek megtenkintése</NavLink>
                <NavLink to="/karakter" className="btn btn-dark">Egy karakter megnézése</NavLink>
                <NavLink to="/uj-karakter" className="btn btn-dark">+ Új karakter hozzáadása</NavLink>
            </div>
        </div>
    )
}