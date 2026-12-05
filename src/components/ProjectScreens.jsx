import styles from "./ProjectScreens.module.css";

function Phone({ title, children }) {
  return (
    <div className={styles.frame}>
      <div className={styles.phone}>
        <div className={styles.screen}>
          <div className={styles.bar}>
            <span className={styles.barTitle}>{title}</span>
            <span className={styles.barIcon} />
          </div>
          {children}
        </div>
      </div>
    </div>
  );
}

const Row = ({ label, value }) => (
  <div className={styles.row}>
    <span className={styles.dot} />
    <span className={styles.rowLabel}>{label}</span>
    {value && <span className={styles.rowValue}>{value}</span>}
  </div>
);

const Item = ({ title, sub }) => (
  <div className={styles.item}>
    <span className={styles.dot} />
    <div>
      <p className={styles.itemTitle}>{title}</p>
      <p className={styles.itemSub}>{sub}</p>
    </div>
  </div>
);

const Tiles = ({ labels }) => (
  <div className={styles.tiles}>
    {labels.map((l) => (
      <div key={l} className={styles.tile}>
        <span className={styles.tileIcon} />
        <small>{l}</small>
      </div>
    ))}
  </div>
);

const vehicle = [
  <Phone key="g" title="My Garage">
    <div className={styles.garage}>
      <div>
        <p className={styles.bold}>RTR 200 4V</p>
        <span className={styles.badge}>Active</span>
      </div>
      <div className={styles.bike} />
    </div>
    <Tiles labels={["Fuel", "Service", "Expenses", "Trips"]} />
    <div className={styles.card}>
      <small>Mileage</small>
      <p className={styles.big}>42.8 km/l</p>
      <svg viewBox="0 0 100 24" className={styles.spark} aria-hidden="true">
        <path d="M0 20 L15 17 L30 19 L45 12 L60 14 L75 8 L100 4" fill="none" stroke="currentColor" strokeWidth="1.5" />
      </svg>
    </div>
  </Phone>,
  <Phone key="e" title="Expenses">
    <p className={styles.select}>Nov 2026 ⌄</p>
    <div className={styles.donutWrap}>
      <div className={styles.donut}>
        <div className={styles.donutInner}>
          <p className={styles.bold}>₹4,230</p>
          <small>Total Expenses</small>
        </div>
      </div>
    </div>
    <Row label="Fuel" value="₹2,400" />
    <Row label="Service" value="₹1,200" />
    <Row label="Repairs" value="₹630" />
  </Phone>,
  <Phone key="s" title="Service">
    <div className={styles.hero}>
      <small>Next Service</small>
      <p className={styles.heroBig}>in 1,200 km</p>
      <small>Last serviced: 12 Aug 2026</small>
    </div>
    <p className={styles.sub}>Service History</p>
    <Item title="General Service" sub="12 Aug 2026 · 26,400 km" />
    <Item title="Oil Change" sub="20 May 2026 · 24,600 km" />
  </Phone>,
  <Phone key="t" title="Trips">
    <div className={styles.map}>
      <svg viewBox="0 0 100 70" aria-hidden="true">
        <polyline points="14,56 40,42 56,36 66,14 82,10" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinejoin="round" />
        <circle cx="14" cy="56" r="4" fill="currentColor" />
        <circle cx="82" cy="10" r="4" fill="currentColor" />
      </svg>
    </div>
    <div className={styles.card}>
      <p className={styles.bold}>Weekend Ride</p>
      <small>128.4 km · 2 hr 36 min</small>
      <small className={styles.block}>09 Nov 2026</small>
    </div>
  </Phone>,
];

const diary = [
  <Phone key="h" title="School Diary">
    <p className={styles.greet}>
      Good Morning,
      <br />
      <span className={styles.bold}>Student</span>
    </p>
    <Tiles labels={["Homework", "Notices", "Attendance", "Reports"]} />
    <div className={styles.card}>
      <small>Today</small>
      <p className={styles.big}>3 tasks due</p>
    </div>
  </Phone>,
  <Phone key="w" title="Homework">
    <Item title="Maths · Exercise 4.2" sub="Due tomorrow" />
    <Item title="Science · Lab record" sub="Due Friday" />
    <Item title="English · Essay draft" sub="Due next Mon" />
  </Phone>,
  <Phone key="a" title="Attendance">
    <div className={styles.donutWrap}>
      <div className={`${styles.donut} ${styles.donutGreen}`}>
        <div className={styles.donutInner}>
          <p className={styles.bold}>94%</p>
          <small>This term</small>
        </div>
      </div>
    </div>
    <Row label="Present" value="112 days" />
    <Row label="Absent" value="7 days" />
  </Phone>,
  <Phone key="n" title="Notices">
    <Item title="Annual Day rehearsal" sub="From Principal · Today" />
    <Item title="PTM on Saturday" sub="From Class Teacher" />
    <Item title="Library week" sub="From Admin · 2 days ago" />
  </Phone>,
];

export default function ProjectScreens({ type, tone, images = [] }) {
  const screens = type === "diary" ? diary : type === "vehicle" ? vehicle : [];
  const hasImages = images.length > 0;
  const toneClass = !hasImages && tone === "mint" ? styles.mint : "";
  return (
    <div
      className={`${styles.strip} ${toneClass} ${
        hasImages && type === "mobile" ? styles.mobileGrid : ""
      }`}
    >
      {hasImages
        ? images.map((src, i) => (
            <div key={src} className={styles.frame}>
              <img src={src} alt={`Screen ${i + 1}`} className={styles.shot} />
            </div>
          ))
        : screens}
    </div>
  );
}
