import { useState, useEffect } from "react";
import APIProject from "../APIProject";
import data from "../../data.json";
import { Badge, Modal, Carousel } from "react-bootstrap";
import {
  FaGithub,
  FaExternalLinkAlt,
  FaCheckCircle,
  FaEye,
  FaLock,
  FaCalendarAlt,
} from "react-icons/fa";

const getGithubLinks = (item) =>
  item.githubLink
    ? item.githubLink.split(",").map((l) => l.trim()).filter(Boolean)
    : [];

const githubLabel = (link) => {
  const l = link.toLowerCase();
  if (l.includes("frontend")) return "Frontend";
  if (l.includes("backend")) return "Backend";
  return "Source code";
};

// "2026-04-23" -> "Apr 2026"
const formatDate = (d) =>
  d
    ? new Date(d).toLocaleDateString("en-US", {
        month: "short",
        year: "numeric",
        timeZone: "UTC",
      })
    : "";

// startDate + endDate -> "6 months"
const getDuration = (start, end) => {
  if (!start) return "";
  const s = new Date(start);
  const e = end ? new Date(end) : new Date();
  const months = Math.max(
    1,
    (e.getFullYear() - s.getFullYear()) * 12 + (e.getMonth() - s.getMonth())
  );
  return `${months} month${months > 1 ? "s" : ""}`;
};

const STATUS_MAP = {
  COMPLETED: { label: "Completed", bg: "success" },
  IN_PROGRESS: { label: "In progress", bg: "warning" },
  PLANNED: { label: "Planned", bg: "secondary" },
};
const getStatus = (status) =>
  STATUS_MAP[status] || { label: status || "", bg: "secondary" };

const MAX_SHOW = 4;

export default function MyPortfolio() {
  const [projects, setProjects] = useState([]);
  const [selected, setSelected] = useState(null);

  const skillMap = new Map(data.skills.map((skill) => [skill.id, skill]));

  // Công nghệ trong "technology" mà chưa có icon trong skillIds
  const getExtraTech = (item) => {
    if (!item.technology) return [];
    const known = (item.skillIds || [])
      .map((id) => skillMap.get(id)?.name?.toLowerCase())
      .filter(Boolean);
    return item.technology
      .split(",")
      .map((t) => t.trim())
      .filter((t) => t && !known.includes(t.toLowerCase()));
  };

  useEffect(() => {
    const fetchData = async () => {
      try {
        const result = await APIProject();
        setProjects(result);
      } catch (error) {
        console.error("Error fetching projects:", error);
      }
    };
    fetchData();
  }, []);

  return (
    <section id="MyProjects" className="bg-dark text-warning py-5">
      <div className="container">
        <div className="text-center mb-5">
          <h1 className="fw-bold display-5 text-warning">My Projects</h1>
          <p className="text-light fs-5">
            Some projects I’ve worked on during my learning and working journey.
          </p>
        </div>

        {/* GitHub Button */}
        <div className="text-center mb-5">
          <a
            href="https://github.com/nguyentrungtinh2003"
            target="_blank"
            rel="noopener noreferrer"
            className="text-decoration-none"
          >
            <button className="btn btn-outline-warning d-flex align-items-center gap-2 justify-content-center px-4 py-2 mx-auto shadow-sm rounded-pill">
              <FaGithub size={24} />
              <span className="fw-bold">Visit My GitHub</span>
            </button>
          </a>
        </div>

        {/* Projects */}
        <div className="row row-cols-1 row-cols-md-2 row-cols-lg-3 g-4">
          {projects.map((item, index) => {
            const links = getGithubLinks(item);
            const skillIds = item.skillIds || [];
            const status = getStatus(item.status);

            return (
              <div key={item.id ?? index} className="col">
                <div
                  className="card h-100 bg-black text-warning border-0 shadow-lg rounded-4 overflow-hidden"
                  role="button"
                  style={{ cursor: "pointer", transition: "transform 0.3s ease" }}
                  onClick={() => setSelected(item)}
                  onMouseEnter={(e) =>
                    (e.currentTarget.style.transform = "translateY(-6px)")
                  }
                  onMouseLeave={(e) =>
                    (e.currentTarget.style.transform = "translateY(0)")
                  }
                >
                  <img
                    src={item.img}
                    alt={item.name || "Project"}
                    className="card-img-top"
                    style={{
                      height: "200px",
                      objectFit: "cover",
                      borderBottom: "4px solid #ffc107",
                    }}
                  />

                  <div className="card-body">
                    <div className="d-flex justify-content-between align-items-start gap-2 mb-2">
                      <h5 className="card-title fw-bold mb-0">{item.name}</h5>
                      {status.label && (
                        <Badge bg={status.bg} className="rounded-pill flex-shrink-0">
                          {status.label}
                        </Badge>
                      )}
                    </div>

                    {item.startDate && (
                      <p className="small text-secondary mb-2 d-flex align-items-center gap-1">
                        <FaCalendarAlt size={12} />
                        {formatDate(item.startDate)} - {formatDate(item.endDate) || "Present"}
                      </p>
                    )}

                    <p
                      className="text-light small mb-3"
                      style={{
                        display: "-webkit-box",
                        WebkitLineClamp: 2,
                        WebkitBoxOrient: "vertical",
                        overflow: "hidden",
                      }}
                    >
                      {item.description}
                    </p>

                    <div className="d-flex flex-wrap align-items-center gap-2">
                      {skillIds.slice(0, MAX_SHOW).map((id) => (
                        <img
                          key={id}
                          src={skillMap.get(id)?.img || "/default-skill-image.jpg"}
                          alt={skillMap.get(id)?.name || "Skill"}
                          title={skillMap.get(id)?.name}
                          className="rounded bg-dark p-1"
                          style={{ width: "50px", height: "50px", objectFit: "contain" }}
                        />
                      ))}
                      {skillIds.length > MAX_SHOW && (
                        <Badge bg="secondary" className="rounded-pill">
                          +{skillIds.length - MAX_SHOW}
                        </Badge>
                      )}
                    </div>
                  </div>

                  {/* Footer luôn hiển thị */}
                  <div className="card-footer bg-transparent border-0 d-flex flex-wrap gap-2 px-3 pb-3">
                    {item.demoLink && (
                      <a
                        href={item.demoLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn btn-warning btn-sm rounded-pill d-flex align-items-center gap-1"
                        onClick={(e) => e.stopPropagation()}
                      >
                        <FaExternalLinkAlt size={12} /> Live Demo
                      </a>
                    )}
                    {links.map((link, i) => (
                      <a
                        key={i}
                        href={link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn btn-outline-light btn-sm rounded-pill d-flex align-items-center gap-1"
                        onClick={(e) => e.stopPropagation()}
                      >
                        <FaGithub size={14} /> {githubLabel(link)}
                      </a>
                    ))}
                    {links.length === 0 && !item.demoLink && (
                      <span className="small text-secondary d-flex align-items-center gap-1 me-auto">
                        <FaLock size={12} /> Private / company project
                      </span>
                    )}
                    <button
                      className="btn btn-outline-warning btn-sm rounded-pill d-flex align-items-center gap-1 ms-auto"
                      onClick={(e) => {
                        e.stopPropagation();
                        setSelected(item);
                      }}
                    >
                      <FaEye size={14} /> View Details
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* ===== Modal chi tiết ===== */}
      <Modal
        show={!!selected}
        onHide={() => setSelected(null)}
        centered
        size="lg"
        scrollable
        contentClassName="bg-black text-warning border border-warning rounded-4"
      >
        {selected &&
          (() => {
            const gallery =
              selected.images?.length > 0
                ? selected.images
                : selected.img
                ? [selected.img]
                : [];
            const links = getGithubLinks(selected);
            const status = getStatus(selected.status);
            const duration = getDuration(selected.startDate, selected.endDate);
            const extraTech = getExtraTech(selected);

            return (
              <>
                <Modal.Header closeButton closeVariant="white" className="border-warning">
                  <Modal.Title className="fw-bold">{selected.name}</Modal.Title>
                </Modal.Header>

                <Modal.Body>
                  {gallery.length > 0 && (
                    <Carousel
                      interval={null}
                      indicators={gallery.length > 1}
                      controls={gallery.length > 1}
                      className="mb-4"
                    >
                      {gallery.map((src, i) => (
                        <Carousel.Item key={i}>
                          <img
                            src={src}
                            alt={`${selected.name} ${i + 1}`}
                            className="d-block w-100 rounded-3"
                            style={{
                              height: "360px",
                              objectFit: "contain",
                              background: "#111",
                            }}
                          />
                        </Carousel.Item>
                      ))}
                    </Carousel>
                  )}

                  {/* Thông tin nhanh */}
                  <div className="d-flex flex-wrap gap-2 mb-3">
                    {status.label && (
                      <Badge bg={status.bg} className="px-3 py-2 rounded-pill">
                        {status.label}
                      </Badge>
                    )}
                    {selected.startDate && (
                      <Badge bg="secondary" className="px-3 py-2 rounded-pill">
                        {formatDate(selected.startDate)} - {formatDate(selected.endDate) || "Present"}
                        {duration && ` (${duration})`}
                      </Badge>
                    )}
                    {selected.role && (
                      <Badge bg="warning" className="text-dark px-3 py-2 rounded-pill">
                        {selected.role}
                      </Badge>
                    )}
                  </div>

                  <h6 className="fw-bold">About this project</h6>
                  <p className="text-light">
                    {selected.longDescription || selected.description}
                  </p>

                  {selected.features?.length > 0 && (
                    <>
                      <h6 className="fw-bold mt-4">Key features</h6>
                      <ul className="list-unstyled text-light">
                        {selected.features.map((f, i) => (
                          <li key={i} className="d-flex align-items-start gap-2 mb-2">
                            <FaCheckCircle className="text-warning mt-1 flex-shrink-0" />
                            <span>{f}</span>
                          </li>
                        ))}
                      </ul>
                    </>
                  )}

                  {selected.skillIds?.length > 0 && (
                    <>
                      <h6 className="fw-bold mt-4">Tech stack</h6>
                      <div className="d-flex flex-wrap gap-3">
                        {selected.skillIds.map((id) => (
                          <div key={id} className="text-center" style={{ width: "64px" }}>
                            <img
                              src={skillMap.get(id)?.img || "/default-skill-image.jpg"}
                              alt={skillMap.get(id)?.name || "Skill"}
                              className="rounded bg-dark p-1"
                              style={{ width: "50px", height: "50px", objectFit: "contain" }}
                            />
                            <p className="small text-light mt-1 mb-0">
                              {skillMap.get(id)?.name}
                            </p>
                          </div>
                        ))}
                      </div>
                    </>
                  )}

                  {extraTech.length > 0 && (
                    <>
                      <h6 className="fw-bold mt-4">Also uses</h6>
                      <div className="d-flex flex-wrap gap-2">
                        {extraTech.map((t) => (
                          <Badge
                            key={t}
                            bg="dark"
                            className="border border-warning text-warning px-3 py-2 rounded-pill"
                          >
                            {t}
                          </Badge>
                        ))}
                      </div>
                    </>
                  )}
                </Modal.Body>

                <Modal.Footer className="border-warning d-flex flex-wrap gap-2">
                  {selected.demoLink && (
                    <a
                      href={selected.demoLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-warning rounded-pill d-flex align-items-center gap-2"
                    >
                      <FaExternalLinkAlt size={14} /> Live Demo
                    </a>
                  )}
                  {links.map((link, i) => (
                    <a
                      key={i}
                      href={link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-outline-light rounded-pill d-flex align-items-center gap-2"
                    >
                      <FaGithub size={18} /> {githubLabel(link)}
                    </a>
                  ))}
                  {links.length === 0 && !selected.demoLink && (
                    <span className="text-secondary d-flex align-items-center gap-2">
                      <FaLock size={14} /> Source code is private (company project)
                    </span>
                  )}
                </Modal.Footer>
              </>
            );
          })()}
      </Modal>
    </section>
  );
}