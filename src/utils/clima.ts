import type { ClimaRespuesta } from "../interface/interface";

const resultado = document.querySelector('#resultadoClima') as HTMLDivElement;

export const mostrarClima = (datos: ClimaRespuesta): void => {
    resultado.innerHTML = '';

    const { name, main: { temp, temp_max, temp_min }, weather } = datos;

    const centigrados = (temp - 273.15).toFixed(1);
    const maxCentigrados = (temp_max - 273.15).toFixed(1);
    const minCentigrados = (temp_min - 273.15).toFixed(1);

    const iconoClima = `https://openweathermap.org/img/wn/${weather[0].icon}@2x.png`;
    const descripcionClima = weather[0].description;

    const contenedorClima = document.createElement('div');
    contenedorClima.classList.add('tarjetaClima');

    const nombreCiudad = document.createElement('h2');
    nombreCiudad.textContent = name;
    nombreCiudad.classList.add('nombreCiudad');

    const imagenIcono = document.createElement('img');
    imagenIcono.src = iconoClima;
    imagenIcono.alt = 'Icono Clima';

    const actual = document.createElement('p');
    actual.innerHTML = `${centigrados} °C`;
    actual.classList.add('temperaturaActual');

    const descripcion = document.createElement('p');
    descripcion.textContent = descripcionClima.toUpperCase();
    descripcion.classList.add('descripcionClima');

    const tempMax = document.createElement('p');
    tempMax.textContent = `Máx: ${maxCentigrados} °C`;
    tempMax.classList.add('minMax');

    const tempMin = document.createElement('p');
    tempMin.textContent = `Mín: ${minCentigrados} °C`;
    tempMin.classList.add('minMax');

    const contenedorMinMax = document.createElement('div');
    contenedorMinMax.classList.add('contenedorMinMax');
    contenedorMinMax.append(tempMax, tempMin);

    contenedorClima.append(nombreCiudad, imagenIcono, actual, descripcion, contenedorMinMax);
    resultado.append(contenedorClima);
}