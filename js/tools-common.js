/**
 * Shared helpers for umarsofiyaan.github.io enterprise tool subpages
 */
window.ToolsUI = {
  copyText(text, btn) {
    navigator.clipboard.writeText(text).then(() => {
      this.toast('Copied to clipboard');
      if (btn) {
        const orig = btn.textContent;
        btn.textContent = 'Copied!';
        setTimeout(() => { btn.textContent = orig; }, 1600);
      }
    });
  },
  downloadFile(filename, content, mime = 'text/plain') {
    const blob = new Blob([content], { type: mime });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
    this.toast(`Downloaded ${filename}`);
  },
  toast(msg) {
    let el = document.getElementById('tool-toast');
    if (!el) {
      el = document.createElement('div');
      el.id = 'tool-toast';
      el.className = 'tool-toast';
      document.body.appendChild(el);
    }
    el.textContent = msg;
    el.classList.add('show');
    clearTimeout(this._t);
    this._t = setTimeout(() => el.classList.remove('show'), 2200);
  },
  escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  },
  initNavAndCursor() {
    const nav = document.getElementById('nav');
    if (nav) {
      window.addEventListener('scroll', () => nav.classList.toggle('nav-scrolled', window.scrollY > 40), { passive: true });
    }
    // Lightweight ambient particle canvas matching main portfolio
    const canvas = document.getElementById('three-canvas');
    if (canvas && typeof THREE !== 'undefined' && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      const scene = new THREE.Scene();
      const cam = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
      cam.position.z = 50;
      const ren = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
      ren.setSize(window.innerWidth, window.innerHeight);
      ren.setPixelRatio(Math.min(devicePixelRatio, 2));
      const pGeo = new THREE.BufferGeometry();
      const cnt = 260;
      const pos = new Float32Array(cnt * 3);
      for (let i = 0; i < cnt * 3; i += 3) {
        pos[i] = (Math.random() - 0.5) * 120;
        pos[i + 1] = (Math.random() - 0.5) * 90;
        pos[i + 2] = (Math.random() - 0.5) * 80;
      }
      pGeo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
      const pts = new THREE.Points(pGeo, new THREE.PointsMaterial({ size: 0.28, color: 0x6366f1, transparent: true, opacity: 0.3 }));
      scene.add(pts);
      (function anim() {
        requestAnimationFrame(anim);
        pts.rotation.y += 0.0004;
        ren.render(scene, cam);
      })();
      window.addEventListener('resize', () => {
        cam.aspect = window.innerWidth / window.innerHeight;
        cam.updateProjectionMatrix();
        ren.setSize(window.innerWidth, window.innerHeight);
      });
    }
  }
};
document.addEventListener('DOMContentLoaded', () => window.ToolsUI.initNavAndCursor());
