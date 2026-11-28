import { useUser } from './UserContext';
import { Trash2, MapPin } from 'lucide-react';
import './Favorites.css'

export default function Favorites() {
  const { favorites, toggleFavorite } = useUser();

  return (
    <div className="favorites-page">
      
      <div className="page-header">
        <h1>Your Saved Universities</h1>
        <p>{favorites.length} institutions saved</p>
      </div>

      <div className="fav-grid">
        {favorites.map(uni => (
          <div key={uni.id} className="fav-card">
            <div>
              <h3>{uni.name}</h3>
              <p><MapPin size={14}/> {uni.location}</p>
            </div>
            <button className="btn-remove" onClick={() => toggleFavorite(uni)}><Trash2 size={20}/></button>
          </div>
        ))}
      </div>

    </div>
  );
}
