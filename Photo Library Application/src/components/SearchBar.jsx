
function SearchBar({
    search,
    setSearch,
    activeFilter,
    setActiveFilter
}) {

    return (

        <div className="toolbar">

            <div className="search-box">

                <span>🔍</span>

                <input
                    type="text"
                    placeholder="Search photos by title..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                />

            </div>


            <div className="filter-buttons">

                <button
                    className={activeFilter === "all" ? "active" : ""}
                    onClick={() => setActiveFilter("all")}
                >
                    All Photos
                </button>

                <button
                    className={activeFilter === "favorites" ? "active" : ""}
                    onClick={() => setActiveFilter("favorites")}
                >
                    ❤️ Favorites
                </button>

            </div>

        </div>

    );

}

export default SearchBar;
