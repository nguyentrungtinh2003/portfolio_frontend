import { useState } from "react";
import data from "../../data.json";

const skillMap = new Map(data.skills.map((s) => [s.id, s]));

export default function Experience() {
  const [preview, setPreview] = useState(null); // ảnh đang phóng to

  return (
    <section id="MyExperience" className="bg-dark text-white py-5">
      <div className="container">
        <h1 className="fw-bold text-warning mb-5 text-center">My Experiences</h1>

        <div className="row justify-content-center">
          <div className="col-lg-10">
            {data.experiences.map((exp) => (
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
                    <span className="badge bg-warning text-dark fs-6 mt-2 mt-md-0">
                      {exp.period}
                    </span>
                  </div>

                  <p className="text-light">{exp.description}</p>

                  <ul className="text-light ps-3">
                    {exp.responsibilities.map((item, i) => (
                      <li key={i} className="mb-2">
                        {item}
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

                  {/* Skills có icon */}
                  <div className="d-flex flex-wrap gap-2 mt-4">
                    {exp.skillIds.map((id) => {
                      const skill = skillMap.get(id);
                      if (!skill) return null;
                      return (
                        <button
                          key={id}
                          className="btn btn-outline-warning rounded-pill border border-warning d-flex align-items-center gap-2 px-3 py-2"
                        >
                          {skill.img && (
                            <img
                              src={skill.img}
                              alt={skill.name}
                              style={{ width: 50, height: 50 }}
                            />
                          )}
                          {skill.name}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            ))}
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