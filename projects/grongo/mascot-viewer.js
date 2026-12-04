const button = document.querySelector('#open-mascot-viewer');
const stage = document.querySelector('#mascot-stage');
const status = document.querySelector('#mascot-status');
const viewerModule = '../../assets/vendor/model-viewer.min.js';
const modelUrl = new URL('../../assets/grongo-inspector.glb', import.meta.url);

button.hidden = false;
button.addEventListener('click', loadModel);

async function loadModel() {
  button.disabled = true;
  status.textContent = 'Loading 3D model…';

  try {
    await import(viewerModule);
    const viewer = document.createElement('model-viewer');
    viewer.setAttribute('alt', 'Interactive 3D model of Grongo wearing a cap with a shield and check mark');
    viewer.setAttribute('camera-controls', '');
    viewer.setAttribute('disable-zoom', '');
    viewer.setAttribute('touch-action', 'pan-y');
    viewer.setAttribute('interaction-prompt', 'none');
    viewer.setAttribute('camera-orbit', '-7deg 87deg 105%');
    viewer.setAttribute('field-of-view', '29deg');
    viewer.setAttribute('environment-image', 'neutral');
    viewer.setAttribute('shadow-intensity', '.55');
    viewer.setAttribute('poster', stage.querySelector('img').src);

    viewer.addEventListener('poster-dismissed', () => {
      if (document.activeElement === document.body || document.activeElement === button) {
        // The bundled viewer handles arrow keys on its internal, tabbable image.
        viewer.shadowRoot?.querySelector('[role="img"][tabindex="0"]')?.focus();
      }
    }, { once: true });
    viewer.addEventListener('load', () => {
      button.hidden = true;
      status.textContent = 'Drag or use the arrow keys to rotate Grongo.';
    }, { once: true });
    viewer.addEventListener('error', () => {
      viewer.remove();
      stage.classList.remove('has-viewer');
      showError();
    }, { once: true });

    stage.classList.add('has-viewer');
    stage.append(viewer);
    viewer.src = modelUrl.href;
  } catch {
    showError();
  }
}

function showError() {
  button.hidden = false;
  button.disabled = false;
  status.textContent = 'The 3D viewer could not load. The model is available to download.';
}
