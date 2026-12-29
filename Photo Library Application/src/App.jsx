
import { useState } from 'react';

import './App.css';

import Navbar from './components/Navbar';
import SearchBar from './components/SearchBar';
import PhotoCard from './components/PhotoCard';
import PhotoForm from './components/PhotoForm';
import PhotoDetails from './components/PhotoDetails';

function App() {

    // Initial photo data
    const initialPhotos = [
        {
            id: 1,
            title: "Beautiful Mountains",
            imageUrl: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=800"
        },
        {
            id: 2,
            title: "Nature Landscape",
            imageUrl: "https://images.unsplash.com/photo-1470770841072-f978cf4d019e?w=800"
        },
        {
            id: 3,
            title: "Ocean View",
            imageUrl: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800"
        },
        {
            id: 4,
            title: "Forest Beauty",
            imageUrl: "https://images.unsplash.com/photo-1448375240586-882707db888b?w=800"
        },
        {
            id: 5,
            title: "City View",
            imageUrl: "https://images.unsplash.com/photo-1519501025264-65ba15a82390?w=800"
        },
        {
            id: 6,
            title: "Desert Landscape",
            imageUrl: "https://images.unsplash.com/photo-1509316785289-025f5b846b35?w=800"
        }
    ];

    // State management
    const [photos, setPhotos] = useState(initialPhotos);

    const [favorites, setFavorites] = useState([]);

    const [search, setSearch] = useState("");

    const [showForm, setShowForm] = useState(false);

    const [activeFilter, setActiveFilter] = useState("all");

    const [selectedPhoto, setSelectedPhoto] = useState(null);


    // Add new photo
    const addPhoto = (newPhoto) => {

        setPhotos((prevPhotos) => [
            ...prevPhotos,
            {
                id: Date.now(),
                ...newPhoto
            }
        ]);

        setShowForm(false);

    };


    // Delete photo
    const deletePhoto = (id) => {

        setPhotos((prevPhotos) =>
            prevPhotos.filter((photo) => photo.id !== id)
        );

        setFavorites((prevFavorites) =>
            prevFavorites.filter((photoId) => photoId !== id)
        );

        if (selectedPhoto?.id === id) {
            setSelectedPhoto(null);
        }

    };


    // Add or remove favorite
    const toggleFavorite = (id) => {

        setFavorites((prevFavorites) => {

            if (prevFavorites.includes(id)) {

                return prevFavorites.filter(
                    (photoId) => photoId !== id
                );

            }

            return [...prevFavorites, id];

        });

    };


    // Search and filter photos
    const filteredPhotos = photos.filter((photo) => {

        const matchesSearch = photo.title
            .toLowerCase()
            .includes(search.toLowerCase());

        const matchesFilter =
            activeFilter === "all" ||
            favorites.includes(photo.id);

        return matchesSearch && matchesFilter;

    });


    return (

        <div className="app">

            {/* Navbar */}

            <Navbar totalPhotos={photos.length} />


            <main className="main-container">

                {/* Heading Section */}

                <div className="heading-section">

                    <div>

                        <h1>My Photos</h1>

                        <p>
                            Organize and manage your favorite memories.
                        </p>

                    </div>

                    <button
                        className="add-photo-btn"
                        onClick={() => setShowForm(true)}
                    >
                        + Add Photo
                    </button>

                </div>


                {/* Search and Filter */}

                <SearchBar
                    search={search}
                    setSearch={setSearch}
                    activeFilter={activeFilter}
                    setActiveFilter={setActiveFilter}
                />


                {/* Gallery Heading */}

                <div className="gallery-heading">

                    <h2>
                        {activeFilter === "all"
                            ? "All Photos"
                            : "Favorite Photos"}
                    </h2>

                    <span>
                        {filteredPhotos.length} photos
                    </span>

                </div>


                {/* Photo Grid */}

                {filteredPhotos.length > 0 ? (

                    <div className="photo-grid">

                        {filteredPhotos.map((photo) => (

                            <PhotoCard
                                key={photo.id}
                                photo={photo}
                                isFavorite={favorites.includes(photo.id)}
                                onToggleFavorite={toggleFavorite}
                                onDelete={deletePhoto}
                                onView={setSelectedPhoto}
                            />

                        ))}

                    </div>

                ) : (

                    <div className="empty-state">

                        <div className="empty-icon">📷</div>

                        <h3>No Photos Found</h3>

                        <p>
                            Try another search or add a new photo.
                        </p>

                    </div>

                )}


            </main>


            {/* Add Photo Form */}

            {showForm && (

                <PhotoForm
                    onAdd={addPhoto}
                    onClose={() => setShowForm(false)}
                />

            )}


            {/* Photo Details */}

            {selectedPhoto && (

                <PhotoDetails
                    photo={selectedPhoto}
                    isFavorite={favorites.includes(selectedPhoto.id)}
                    onClose={() => setSelectedPhoto(null)}
                />

            )}

        </div>

    );

}

export default App;
