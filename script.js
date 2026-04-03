function getWeather() {
    const city = document.getElementById("city").value;

    if (city === "") {
        alert("Please enter a city name");
        return;
    }

    fetch(`http://localhost:3000/weather?city=${city}`)
        .then(res => res.json())
        .then(data => {
            if (data.error) {
                alert(data.error);
                return;
            }

            document.getElementById("weatherBox").style.display = "block";

            document.getElementById("cityName").innerText = data.name;
            document.getElementById("temp").innerText = "Temperature: " + data.main.temp + "°C";
            document.getElementById("desc").innerText = data.weather[0].description;
        })
        .catch(error => {
            console.log(error);
            alert("Error fetching data. Check server.");
        });
}