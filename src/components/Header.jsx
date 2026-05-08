import {Link} from 'react-router-dom';
import potteryLogo from '../assets/pottery.png';

function Header({user, onLogout}) {
    return (
        <header className={"main-header"}>
            <Link to={"/"} className={"logo"}>
                <img src={potteryLogo} alt="Pottery Club Logo" style={{ width: '45px' }} />
            </Link>
            <nav>
                {user ? (
                    <>
                        <Link to={"/posts"} className={"forum-link"}>Forum</Link>
                        <Link className={"dashboard-link"} to={"/dashboard"}>Dashboard</Link>
                        <button onClick={onLogout} className={"link-btn"}>Logout</button>
                    </>
                ) : (
                    <>
                        <Link to={"/login"}>Log in</Link>
                    </>
                )}
            </nav>
        </header>
    );
}

export default Header;