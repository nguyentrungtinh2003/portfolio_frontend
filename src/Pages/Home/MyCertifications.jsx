import { useState } from "react";
import data from "../../data.json";

const skillMap = new Map(data.skills.map((s) => [s.id, s]));

// type trong data.json: "certification" | "badge" | "completion"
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

export default function MyCertifications() {
  const [preview, setPreview] = useState(null); // ảnh đang phóng to
  const [filter, setFilter] = useState("all");

  const list = data.certifications.filter(
    (c) => filter === "all" || c.type === filter
  );

  return (
    <section id="MyCertifications" className="bg-dark text-white py-5">
      <div className="container">
        <h1 className="fw-bold text-warning mb-4 text-center">
          Certifications &amp; Badges
        </h1>

        {/* Bộ lọc theo loại */}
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
                  <div className="card h-100 bg-secondary bg-opacity-25 border-0 border-start border-warning border-4 shadow">
                    <div className="card-body p-4 d-flex flex-column">
                      {/* Header: ảnh badge + tên + nơi cấp */}
                      <div className="d-flex align-items-center gap-3 mb-3">
                        {cert.image && (
                          <img
                            src={cert.image}
                            alt={cert.name}
                            className="bg-white rounded p-1 flex-shrink-0"
                            style={{
                              width: 96,
                              height: 96,
                              objectFit: "contain",
                              cursor: "zoom-in",
                            }}
                            onClick={() => setPreview(cert.image)}
                          />
                        )}
                        <div>
                          <h5 className="fw-bold text-warning mb-1">
                            {cert.name}
                          </h5>
                          <h6 className="text-light mb-0">{cert.issuer}</h6>
                        </div>
                      </div>

                      {/* Loại + ngày cấp */}
                      <div className="d-flex flex-wrap align-items-center gap-2 mb-3">
                        <span
                          className={`badge ${
                            cert.type === "certification"
                              ? "bg-warning text-dark"
                              : "border border-warning text-warning"
                          }`}
                        >
                          {TYPE_LABEL[cert.type] ?? cert.type}
                        </span>
                        {cert.date && (
                          <span className="text-light small">
                            Issued {cert.date}
                          </span>
                        )}
                      </div>

                      {cert.description && (
                        <p className="text-light">{cert.description}</p>
                      )}

                      {/* Skills (tùy chọn) */}
                      {cert.skillIds?.length > 0 && (
                        <div className="d-flex flex-wrap gap-2 mb-3">
                          {cert.skillIds.map((id) => {
                            const skill = skillMap.get(id);
                            if (!skill) return null;
                            return (
                              <span
                                key={id}
                                className="badge rounded-pill border border-warning text-warning d-flex align-items-center gap-1 px-2 py-1"
                              >
                                {skill.img && (
                                  <img
                                    src={skill.img}
                                    alt={skill.name}
                                    style={{ width: 18, height: 18 }}
                                  />
                                )}
                                {skill.name}
                              </span>
                            );
                          })}
                        </div>
                      )}

                      {/* Link xác thực */}
                      {cert.verifyUrl && (
                        <div className="mt-auto pt-2">
                          <a
                            href={cert.verifyUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="btn btn-outline-warning rounded-pill px-3"
                          >
                            Verify credential
                          </a>
                        </div>
                      )}
                    </div>
                  </div>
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

      {/* Lightbox phóng to ảnh */}
      {preview && (
        <div
          onClick={() => setPreview(null)}
          className="position-fixed top-0 start-0 w-100 h-100 d-flex justify-content-center align-items-center"
          style={{ background: "rgba(0,0,0,0.85)", zIndex: 1050, cursor: "zoom-out" }}
        >
          <img
            src={preview}
            alt="Preview"
            className="rounded shadow bg-white p-2"
            style={{ maxWidth: "90%", maxHeight: "90%" }}
          />
        </div>
      )}
    </section>
  );
}