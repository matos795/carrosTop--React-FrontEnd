import './style.css';
import computerImg from '../../assets/car.png';
import ButtonPrimary from '../ButtonPrimary';

export default function CatalogCard() {

    return(
        <div className="crt-card">
                <div className="crt-catalog-card-top">
                    <img src={computerImg} alt="Computador" />
                </div>
                <div className="crt-catalog-card-bottom">
                    <div className="crt-catalog-card-bottom-texts crt-mb20">
                        <h3>Audi Supra TT</h3>
                        <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Cupiditate, nisi</p>
                    </div>
                    <div className="crt-mt20">
                        <ButtonPrimary />
                    </div>
                </div>
            </div>
    );
}