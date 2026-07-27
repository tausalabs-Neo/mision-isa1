// <image-slot> — casilla de foto/video de SOLO LECTURA. El contenido se fija
// mediante los atributos "default" (ruta a una imagen o video local) o
// "youtube" (ID de un video de YouTube). No permite subir, arrastrar ni
// reemplazar nada desde la página — el único lugar donde se cambia el
// contenido es editando estos atributos en el HTML.
function isVideoSrc(src) {
  return /\.(mp4|webm|mov|m4v)(\?|#|$)/i.test(src);
}
class ImageSlot extends HTMLElement {
  connectedCallback() {
    this.style.display = this.style.display || 'block';
    this.style.position = 'relative';
    this.style.overflow = 'hidden';
    if (!this.style.borderRadius) {
      const shape = this.getAttribute('shape') || 'rounded';
      this.style.borderRadius = shape === 'circle' || shape === 'pill' ? '999px' : shape === 'rounded' ? '12px' : '0';
    }
    this._render();
  }

  _render() {
    const fit = this.getAttribute('fit') || 'cover';
    const youtubeId = this.getAttribute('youtube');
    const src = this.getAttribute('default') || '';

    if (youtubeId) {
      this.innerHTML =
        '<iframe src="https://www.youtube-nocookie.com/embed/' + youtubeId + '" ' +
        'style="width:100%;height:100%;display:block;border:0;" ' +
        'title="Video de YouTube" loading="lazy" ' +
        'allow="accelerometer; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>';
    } else if (src && isVideoSrc(src)) {
      this.innerHTML = '<video src="' + src + '" style="width:100%;height:100%;object-fit:' + fit + ';display:block;" controls muted loop playsinline></video>';
    } else if (src) {
      this.innerHTML = '<img src="' + src + '" alt="" style="width:100%;height:100%;object-fit:' + fit + ';display:block;">';
    } else {
      this.innerHTML =
        '<div style="width:100%;height:100%;min-height:60px;background:linear-gradient(160deg,#5a2f1c,#b56a3a);"></div>';
    }
  }
}
customElements.define('image-slot', ImageSlot);
