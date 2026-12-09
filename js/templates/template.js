export const header = `
  <header class="header">
    <div class="container header-content">
      <a class="logo" href="index.html">AT</a>

      <button class="menu-toggle" type="button"
        aria-label="Abrir menú"
        aria-expanded="false">
        ☰
      </button>

      <nav class="nav" aria-label="Navegación principal">
  <ul class="nav-links">
    <li><a href="index.html">Inicio</a></li>
    <li><a href="about.html">About</a></li>
    <li><a href="index.html#habilidades">Habilidades</a></li>
    <li><a href="recursos.html">Recursos</a></li>
    <li><a href="index.html#cheatsheets">Mis Cheatsheets</a></li>
    <li><a href="contacto.html">Contacto</a></li>
   </ul>
   </nav>

     <div id="weather-widget" class="weather-widget">
        <p>Cargando el tiempo...</p>
      </div>

      <button class="dark-mode-toggle" type="button"
        aria-label="Cambiar modo oscuro">
        ☾
      </button>
    </div>
    
  </header>
`;

export const footer = `
  <footer class="footer">
    <p>&copy; 2026 Mi página web - Ana Torralba</p>
  </footer>
`;
