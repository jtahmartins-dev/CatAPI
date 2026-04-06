
import React, { useState } from 'react';
import './App.css';

export default function App() {
  const [showIntro, setShowIntro] = useState(true);
  const [config, setConfig] = useState({ tag: '', text: '', filter: '' });
  const [currentUrl, setCurrentUrl] = useState('https://cataas.com/cat');
  const [gallery, setGallery] = useState([]);
  const tags = ["cute", "orange", "black", "white", "funny", "sleepy"];
  

  const handleGenerate = () => {
  let url = `https://cataas.com/cat`;

  if (config.tag) url += `/${config.tag}`;

  if (config.text) url += `/says/${encodeURIComponent(config.text)}`;

  const params = new URLSearchParams();
  if (config.filter) params.append('filter', config.filter);
  
  const finalUrl = `${url}?${params.toString()}&unique=${Date.now()}`;
  
  setCurrentUrl(finalUrl);
};
  if (showIntro) {
    return (
      <div className="intro-container" onClick={() => setShowIntro(false)}>
        <video autoPlay muted onEnded={() => setShowIntro(false)} className="intro-video">
          <source src="./src/assets/videoAbertura.mp4" type="video/mp4" />
        </video>
        <button className="btn-skip-intro">Pular Abertura</button>
      </div>
    );
  }
  return (
    <div className="app-container">
      <img src="./src/assets/GatoSuperior.png" alt="" className="gato-decorativo" />
      
      <header>
        <img id='logoCat' src="./src/assets/MeowStudio.png" alt="Logo" />
      </header>

      {/* Painel de Controle Integrado */}
      <section className="control-panel">
        <div className="control-group">
          <label>Categoria:</label>
          <select onChange={(e) => setConfig({...config, tag: e.target.value})}>
            <option value="">Todas</option>
            {tags.map(t => <option key={t} value={t}>{t}</option>)}
          </select>
        </div>

        <div className="control-group">
          <label>Texto:</label>
          <input type="text" placeholder="Miau..." onChange={(e) => setConfig({...config, text: e.target.value})} />
        </div>

        <div className="control-group">
          <label>Filtro:</label>
          <select onChange={(e) => setConfig({...config, filter: e.target.value})}>
            <option value="">Original</option>
            <option value="mono">P&B</option>
            <option value="sepia">Sépia</option>
            <option value="blur">Blur</option>
          </select>
        </div>

        <button onClick={handleGenerate} className="btn-generate">Gerar Gato</button>
      </section>

      {/* Área do Gato Atual */}
      <div className="display-area">
        <img src={currentUrl} alt="Gato" className="featured-cat" />
        <button className="btn-save" onClick={() => setGallery([currentUrl, ...gallery])}>
          Salvar na Galeria
        </button>
      </div>

      {/* Galeria Integrada */}
      <section className="gallery-section">
        <h3 className="bungee">Minha Coleção</h3>
        <div className="grid-gallery">
          {gallery.map((url, i) => (
            <div key={i} className="gallery-card">
              <img src={url} alt="Salvo" />
              <button className="btn-remove" onClick={() => setGallery(gallery.filter(img => img !== url))}>Remover</button>
            </div>
          ))}

        </div>
      </section>
    </div>

  );
}