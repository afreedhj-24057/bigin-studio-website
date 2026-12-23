
export default function Features() {
  return (
    <>

<section className="section section--alt" id="features" aria-labelledby="features-title">
  <div className="container">
    <div className="section__head reveal">
      <p className="kicker">Features</p>
      <h2 id="features-title">Everything in the app.</h2>
      <p className="sub">Five areas, built around the day-to-day work of the Bigin client team.</p>
    </div>
    <div className="bento">
      <article className="fcard fcard--wide reveal" id="f-setup">
        <header><span className="icon"><svg className="ico"><use href="#i-box"/></svg></span><h3>Project Setup</h3></header>
        <ul className="ticks">
          <li>Clone the internal Bigin repository</li>
          <li>Choose an existing branch</li>
          <li>Create a new branch from a base branch</li>
          <li>Preview a Workspace Blueprint before anything is created</li>
          <li>Configure project folder locations</li>
          <li>View setup progress, step by step</li>
        </ul>
        <div className="vis vis--steps" aria-hidden="true">
          <div className="vstep is-done"><svg className="ico"><use href="#i-check"/></svg>Repository access verified</div>
          <div className="vstep is-done"><svg className="ico"><use href="#i-check"/></svg>Repository cloned</div>
          <div className="vstep is-done"><svg className="ico"><use href="#i-check"/></svg>Branch checked out</div>
          <div className="vstep is-done"><svg className="ico"><use href="#i-check"/></svg>BiginClient project verified</div>
          <div className="vstep is-live"><i className="spin"></i>Installing Bower dependencies…</div>
        </div>
      </article>

      <article className="fcard fcard--ai reveal" id="f-workspace">
        <header><span className="icon"><svg className="ico"><use href="#i-layers"/></svg></span><h3>Multi-project Workspace</h3></header>
        <ul className="ticks">
          <li>Open several projects at once in browser-style tabs</li>
          <li>Each project keeps its own server, terminals and Git state</li>
          <li>New Tab launcher: search by name, branch or folder, filter All / Open / Closed</li>
          <li>Jump to a recent project with the 1&ndash;9 keys</li>
        </ul>
        <p className="note">Bigin Studio does not include its own AI chat assistant.</p>
      </article>

      <article className="fcard reveal" id="f-git">
        <header><span className="icon"><svg className="ico"><use href="#i-branch"/></svg></span><h3>Git Integration</h3></header>
        <ul className="ticks">
          <li>View staged and unstaged changes</li>
          <li>Stage and unstage files, or use Stage all and Unstage all</li>
          <li>Discard changes on a file</li>
          <li>Commit, or commit and push</li>
          <li>Pull and push</li>
          <li>Incoming and outgoing commit counts</li>
          <li>Git Output tab shows each Git command and its result</li>
        </ul>
      </article>

      <article className="fcard reveal" id="f-env">
        <header><span className="icon"><svg className="ico"><use href="#i-terminal"/></svg></span><h3>Development Environment</h3></header>
        <ul className="ticks">
          <li>Start and stop the Lyte development server</li>
          <li>Automatic port selection between 3000 and 3005</li>
          <li>Integrated terminal with search and clear</li>
          <li>Open in VS Code, Claude Desktop, macOS Terminal or Finder</li>
          <li>Light, Dark and System themes</li>
        </ul>
      </article>

      <article className="fcard reveal" id="f-pm">
        <header><span className="icon"><svg className="ico"><use href="#i-folder"/></svg></span><h3>Project Management</h3></header>
        <ul className="ticks">
          <li>Open existing Git projects</li>
          <li>Recent projects you can search and bookmark with a star</li>
          <li>Home tab with running, open and bookmarked projects</li>
          <li>Configure the project root</li>
          <li>Set a default repository URL</li>
          <li>Quick Actions to create or open a project</li>
        </ul>
      </article>
    </div>
  </div>
</section>
    </>
  );
}
