import { site } from "@/config/site";
import Bulbs from "./Bulbs";
import ContactForm from "./ContactForm";
import CopyButton from "./CopyButton";
import LocalTime from "./LocalTime";
import FinishEntry from "./FinishEntry";
import ContactIcon from "./ContactIcon";
import { BigShoe, Crowd, RaceClock, WaterTable } from "./FinishScene";
import Section from "./Section";
import Skyline from "./Skyline";
import s from "./Finish.module.css";

/**
 * The finish line: the contact board as the finish gantry, with the crowd, the race clock and the city behind it.
 * Links and location on the left, a message form on the right.
 */
export default function Finish() {
  const c = site.contact;
  const place = site.location.split(", ").at(-1);
  const links = [
    ...site.socials.map((so) => ({ kind: so.kind, label: so.label, value: so.handle, href: so.href, me: true })),
    { kind: "resume" as const, label: site.resume.title, value: site.resume.label, href: site.resume.href, me: false },
  ];
  return (
    <div className={s.finish}>
      <div className={s.checker} aria-hidden="true" />
      <Section id="contact" className={s.section} size="xl">
        <div className={`wrap ${s.headRow}`}>
          <p className={s.pitch}>{c.pitch}</p>
          <p className={s.foot}>
            {/* the year of the build, so a redeploy keeps it current */}
            <small className={s.copyright}>
              © {new Date().getFullYear()} {site.name.full}
            </small>
          </p>
        </div>

        <div className={s.arena}>
          <div className={s.scene} aria-hidden="true">
            <Skyline className={s.city} />
            <Crowd className={s.crowd} />
            <div className={s.ground} />
            <WaterTable className={`${s.prop} ${s.table}`} />
            <RaceClock className={`${s.prop} ${s.clock}`} />
          </div>

          <FinishEntry className={s.rig}>
            <div className={s.stand}>
              <div className={s.posts} aria-hidden="true">
                <i />
                <i />
              </div>
              <div className={s.board}>
                <Bulbs />

                <div className={s.reach}>
                  <h3 className={s.tagHead}>{c.reachTitle} →</h3>
                  <ul className={s.contacts}>
                    <li>
                      <span className={s.ico}>
                        <ContactIcon name="email" />
                      </span>
                      <span className={s.who}>
                        <b>{c.emailLabel}</b>
                        <span id="contact-address">{site.email}</span>
                      </span>
                      <CopyButton
                        text={site.email}
                        label={c.copyLabel}
                        done={c.copiedLabel}
                        selectId="contact-address"
                      />
                    </li>
                    {links.map((l) => (
                      <li key={l.kind}>
                        <span className={s.ico}>
                          <ContactIcon name={l.kind} />
                        </span>
                        <span className={s.who}>
                          <b>{l.label}</b>
                          <span>{l.value}</span>
                        </span>
                        <a
                          className={s.act}
                          href={l.href}
                          target="_blank"
                          rel={l.me ? "me noopener" : "noopener"}
                          aria-label={`${c.openLabel} ${l.label}`}
                        >
                          {c.openLabel} ↗
                        </a>
                      </li>
                    ))}
                  </ul>
                  <div className={s.based}>
                    <span className={s.lab}>{c.basedIn}</span>
                    <div className={s.place}>
                      <ContactIcon name="pin" />
                      {place}
                      <LocalTime className={s.chip} label={site.timezone.label} timeZone={site.timezone.iana} />
                    </div>
                  </div>
                </div>

                <span className={s.rule} aria-hidden="true" />

                <div className={s.msg}>
                  <h3 className={s.msgHead}>↪ {c.form.title}</h3>
                  <ContactForm />
                </div>

                <span className={s.sticker} data-slap="" aria-hidden="true">
                  {c.sticker}
                </span>
              </div>
              <span className={s.lean} data-lean="">
                <BigShoe />
              </span>
            </div>
          </FinishEntry>
        </div>
      </Section>
    </div>
  );
}
