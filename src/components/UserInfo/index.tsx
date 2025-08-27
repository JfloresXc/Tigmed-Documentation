import React from 'react';
import { useKeycloak } from '../../keycloak';
import styles from './styles.module.css';

const UserInfo: React.FC = () => {
  const { isAuthenticated, userInfo, logout } = useKeycloak();

  if (!isAuthenticated || !userInfo) {
    return null;
  }

  return (
    <div className={styles.userInfo}>
      <div className={styles.userDetails}>
        <span className={styles.userName}>
          {userInfo.firstName} {userInfo.lastName}
        </span>
        <span className={styles.userEmail}>
          {userInfo.email}
        </span>
      </div>
      <button 
        className={styles.logoutButton}
        onClick={logout}
        title="Cerrar sesión"
      >
        Salir
      </button>
    </div>
  );
};

export default UserInfo;