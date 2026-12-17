
import { useMemo, useState } from "react";
import { PageHero } from "../components/Heroes.jsx";
import { CopyButton } from "../components/Bits.jsx";
import { JOBS, GENERAL_OPEN } from "../data/jobs.js";
import { isClosed, deadlineText, hasDetails } from "../lib/util.js";
import { useApp } from "../context.jsx";

// Social Media Marketing Intern
const SOCIAL_MEDIA_JOB = {
  id: "social-media-intern",
  title: "Social Media Marketing Intern",
  dept: "Marketing",
  loc: "Remote",
  type: "Part-time Internship",
  desc: "Create engaging content, manage social media platforms and help grow Liora's online presence.",
  deadline: "",
  status: "open",

  about: "Liora Designs is looking for creative and enthusiastic individuals to help build and grow our brand across social media. Gain hands-on experience in digital marketing, content creation and brand development while working with a growing startup.",

  salary: "Unpaid internship",
  experience: "No experience required",

  responsibilities: [
    "Manage Liora's Instagram, LinkedIn and other social media platforms.",
    "Create engaging posts, reels, stories and promotional content.",
    "Research social media trends and develop creative content ideas.",
    "Plan and maintain a consistent content calendar.",
    "Write engaging captions and promotional copy.",
    "Monitor engagement, reach and follower growth.",
    "Help generate leads and promote Liora's services through social media campaigns."
  ],

  requirements: [
    "Interest in social media marketing and content creation.",
    "Good understanding of Instagram and other social media platforms.",
    "Basic knowledge of Canva or video editing tools.",
    "Creative thinking and good communication skills.",
    "Self-motivated, responsible and willing to learn.",
    "Students and freshers are encouraged to apply."
  ],

  perks: [
    "Remote work",
    "Flexible hours",
    "Hands-on experience in digital marketing and branding",
    "Opportunity to build a professional portfolio",
    "Certificate and letter of recommendation based on performance",
    "Opportunity for future roles within Liora"
  ],

  // Existing application questions, retained for the new role.
  questions: [
    { id: "q1", label: "Phone number", type: "phone", req: true },
    { id: "q2", label: "Portfolio / LinkedIn / Instagram link", type: "url" },
    { id: "q3", label: "Cover note", type: "long", req: true, help: "Tell us why you're a good fit." },
    { id: "q4", label: "Years of experience", type: "number" },
    { id: "q5", label: "Skills", type: "long" },
    { id: "q6", label: "Full Name", type: "long", req: true },
    { id: "q7", label: "Email Address", type: "email", req: true },
    { id: "q8", label: "Current city", type: "long", req: true },
    { id: "q9", label: "College/university (if applicable)", type: "long", req: true },
    { id: "q10", label: "Why are you interested in joining Liora?", type: "long", req: true },
    { id: "q11", label: "Are you comfortable working in an unpaid role?", type: "yesno", req: true },
    { id: "q12", label: "What makes you a good fit for this role?", type: "long", req: true }
  ]
};

function JobDetails({ j }) {
  const List = ({ title, items }) =>
    items && items.length ? (
      <>
        <h4>{title}</h4>
        <ul>
          {items.map((x) => <li key={x}>{x}</li>)}
        </ul>
      </>
    ) : null;

  return (
    <div className="jd">
      {j.about && <p>{j.about}</p>}

      {(j.salary || j.experience) && (
        <div className="m">
          {j.salary && <span>Salary: {j.salary}</span>}
          {j.experience && <span>Experience: {j.experience}</span>}
        </div>
      )}

      <List title="What you will do" items={j.responsibilities} />
      <List title="What we are looking for" items={j.requirements} />
      <List title="Perks" items={j.perks} />
    </div>
  );
}

export default function Careers() {
  const { openForm } = useApp();

  const [dept, setDept] = useState("All");
  const [q, setQ] = useState("");
  const [openId, setOpenId] = useState(null);

  // Preserve existing jobs and add the new internship.
  const allJobs = [
    ...JOBS.filter((j) => j.id !== SOCIAL_MEDIA_JOB.id),
    SOCIAL_MEDIA_JOB
  ];

  const visible = allJobs.filter((j) => j.status !== "hidden");

  const depts = ["All", ...new Set(visible.map((j) => j.dept))];

  const list = useMemo(
    () =>
      visible
        .filter(
          (j) =>
            (dept === "All" || j.dept === dept) &&
            (!q ||
              (j.title + j.desc + j.dept + j.loc + j.type)
                .toLowerCase()
                .includes(q.toLowerCase()))
        )
        .sort((a, b) => Number(isClosed(a)) - Number(isClosed(b))),
    [dept, q]
  );

  const link = location.href.split("#")[0] + "#careers";

  return (
    <>
      <PageHero id="careers" />

      <section className="sec">
        <div className="wrap wide">

          <div className="jt">
            <div className="chips">
              {depts.map((d) => (
                <button
                  key={d}
                  className={"chip" + (d === dept ? " on" : "")}
                  onClick={() => setDept(d)}
                >
                  {d}
                </button>
              ))}
            </div>

            <input
              placeholder="Search roles…"
              aria-label="Search roles"
              value={q}
              onChange={(e) => setQ(e.target.value)}
            />
          </div>

          {list.map((j) => {
            const closed = isClosed(j);

            return (
              <div
                key={j.id}
                className={"job" + (closed ? " cl" : "")}
              >
                <div>
                  <h3>{j.title}</h3>
                  <small>{j.desc}</small>

                  <div className="m">
                    <span>{j.dept}</span>
                    <span>{j.loc}</span>
                    <span>{j.type}</span>
                    <span className="dl">{deadlineText(j)}</span>
                  </div>
                </div>

                <div className="act">
                  {hasDetails(j) && (
                    <button
                      className="jshare"
                      onClick={() =>
                        setOpenId(openId === j.id ? null : j.id)
                      }
                    >
                      {openId === j.id ? "Hide details" : "View details"}
                    </button>
                  )}

                  <CopyButton
                    className="jshare"
                    text={link}
                    label="Copy link"
                    done="Link copied!"
                  />

                  {closed ? (
                    <button className="btn ghost" disabled>
                      Closed
                    </button>
                  ) : (
                    <button
                      className="btn"
                      onClick={() => openForm("job", { job: j })}
                    >
                      Apply
                    </button>
                  )}
                </div>

                {openId === j.id && <JobDetails j={j} />}
              </div>
            );
          })}

          {!list.length && (
            <div className="empty">
              {visible.length
                ? "No roles match your search."
                : "No open positions right now. Send us a general application and we'll keep it on file."}
            </div>
          )}

          {GENERAL_OPEN && (
            <div style={{ textAlign: "center", marginTop: 22 }}>
              <button
                className="btn ghost"
                onClick={() => openForm("general")}
              >
                Send a general application
              </button>
            </div>
          )}

        </div>
      </section>
    </>
  );
}
