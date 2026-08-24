import React, { useState, useEffect } from "react";
import 'bootstrap/dist/css/bootstrap.min.css';
import logo from "/bakissi.png"
import axios from "axios";

export default function RechercheInterStructures() {
  const [recherche, setRecherche] = useState("");
  const [ville, setVille] = useState("");
  const [villes, setVilles] = useState([]);
  const [resultats, setResultats] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const API_BASE_URL = "https://pharmacie-production-9a16.up.railway.app/api";

  useEffect(() => {
    const fetchStructures = async () => {
      try {
        const response = await axios.get(`${API_BASE_URL}/recherche/structures`);
        if (Array.isArray(response.data)) {
          const uniqueVilles = [
            ...new Set(
              response.data
                .map((s) => s.ville)
                .filter((v) => v && v.trim() !== "")
            ),
          ].sort();

          setVilles(uniqueVilles);
        }
      } catch (err) {
        console.error("Erreur lors de la récupération des structures:", err);
      }
    };

    fetchStructures();
  }, []);

  useEffect(() => {
    if (recherche.trim() === "" && !ville) {
      setResultats([]);
      return;
    }

    const delayDebounceFn = setTimeout(() => {
      effectuerRecherche();
    }, 400);

    return () => clearTimeout(delayDebounceFn);
  }, [recherche, ville]);

  const effectuerRecherche = async () => {
    if (recherche.trim() === "") return;
    setLoading(true);
    setError("");
    try {
      const response = await axios.get(
        `${API_BASE_URL}/recherche/rechercher-produit?q=${encodeURIComponent(
          recherche
        )}&ville=${encodeURIComponent(ville)}`
      );
      if (Array.isArray(response.data)) {
        setResultats(response.data);
      } else {
        setResultats([]);
      }
    } catch (err) {
      console.error(err);
      setError("Service temporairement indisponible. Veuillez réessayer ultérieurement.");
    } finally {
      setLoading(false);
    }
  };

  const styles = {
    heroSection: {
      backgroundImage: `linear-gradient(rgba(10, 37, 64, 0.85), rgba(10, 37, 64, 0.95)), url('https://images.unsplash.com/photo-1586015555751-63bb77f4322a?q=80&w=1920')`,
      backgroundSize: 'cover',
      backgroundPosition: 'center',
      padding: '100px 0',
      color: '#ffffff',
      borderBottom: '4px solid #00d28a'
    },
    searchCard: {
      marginTop: '-50px',
      zIndex: 10,
      position: 'relative',
      borderRadius: '16px',
      boxShadow: '0 15px 35px rgba(0,0,0,0.1)'
    },
    corporateCard: {
      borderRadius: '12px',
      border: 'none',
      boxShadow: '0 5px 15px rgba(0,0,0,0.05)',
      transition: 'transform 0.2s ease-in-out'
    },
    badgeStock: {
      backgroundColor: '#e6f9f1',
      color: '#00d28a',
      fontWeight: '600'
    },
    footer: {
      backgroundColor: '#0a2540',
      color: '#a0aec0',
      borderTop: '3px solid #00d28a'
    }
  };

  return (
    <div className="bg-light min-vh-100 d-flex flex-column justify-content-between">
      {/* CORPS PRINCIPAL */}
      <div>
        {/* BANNIÈRE HERO */}
        <div style={styles.heroSection} className="text-center">
          <div className="container">
            <span className="badge bg-success mb-3 text-uppercase px-3 py-2 tracking-wider" style={{ letterSpacing: '1px' }}>
              Portail Institutionnel Inter-Filiales
            </span>
            <img src="" alt="" srcset="" />
            <h1 className="display-4 fw-bold mb-3">BAKISSI</h1>
            <p className="lead mx-auto opacity-75" style={{ maxWidth: "700px" }}>
              Localisez instantanément la disponibilité des molécules et dispositifs médicaux certifiés au sein de notre réseau de structures.
            </p>
          </div>
        </div>

        {/* FORMULAIRE DE RECHERCHE */}
        <div className="container pb-5">
          <div className="row justify-content-center">
            <div className="col-lg-10">
              <div className="card border-0" style={styles.searchCard}>
                <div className="card-body p-4">
                  <div className="row g-2">
                    
                    {/* SELECTEUR DE VILLE */}
                    <div className="col-md-4">
                      <div className="input-group input-group-lg border rounded-3 overflow-hidden shadow-sm h-100">
                        <span className="input-group-text bg-white border-0 text-muted ps-3 pe-2">
                          📍
                        </span>
                        <select
                          className="form-select border-0 fs-6 bg-white shadow-none"
                          value={ville}
                          onChange={(e) => setVille(e.target.value)}
                        >
                          <option value="">Toutes les villes</option>
                          {villes.map((v, index) => (
                            <option key={index} value={v}>
                              {v}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    {/* INPUT TEXTE DE RECHERCHE */}
                    <div className="col-md-8">
                      <div className="input-group input-group-lg border rounded-3 overflow-hidden shadow-sm">
                        <span className="input-group-text bg-white border-0 text-muted px-3">
                          {loading ? (
                            <div className="spinner-border spinner-border-sm text-success" role="status"></div>
                          ) : (
                            <i className="fs-5 text-secondary">🔍</i>
                          )}
                        </span>
                        <input
                          type="text"
                          className="form-control border-0 ps-0 py-3 fs-6 bg-white shadow-none"
                          placeholder="Entrez le nom d'un médicament, d'un lot ou d'une molécule..."
                          value={recherche}
                          onChange={(e) => setRecherche(e.target.value)}
                        />
                      </div>
                    </div>

                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* ERREURS */}
          {error && (
            <div className="row justify-content-center mt-4">
              <div className="col-lg-8 alert alert-danger border-0 shadow-sm d-flex align-items-center">
                <span className="me-2">⚠️</span> {error}
              </div>
            </div>
          )}

          {/* RÉSULTATS */}
          <div className="mt-5">
            {resultats.length > 0 ? (
              <>
                <div className="d-flex justify-content-between align-items-center mb-4">
                  <h4 className="fw-bold text-dark mb-0">Résultats correspondants ({resultats.length})</h4>
                  <span className="text-muted small">Mise à jour automatique en temps réel</span>
                </div>
                
                <div className="row">
                  {resultats.map((item, index) => (
                    <div className="col-md-6 col-lg-4 mb-4" key={index}>
                      <div className="card h-100" style={styles.corporateCard}>
                        <div className="card-header bg-white pt-4 border-0 pb-0">
                          <div className="d-flex align-items-center mb-2">
                            <div className="rounded-circle bg-primary bg-opacity-10 p-2 text-primary me-2 d-flex align-items-center justify-content-center" style={{ width: "40px", height: "40px" }}>
                              🏢
                            </div>
                            <div>
                              <h5 className="fw-bold text-dark mb-0 fs-6">{item.nom_structure || "Pharmacie"}</h5>
                              <span className="text-uppercase tracking-wider text-muted" style={{ fontSize: '10px', fontWeight: '700' }}>
                                {item.ville_structure || "Établissement Agréé"}
                              </span>
                            </div>
                          </div>
                          
                          <div className="ps-5 pt-1 small text-muted">
                            {item.adresse_structure && <div className="mb-1">📍 {item.adresse_structure}</div>}
                            {item.telephone_structure && <div>📞 {item.telephone_structure}</div>}
                          </div>
                        </div>

                        <div className="card-body px-4 py-3">
                          <hr className="text-muted opacity-25 my-3" />
                          
                          <div className="d-flex justify-content-between align-items-center mb-3">
                            <span className="fw-bold text-dark fs-5">{item.nom_produit}</span>
                            <span className="badge bg-dark text-white px-3 py-2 rounded-pill fs-6 fw-bold">
                              {item.prix_vente_unitaire ? parseFloat(item.prix_vente_unitaire).toLocaleString() : 0} FCFA
                            </span>
                          </div>

                          <div className="p-3 rounded-3 mb-3 d-flex justify-content-between align-items-center" style={styles.badgeStock}>
                            <span className="small text-uppercase tracking-wide fw-bold">Stock Disponible</span>
                            <span className="fs-5 fw-bold">{item.stock_total || 0} U</span>
                          </div>

                          <div className="mt-2">
                            <p className="text-uppercase tracking-wider text-muted fw-bold mb-2" style={{ fontSize: '11px' }}>Lots Traçables en Rayon</p>
                            <div className="bg-light rounded-3 p-2">
                              <ul className="list-group list-group-flush small">
                                {Array.isArray(item.lots) && item.lots.filter(Boolean).map((lot, idx) => (
                                  <li className="list-group-item d-flex justify-content-between align-items-center px-2 py-2 bg-transparent border-0 small" key={idx}>
                                    <span className="text-secondary">📦 N° <code>{lot.id_lot || 'N/A'}</code></span>
                                    <div className="d-flex align-items-center">
                                      <span className="badge bg-secondary bg-opacity-20 text-dark me-2">{lot.quantite || 0} u</span>
                                      <span className="badge bg-warning text-dark font-monospace fw-normal" style={{ fontSize: '11px' }}>
                                        ⏳ {lot.date_peremption ? new Date(lot.date_peremption).toLocaleDateString("fr-FR") : 'N/A'}
                                      </span>
                                    </div>
                                  </li>
                                ))}
                              </ul>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </>
            ) : (
              recherche.trim() !== "" && !loading && (
                <div className="row justify-content-center mt-5">
                  <div className="col-lg-6 text-center card p-5 border-0 shadow-sm rounded-3 bg-white">
                    <div className="fs-1 mb-3">📦</div>
                    <h4 className="fw-bold text-dark mb-2">Aucune ressource disponible</h4>
                    <p className="text-muted mb-0">
                      Ce produit est en rupture de stock globale ou n'est pas disponible pour la ville sélectionnée.
                    </p>
                  </div>
                </div>
              )
            )}
          </div>
        </div>
      </div>

      {/* PIED DE PAGE (FOOTER) */}
      <footer style={styles.footer} className="pt-5 pb-4 mt-auto">
        <div className="container">
          <div className="row g-4 mb-4">
            
            {/* Colonne 1 : Présentation */}
            <div className="col-lg-4 col-md-6">
              <h5 className="text-white fw-bold mb-3 d-flex align-items-center">
                <span className="bg-success text-white rounded-circle d-inline-flex align-items-center justify-content-center me-2" style={{ width: '28px', height: '28px', fontSize: '14px' }}>💊</span>
                BAKISSI
              </h5>
              <p className="small lh-base mb-3">
                Plateforme centrale inter-filiales dédiée à la consultation en temps réel des stocks pharmaceutiques et des produits de santé certifiés.
              </p>
              <div className="d-flex align-items-center gap-2">
                <span className="badge bg-success bg-opacity-20 text-success border border-success border-opacity-25 px-2 py-1 small">
                  ● Réseau Actif
                </span>
                <span className="badge bg-light bg-opacity-10 text-light px-2 py-1 small">
                  ISO 9001 Certifié
                </span>
              </div>
            </div>

            {/* Colonne 2 : Accès rapide */}
            <div className="col-lg-4 col-md-6 ps-lg-5">
              <h6 className="text-white fw-bold text-uppercase tracking-wider mb-3 small">Accès Rapide</h6>
              <ul className="list-unstyled small mb-0">
                <li className="mb-2"><a href="#search" className="text-decoration-none text-reset hover-white">Recherche Multi-Structures</a></li>
                <li className="mb-2"><a href="#structures" className="text-decoration-none text-reset hover-white">Répertoire des Officines</a></li>
                <li className="mb-2"><a href="#support" className="text-decoration-none text-reset hover-white">Support Technique & Signalement</a></li>
              </ul>
            </div>

            {/* Colonne 3 : Assistance & Contact */}
            <div className="col-lg-4 col-md-12">
              <h6 className="text-white fw-bold text-uppercase tracking-wider mb-3 small">Urgence & Assistance</h6>
              <p className="small mb-2">Pour toute demande d'approvisionnement urgent entre structures :</p>
              <div className="bg-white bg-opacity-10 p-3 rounded-3 text-white">
                <div className="fw-bold small mb-1">📞 Central Pharmacie :</div>
                <div className="fs-6 font-monospace text-success fw-bold">+242 06 000 00 00</div>
              </div>
            </div>

          </div>

          <hr className="border-secondary opacity-25 my-4" />

          {/* Mentions bas de page */}
          <div className="row align-items-center small">
            <div className="col-md-6 text-center text-md-start mb-2 mb-md-0">
              © {new Date().getFullYear()} BAKISSI - Tous droits réservés. Système de Gestion Réseau.
            </div>
            <div className="col-md-6 text-center text-md-end">
              <span className="me-3">Sécurité & Traçabilité</span>
              <span>Propulsé par Railway & PostgreSQL</span>
            </div>
          </div>
        </div>
      </footer>

    </div>
  );
}