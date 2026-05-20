const app = document.querySelector<HTMLDivElement>('#app');

if (app) {
  app.innerHTML = `
    <div class="card">
      <img src="/img/logo.svg" alt="Logo" class="logo" />
      <h1 class="title">Browser TypeScript App</h1>
      <p class="description">
        This page uses plain Sass and browser-ready TypeScript.
      </p>
      <div class="info-grid">
        <div class="info-card light">
          <p class="info-heading">Folder layout</p>
          <ul class="list">
            <li><strong>app/js</strong></li>
            <li><strong>app/sass</strong></li>
            <li><strong>public/img</strong></li>
          </ul>
        </div>
        <div class="info-card green">
          <p class="info-heading">Run</p>
          <p class="run-text">npm run dev</p>
        </div>
      </div>
    </div>
  `;
} else {
  console.error('App element not found');
}
