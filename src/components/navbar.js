import React from 'react';

const Navbar = (props) => {
    return (
        <nav className={`navbar navbar-expand-lg navbar-${props.mode} bg-${props.mode}`} style={{border: '3px solid #042743',borderRadius: '15px'}}>
            <div className="container-fluid">
                <a className={`navbar-brand text-${props.mode === 'dark' ? 'white' : 'dark'}`} href="/"><i className="fas fa-font me-2">TextFlow</i></a>
                <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarText" aria-controls="navbarText" aria-expanded="false" aria-label="Toggle navigation">
                    <span className="navbar-toggler-icon"></span>
                </button>
                <div className="collapse navbar-collapse" id="navbarText">
                    <ul className="navbar-nav me-auto mb-2 mb-lg-0">
                        {/* <li className="nav-item">
                            <a className={`nav-link active text-${props.mode === 'dark' ? 'white' : 'dark'}`} aria-current="page" href="/">Home</a>
                        </li> */}
                    </ul>
                    <div className="form-check form-switch">
                    <input className="form-check-input" type="checkbox" role="switch" id="switchCheckDefault" onClick={props.toggleMode}/>
                    <label className={`nav-link active text-${props.mode === 'dark' ? 'white' : 'dark'}`} htmlFor="switchCheckDefault">Dark Mode</label>
                    </div>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;