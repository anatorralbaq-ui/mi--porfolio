const API_KEY = "e62e7d5179cf4055846173426260412";

export default function getWeather() {

    const widget = document.querySelector("#weather-widget");

    if (!navigator.geolocation) {
        widget.innerHTML = "<p>Geolocalización no disponible</p>";
        return;
    }

    navigator.geolocation.getCurrentPosition(async (position) => {

        try {
            const latitude = position.coords.latitude;
            const longitude = position.coords.longitude;

            const response = await fetch(
                `https://api.weatherapi.com/v1/current.json?key=${API_KEY}&q=${latitude},${longitude}&lang=es`
            );

            if (!response.ok) {
                throw new Error("Error al obtener los datos del tiempo");
            }

            const data = await response.json();

            widget.innerHTML = `
                <div class="weather-info">
                    <img
                        src="https:${data.current.condition.icon}"
                        alt="${data.current.condition.text}"
                    >
                    <span>${data.current.temp_c} °C</span>
                </div>

                <p>${data.location.name}</p>
            `;

        } catch (error) {
            console.error("Error:", error);
            widget.innerHTML = "<p>No se pudo cargar el tiempo</p>";
        }

    }, () => {
        widget.innerHTML = "<p>No se pudo obtener la ubicación</p>";
    });
}
