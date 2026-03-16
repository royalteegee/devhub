import { team } from "../data";
import "./Team.css";

export default function Team() {
  return (
    <div className="page-wrap">
      <div className="container">
        <div className="team-header fade-up">
          <h1 className="team-title">The Team</h1>
          <p className="team-sub">
            Engineers who believe in teaching you to deploy, not just giving you a platform.
          </p>
        </div>

        <div className="team-grid">
          {team.map((member, i) => (
            <div
              key={member.id}
              className={`team-card fade-up fade-up-${i + 1}`}
            >
              <div className="team-card__top">
                <div
                  className="team-avatar"
                  style={{ background: member.color }}
                >
                  {member.avatar}
                </div>
                <div>
                  <h2 className="team-name">{member.name}</h2>
                  <p className="team-role">{member.role}</p>
                </div>
              </div>
              <p className="team-bio">{member.bio}</p>
              <div className="team-skills">
                {member.skills.map((s) => (
                  <span key={s} className="skill-chip">{s}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
