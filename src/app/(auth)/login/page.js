'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import styles from './login.module.css';

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const handleLogin = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');

    // Mock login for now
    setTimeout(() => {
      if (email && password) {
        router.push('/dashboard');
      } else {
        setError('Por favor, ingresa tu email y contraseña');
        setIsLoading(false);
      }
    }, 1000);
  };

  return (
    <div className={styles.container}>
      <div className={styles.leftPanel}>
        <div className={styles.leftContent}>
          <div className={styles.logoContainer}>
            <Image 
              src="/logo-ptv-white.png" 
              alt="PTV Telecom Logo" 
              width={240} 
              height={100} 
              priority
              style={{ objectFit: 'contain' }}
            />
          </div>
          <h1 className={styles.brandTitle}>Gestor PLV Distribución</h1>
          <p className={styles.brandSubtitle}>
            Plataforma integral para la gestión y solicitud de material para el punto de venta.
          </p>
        </div>
        <div className={styles.decorativeElements}>
          <div className={styles.fuchsiaCircle}></div>
          <div className={styles.turquoiseCircle}></div>
        </div>
      </div>

      <div className={styles.rightPanel}>
        <div className={styles.loginFormContainer}>
          <div className={styles.formHeader}>
            <h2>Bienvenido/a</h2>
            <p>Inicia sesión en tu cuenta para continuar</p>
          </div>

          {error && <div className={styles.errorBox}>{error}</div>}

          <form className={styles.form} onSubmit={handleLogin}>
            <div className={styles.formGroup}>
              <label htmlFor="email">Correo electrónico corporativo</label>
              <input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="ejemplo@ptvtelecom.com"
                required
              />
            </div>

            <div className={styles.formGroup}>
              <div className={styles.labelRow}>
                <label htmlFor="password">Contraseña</label>
                <Link href="#" className={styles.forgotPassword}>
                  ¿Olvidaste tu contraseña?
                </Link>
              </div>
              <input
                id="password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                required
              />
            </div>

            <button 
              type="submit" 
              className={`${styles.submitBtn} ${isLoading ? styles.loading : ''}`}
              disabled={isLoading}
            >
              {isLoading ? 'Iniciando sesión...' : 'Iniciar sesión'}
            </button>
          </form>

          <div className={styles.formFooter}>
            <p>¿No tienes cuenta? <Link href="/registro" className={styles.registerLink}>Solicitar acceso</Link></p>
          </div>
        </div>
      </div>
    </div>
  );
}
