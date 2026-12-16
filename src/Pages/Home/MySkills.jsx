import { useEffect, useState } from "react";
import APISkill from "../APISkill";
import { Badge, Modal } from "react-bootstrap";
import {FaEye} from "react-icons/fa";

export default function MySkills() {
  const [skills, setSkills] = useState(null);
  const [selected, setSelected] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const data = await APISkill();
        setSkills(data);
      } catch (error) {
        console.error("Error fetching skills data:", error);
      }
    };
    fetchData();
  }, []);

  // 1. Đang tải
  if (!skills) {
    return (
      <div className="text-center mt-5 bg-dark text-warning py-5">
        <div className="spinner-border text-warning" role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
        <p className="mt-2">Đang tải kỹ năng...</p>
      </div>
    );
  }

  // 2. Dữ liệu sai định dạng
  if (!Array.isArray(skills)) {
    console.error("Skills data is not an array:", skills);
    return null;
  }

  return (
    <section className="bg-dark text-warning py-5" id="MySkills">
      <div className="container">
        <div className="text-center mb-5">
          <h1 className="fw-bold text-warning">My Skills</h1>
          <p className="text-light fs-5">
            The technologies and skills I’m currently using
          </p>
        </div>

        <div className="row g-4">
          {skills.map((skill, index) => (
            <div key={index} className="col-12 col-sm-6 col-lg-3">
              <div
                className="card h-100 border-0 shadow-sm rounded-4 bg-dark text-warning"
                style={{
                  cursor: "pointer",
                  transition: "transform 0.3s ease, box-shadow 0.3s ease",
                }}
                onClick={() => setSelected(skill)}
                onMouseEnter={(e) =>
                  (e.currentTarget.style.transform = "translateY(-6px)")
                }
                onMouseLeave={(e) =>
                  (e.currentTarget.style.transform = "translateY(0)")
                }
              >
                <img
                  src={skill.img || "/default-skill-image.jpg"}
                  alt={skill.name || "Skill"}
                  className="card-img-top rounded-top-4"
                  style={{
                    height: "180px",
                    objectFit: "cover",
                    borderBottom: "4px solid #ffc107",
                  }}
                />
                <div className="card-body text-center">
                  <h5 className="card-title fw-bold mb-2">
                    {skill.name || "No Name"}
                  </h5>
                  <button className="btn btn-outline-light px-3 py-2 rounded-pill">
                    <FaEye /> View Details
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Modal nằm trong section */}
      <Modal
        show={!!selected}
        onHide={() => setSelected(null)}
        centered
        contentClassName="bg-dark text-warning border border-warning rounded-4"
      >
        {selected && (
          <>
            <Modal.Header closeButton closeVariant="white" className="border-warning">
              <Modal.Title className="fw-bold">{selected.name}</Modal.Title>
            </Modal.Header>
            <Modal.Body>
              <img
                src={selected.img || "/default-skill-image.jpg"}
                alt={selected.name}
                className="w-100 rounded-3 mb-3 d-block mx-auto"
                style={{ maxHeight: "200px", maxWidth: "200px"}}
              />
              <br></br>
              <Badge bg="warning" text="dark" className="px-3 py-2 rounded-pill mb-3">
                {selected.level}
              </Badge>
              <p className="text-light mb-0">
                {selected.desc || "Chưa có mô tả."}
              </p>
            </Modal.Body>
          </>
        )}
      </Modal>
    </section>
  );
}