// src/pages/Profile.jsx
/*
const Profile = () => {
  const userEmail = "usuario@ejemplo.com";
  
  const handleLogout = () => {
    // Por ahora, solo es una simulación de la funcionalidad de cierre de sesión
    console.log("Cerrando sesión para el usuario:", userEmail);
    alert("¡Has cerrado sesión!");
  };

  return (
    <div className="container mt-5">
      <div className="card">
        <div className="card-body">
          <h2 className="card-title">Perfil de Usuario</h2>
          <p className="card-text">
            <strong>Email:</strong> {userEmail}
          </p>
          <button onClick={handleLogout} className="btn btn-danger">
            Cerrar Sesión
          </button>
        </div>
      </div>
    </div>
  );
};

export default Profile;
*/
import { useContext, useEffect, useState } from 'react';
import { UserContext } from '../context/UserContext';

const Profile = () => {
  const { email, logout, getProfile } = useContext(UserContext);
  const [profileData, setProfileData] = useState(null);

  useEffect(() => {
    const fetchProfile = async () => {
      const data = await getProfile();
      if (data) {
        setProfileData(data);
      }
    };
    fetchProfile();
  }, [getProfile]);

  return (
    <div className="container mt-5">
      <div className="card">
        <div className="card-body">
          <h2 className="card-title">Perfil de Usuario</h2>
          {profileData ? (
            <>
              <p className="card-text">
                <strong>Email:</strong> {profileData.email}
              </p>
              <p className="card-text">
                <strong>Nombre:</strong> {profileData.name}
              </p>
              <p className="card-text">
                <strong>Apellido:</strong> {profileData.lastname}
              </p>
            </>
          ) : (
            <p className="card-text">Cargando datos del perfil...</p>
          )}
          <button onClick={logout} className="btn btn-danger">
            Cerrar Sesión
          </button>
        </div>
      </div>
    </div>
  );
};

export default Profile;