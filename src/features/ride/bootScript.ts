import { motion } from "@/config/motion";
import { checkpoints } from "@/config/sections";

/**
 * Inline <head> script that runs before first paint. It hides the hero name (html[data-intro-wait]) so the
 * name doesn't show, vanish and roll back in once the engine arrives. Skipped when there is no intro
 * (reduced motion, Back/Forward, or a deep link to a checkpoint). A reload of the home page always begins again at the
 * start line: the #checkpoint the rail wrote into the URL is dropped here, before the browser can jump to it. After motion.intro.waitFor it gives up and shows the
 * name (html[data-intro-late]); an engine that arrives later skips the intro.
 */
export function rideBootScript(): string {
  const deepLinks = JSON.stringify(checkpoints.slice(1).map((c) => c.id));
  return `(function(d){try{
var n=performance.getEntriesByType&&performance.getEntriesByType("navigation")[0],t=n&&n.type;
if(t==="reload"&&location.pathname==="/"){history.scrollRestoration="manual";try{sessionStorage.setItem("home-restore","0")}catch(e){}if(location.hash)history.replaceState(history.state,"",location.pathname+location.search);d.dataset.reloaded="";scrollTo(0,0)}
if(t==="back_forward"||matchMedia("(prefers-reduced-motion: reduce)").matches)return;
if(${deepLinks}.indexOf(decodeURIComponent(location.hash.slice(1)))>-1)return;
d.dataset.introWait="";
setTimeout(function(){if("introWait" in d.dataset){delete d.dataset.introWait;d.dataset.introLate=""}},${motion.intro.waitFor});
}catch(e){}})(document.documentElement)`;
}
