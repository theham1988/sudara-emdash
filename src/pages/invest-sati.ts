import page from "../landing/invest-sati.html?raw";
import { landingRoute } from "../landing/serve";

export const GET = landingRoute(page, {
	title: "Sudara Residences Phuket | Leasehold residences in Bangtao",
	description:
		"One to three bedroom leasehold residences 500 metres from Bangtao Beach, managed by the Andara team. Request the price list.",
});
