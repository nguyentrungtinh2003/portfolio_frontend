import { useState } from "react";
import data from "../../data.json";
import { FaCheckCircle } from "react-icons/fa";

const skillMap = new Map(data.skills.map((s) => [s.id, s]));

export default function Experience() {
  const [preview, setPreview] = useState(null); // ảnh đang phóng to
  const [openIds, setOpenIds] = useState(new Set()); // các card đang mở chi tiết

  const toggleDetails = (id) => {
    setOpenIds((prev) => {
      const next = new Set(prev);
      next.has(id) ? next.delete(id) : next.add(id);
      return next;
    });
  };

  return (
    <section id="MyExperience" className="bg-dark text-white py-5">
      <div className="container">
        <h1 className="fw-bold text-warning mb-5 text-center">My Experiences</h1>

        <div className="row justify-content-center">
          <div className="col-lg-10">
            {data.experiences.map((exp) => {
              const isOpen = openIds.has(exp.id);

              return (
                <div
                  key={exp.id}
                  className="card bg-secondary bg-opacity-25 border-0 border-start border-warning border-4 shadow mb-4"
                >
                  <div className="card-body p-4">
                    {/* Header: logo + vị trí + thời gian */}
                    <div className="d-flex flex-wrap justify-content-between align-items-center mb-3">
                      <div className="d-flex align-items-center gap-3">
                        {exp.logo && (
                          <img
                            src={exp.logo}
                            alt={exp.company}
                            className="bg-white rounded p-1"
                            style={{ width: 64, height: 64, objectFit: "contain" }}
                          />
                        )}
                        <div>
                          <h4 className="fw-bold text-warning mb-1">{exp.position}</h4>
                          <h6 className="text-light mb-0">{exp.company}</h6>
                        </div>
                      </div>
                      <span className="badge bg-warning rounded-pill text-dark fs-6 mt-2 mt-md-0">
                        {exp.period}
                      </span>
                    </div>

                    {/* Skills có icon (luôn hiển thị) */}
                    <div className="d-flex flex-wrap gap-2 mb-3">
                      {exp.skillIds.map((id) => {
                        const skill = skillMap.get(id);
                        if (!skill) return null;
                        return (
                          <button
                          type="button"
                            key={id}
                            className="btn btn-outline-warning rounded-pill d-flex align-items-center gap-2 px-2 py-2"
                         
                          >
                            {skill.img && (
                              <img
                                src={skill.img}
                                alt={skill.name}
                                style={{ width: 30, height: 30 }}
                              />
                            )}
                            {skill.name}
                          </button>
                        );
                      })}
                    </div>

                    {/* Nút View details / Hide details */}
                    <button
                      type="button"
                      className="btn btn-outline-light rounded-pill fw-semibold px-4"
                      onClick={() => toggleDetails(exp.id)}
                      aria-expanded={isOpen}
                    >
                      {isOpen ? "Hide Details ▲" : "View Details ▼"}
                    </button>

                    {/* Phần chi tiết: chỉ hiện khi bấm */}
                    {isOpen && (
                      <div className="mt-4 pt-3 border-top border-secondary">
                        <p className="text-light">{exp.description}</p>

                        <ul className="list-unstyled text-light">
                          {exp.responsibilities.map((item, i) => (
                           <li key={i} className="d-flex align-items-start gap-2 mb-2">
                              <FaCheckCircle className="text-warning mt-1 flex-shrink-0" />
                                <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                        {/* Ảnh minh họa WMS */}
                        {exp.images?.length > 0 && (
                          <div className="row g-3 mt-2">
                            {exp.images.map((src, i) => (
                              <div key={i} className="col-6 col-md-4">
                                <img
                                  src={src}
                                  alt={`WMS screenshot ${i + 1}`}
                                  className="img-fluid rounded shadow-sm border border-secondary"
                                  style={{
                                    height: 160,
                                    width: "100%",
                                    objectFit: "cover",
                                    cursor: "zoom-in",
                                  }}
                                  onClick={() => setPreview(src)}
                                />
                              </div>
                            ))}
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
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
            className="rounded shadow"
            style={{ maxWidth: "90%", maxHeight: "90%" }}
          />
        </div>
      )}
    </section>
  );
}