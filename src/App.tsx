// // App.tsx: for now, a quick test that the fonts, colors and content file work.
// Next step, this gets replaced with the real Hero component.

import {profile} from  "./data/content";

function App(){
  return (
    <main className = "container" style = {{paddingTop : "6rem"}}>
      <p className = "eyebrow"> {profile.eyebrow}</p>
      <h1 style={{fontSize: "var(--text-hero"}}>{profile.headline}</h1>
      <p style={{ color: "var(--muted)" }}>{profile.subheadline}</p>

    </main>
  );

}
export default App;