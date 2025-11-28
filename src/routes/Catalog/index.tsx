import './style.css';
import HeaderClient from '../../components/HeaderClient';
import SearchBar from '../../components/SearchBar';
import CatalogCard from '../../components/CatalogCard';

export default function Catalog() {

    return(
        <>
            <HeaderClient />
            <main>
                <section id="catalog-container-section" className="crt-container">
                        <SearchBar />

                    <div className="crt-catalog-cards crt-mb20 crt-mt40">
                        <CatalogCard />
                        <CatalogCard />
                        <CatalogCard />
                        <CatalogCard />
                        <CatalogCard />
                        <CatalogCard />
                    </div>
                </section>
            </main>
        </>
    );
}