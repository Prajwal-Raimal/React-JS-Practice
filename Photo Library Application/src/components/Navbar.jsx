
function Navbar({ totalPhotos }) {

    return (

        <nav className="navbar">

            <div className="logo-section">

                <div className="logo">
                    📸
                </div>

                <h2>Photo Library</h2>

            </div>

            <div className="photo-count">

                <span>Total Photos:</span>

                <strong>{totalPhotos}</strong>

            </div>

        </nav>

    );

}

export default Navbar;
