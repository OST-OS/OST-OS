const modules = ["Dashboard","Inventory","Customer Center","Deal Center","Tasks","Documents"];

export default function Home() {
  return (
    <main className="shell">
      <header className="topbar">
        <div className="brand"><span className="logo">OS</span><div><strong>OST OS</strong><small>Cloud Operating System</small></div></div>
        <span className="status"><i /> Cloud foundation online</span>
      </header>

      <section className="hero">
        <p className="eyebrow">CLERRA MOTORS · PRODUCTION FOUNDATION</p>
        <h1>One system.<br />Total control.</h1>
        <p className="intro">The new cloud foundation for inventory, customers, deals, deliveries, documents, tasks, and reporting.</p>
        <div className="actions"><button type="button">Foundation ready</button><span>Next milestone: secure login</span></div>
      </section>

      <section className="grid">
        {modules.map((module, index) => (
          <article key={module}><span>0{index + 1}</span><h2>{module}</h2><p>Cloud module foundation</p></article>
        ))}
      </section>

      <footer><span>OST OS</span><span>Cloud Operating System for Automotive Retail</span></footer>
    </main>
  );
}
