import './style.css';

export default function SearchBar() {

    return(
        <form className="crt-search-bar">
                <input type="text" placeholder="Digite sua busca" />
                <button type="submit">BUSCAR</button>
        </form>
    );
}