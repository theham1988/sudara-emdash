import page from "../landing/live-sati.html?raw";
import { landingRoute } from "../landing/serve";

export const GET = landingRoute(page, {
	title: "Sudara Residences Phuket | A home 500 metres from Bangtao Beach",
	description:
		"One to three bedroom residences from 52 to 117 sqm in Bangtao, set in gardens around a 50 metre pool. Request the floor plans.",
});
