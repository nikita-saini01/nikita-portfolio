// Skills: har tool ka alag 3D cube
(function () {
  const grid = document.querySelector('#skills .more-grid, #skills .skills-grid');
  if (!grid || document.getElementById('logoStage')) return;

  const tools = {
    python: 'Python', cplusplus: 'C++', c: 'C', javascript: 'JavaScript', mysql: 'SQL',
    tensorflow: 'TensorFlow', pytorch: 'PyTorch', keras: 'Keras', scikitlearn: 'Scikit-learn', opencv: 'OpenCV',
    react: 'React', nextjs: 'Next.js', typescript: 'TypeScript', tailwindcss: 'Tailwind', vercel: 'Vercel',
    git: 'Git', github: 'GitHub', vscode: 'VS Code', jupyter: 'Jupyter', kaggle: 'Kaggle'
  };

  const style = document.createElement('style');
  style.textContent = `
    #logoStage { display:grid; grid-template-columns:repeat(auto-fill,minmax(150px,1fr)); gap:56px 16px; margin-top:56px; }
    .tool { display:flex; flex-direction:column; align-items:center; gap:30px; perspective:700px; animation:bob 4s ease-in-out infinite alternate; }
    .cube { position:relative; width:80px; height:80px; transform-style:preserve-3d; animation:spin 12s linear infinite; }
    .face { position:absolute; inset:0; display:grid; place-items:center; border-radius:12px; background:#17171b; border:1px solid rgba(217,185,140,.4); }
    .face img { width:46px; height:46px; }
    .tool span { font-family:var(--mono); font-size:.85rem; color:var(--text-dim); }
    .tool:hover .cube { animation:none; transform:rotateX(-18deg) rotateY(-28deg) scale(1.25); }
    .tool:hover .face { border-color:#d9b98c; box-shadow:0 0 24px rgba(217,185,140,.45); }
    .tool:hover span { color:var(--warm); }
    @keyframes spin { from { transform:rotateX(-18deg) rotateY(0) } to { transform:rotateX(-18deg) rotateY(360deg) } }
    @keyframes bob { from { translate:0 -8px } to { translate:0 8px } }
  `;
  document.head.appendChild(style);

  const stage = document.createElement('div');
  stage.id = 'logoStage';
  const faces = ['rotateY(0deg)', 'rotateY(90deg)', 'rotateY(180deg)', 'rotateY(-90deg)', 'rotateX(90deg)', 'rotateX(-90deg)'];

  Object.entries(tools).forEach(([id, name], i) => {
    const invert = ['github', 'vercel', 'nextjs'].includes(id) ? 'filter:invert(1)' : '';
    const tool = document.createElement('div');
    tool.className = 'tool';
    tool.style.animationDelay = `${-i * .7}s`;
    tool.innerHTML = '<div class="cube">' + faces.map(f =>
      `<div class="face" style="transform:${f} translateZ(40px)"><img src="https://cdn.jsdelivr.net/npm/devicon@2.16.0/icons/${id}/${id}-original.svg" alt="" style="${invert}"></div>`
    ).join('') + `</div><span>${name}</span>`;
    tool.querySelector('.cube').style.animationDelay = `${-i * 1.3}s`;
    stage.appendChild(tool);
  });

  grid.after(stage);
  grid.style.display = 'none';
})();
