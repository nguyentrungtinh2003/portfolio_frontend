import { useEffect, useState } from "react";
import data from "../../data.json";
import {FaEye, FaCheckCircle} from "react-icons/fa";

const skillMap = new Map(data.skills.map((s) => [s.id, s]));

const TYPE_LABEL = {
  certification: "Certification",
  badge: "Skill badge",
  completion: "Course completion",
};

const FILTERS = [
  { key: "all", label: "All" },
  { key: "certification", label: "Certifications" },
  { key: "badge", label: "Badges" },
  { key: "completion", label: "Courses" },
];

const clamp2 = {
  display: "-webkit-box",
  WebkitLineClamp: 2,
  WebkitBoxOrient: "vertical",
  overflow: "hidden",
};

function TypeBadge({ type }) {
  return (
    <span
      className={`badge ${
        type === "certification"
          ? "bg-warning text-dark"
          : "border border-warning text-warning"
          } rounded-pill`}
    >
      {TYPE_LABEL[type] ?? type}
    </span>
  );
}

function SkillTags({ ids = [] }) {
  const skills = ids.map((id) => skillMap.get(id)).filter(Boolean);
  if (!skills.length) return null;
  return (
    <div className="d-flex flex-wrap gap-2">
      {skills.map((s) => (
        <span
          key={s.id}
          className="badge rounded-pill border border-warning text-warning d-flex align-items-center gap-1 px-2 py-1"
        >
          {s.img && <img src={s.img} alt="" style={{ width: 18, height: 18 }} />}
          {s.name}
        </span>
      ))}
    </div>
  );
}

function VerifyLink({ url, className = "" }) {
  if (!url) return null;
  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className={`btn btn-sm btn-outline-success rounded-pill px-3 ${className}`}
     >
      <FaCheckCircle size={14} /> Verify
    </a>
  );
}

function CertCard({ cert, onOpen }) {
  return (
    <div className="card h-100 bg-secondary bg-opacity-25 border-0 border-start border-warning border-4 shadow">
      <div className="card-body p-4 d-flex flex-column gap-3">
        <div className="d-flex align-items-center gap-3">
          {cert.image && (
            <img
              src={cert.image}
              alt={cert.name}
              className="bg-white rounded p-1 flex-shrink-0"
              style={{ width: 80, height: 80, objectFit: "contain" }}
            />
          )}
          <div>
            <h5 className="fw-bold text-warning mb-1">{cert.name}</h5>
            <h6 className="text-light mb-0">{cert.issuer}</h6>
          </div>
        </div>

        <div className="d-flex flex-wrap align-items-center gap-2">
          <TypeBadge type={cert.type} />
          {cert.date && (
            <span className="text-light small">Issued {cert.date}</span>
          )}
        </div>

        {cert.description && (
          <p className="text-light small mb-0" style={clamp2}>
            {cert.description}
          </p>
        )}

        <SkillTags ids={cert.skillIds} />

        <div className="mt-auto d-flex flex-wrap gap-2 pt-1">
          <button
            className="btn btn-sm btn-outline-light rounded-pill px-3"
            onClick={() => onOpen(cert)}
          >
            <FaEye /> View
          </button>
          {/* <VerifyLink url={cert.verifyUrl} /> */}
        </div>
      </div>
    </div>
  );
}

function CertModal({ cert, onClose }) {
  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [onClose]);

  return (
    <div
      className="modal d-block"
      style={{ background: "rgba(0,0,0,0.85)", overflowY: "auto" }}
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={cert.name}
    >
      <div
        className="modal-dialog modal-dialog-centered modal-lg"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="modal-content bg-dark text-white border border-warning">
          <div className="modal-header border-secondary">
            <div>
              <h5 className="modal-title fw-bold text-warning">{cert.name}</h5>
              <div className="text-light small">{cert.issuer}</div>
            </div>
            <button
              type="button"
              className="btn-close btn-close-white"
              aria-label="Close"
              onClick={onClose}
            />
          </div>

          <div className="modal-body d-flex flex-column gap-3">
            {cert.image && (
              <img
                src={cert.image}
                alt={cert.name}
                className="bg-white rounded p-2 mx-auto"
                style={{ maxWidth: "100%", maxHeight: 360, objectFit: "contain" }}
              />
            )}

            <div className="d-flex flex-wrap align-items-center gap-2">
              <TypeBadge type={cert.type} />
              {cert.date && (
                <span className="text-light small">Issued {cert.date}</span>
              )}
            </div>

            {cert.description && (
              <p className="text-light mb-0" style={{ whiteSpace: "pre-line" }}>
                {cert.description}
              </p>
            )}

            <SkillTags ids={cert.skillIds} />
          </div>

          <div className="modal-footer border-secondary">
            <VerifyLink url={cert.verifyUrl} />
            <button className="btn btn-sm btn-outline-warning rounded-pill px-3" onClick={onClose}>
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function MyCertifications() {
  const [filter, setFilter] = useState("all");
  const [selected, setSelected] = useState(null);

  const list = data.certifications.filter(
    (c) => filter === "all" || c.type === filter
  );

  return (
    <section id="MyCertifications" className="bg-dark text-white py-5">
      <div className="container">
        <h1 className="fw-bold text-warning mb-4 text-center">
          Certifications &amp; Badges
        </h1>

        <div className="d-flex flex-wrap justify-content-center gap-2 mb-5">
          {FILTERS.map((f) => (
            <button
              key={f.key}
              onClick={() => setFilter(f.key)}
              className={`btn rounded-pill px-3 ${
                filter === f.key ? "btn-warning" : "btn-outline-warning"
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>

        <div className="row justify-content-center">
          <div className="col-lg-10">
            <div className="row g-4">
              {list.map((cert) => (
                <div key={cert.id} className="col-12 col-md-6">
                  <CertCard cert={cert} onOpen={setSelected} />
                </div>
              ))}

              {list.length === 0 && (
                <p className="text-center text-light">
                  No items in this category yet.
                </p>
              )}
            </div>
          </div>
        </div>
      </div>

      {selected && (
        <CertModal cert={selected} onClose={() => setSelected(null)} />
      )}
    </section>
  );
}