
import { useMemo, useState } from "react";
import { PageHero } from "../components/Heroes.jsx";
import { CopyButton } from "../components/Bits.jsx";
import { JOBS, GENERAL_OPEN } from "../data/jobs.js";
import { isClosed, deadlineText, hasDetails } from "../lib/util.js";
import { useApp } from "../context.jsx";

function JobDetails({ j }) {
  const List = ({ title, items }) =>
    items && items.length ? (
      <>
        <h4>{title}</h4>
        <ul>
          {items.map((x, i) => (
            <li key={`${title}-${i}`}>{x}</li>
          ))}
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

  const visible = JOBS.filter((j) => j.status !== "hidden");

  const depts = [
    "All",
    ...new Set(visible.map((j) => j.dept))
  ];

  const list = useMemo(
    () =>
      visible
        .filter(
          (j) =>
            (dept === "All" || j.dept === dept) &&
            (
              !q ||
              (
                j.title +
                j.desc +
                j.dept +
                j.loc +
                j.type
              )
                .toLowerCase()
                .includes(q.toLowerCase())
            )
        )
        .sort(
          (a, b) => Number(isClosed(a)) - Number(isClosed(b))
        ),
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
                    <span className="dl">
                      {deadlineText(j)}
                    </span>
                  </div>
                </div>

                <div className="act">

                  {hasDetails(j) && (
                    <button
                      className="jshare"
                      onClick={() =>
                        setOpenId(
                          openId === j.id ? null : j.id
                        )
                      }
                    >
                      {openId === j.id
                        ? "Hide details"
                        : "View details"}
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

                {openId === j.id && (
                  <JobDetails j={j} />
                )}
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
            <div
              style={{
                textAlign: "center",
                marginTop: 22
              }}
            >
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
