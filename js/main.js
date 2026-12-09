import { header, footer } from "./templates/template.js";
import darkMode from "./utils/darkmode.js";
import menu from "./utils/menu.js";
import skillsList from "./utils/SkillsList.js";
import renderCheatsheets from "./utils/cheatsheetsList.js";
import resourcesGenerator from "./utils/resourcesGenerator.js";
import projectsList from "./utils/projectslist.js";
import getWeather from "./utils/weather.js";


document.querySelector("#header").innerHTML = header;
document.querySelector("#footer").innerHTML = footer;


darkMode();
menu();
skillsList();
renderCheatsheets();
resourcesGenerator();
projectsList();
getWeather();
