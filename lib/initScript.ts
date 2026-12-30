import { STORAGE_KEY, THEME_STORAGE_KEY } from "./storage";

/**
 * Runs before first paint: applies the theme and flags returning visitors, so
 * neither the wrong theme nor the welcome screen flashes before hydration.
 */
export const initScript = `try{
var d=document.documentElement,t=localStorage.getItem("${THEME_STORAGE_KEY}");
if(t==="dark"||(t!=="light"&&matchMedia("(prefers-color-scheme: dark)").matches))d.classList.add("dark");
if(JSON.parse(localStorage.getItem("${STORAGE_KEY}")||"{}").birthDate)d.dataset.returning="";
}catch(e){}`;
