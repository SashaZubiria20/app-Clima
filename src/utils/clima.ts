import type { ClimaRespuesta } from "../interface/interface";

const resultado = document.getElementById('resultadoClima') as HTMLDivElement;

export const mostrarClima = (datos:ClimaRespuesta): void => {
    resultado.innerHTML = ''
            const fragment = document.createDocumentFragment();

            
            const rCiudad = document.createElement('P');
            rCiudad.textContent = `Ciudad: ${datos.name}`;

            const centigrados = (datos.main.temp - 273.15).toFixed(1);
            const rTemp = document.createElement('P');
            rTemp.textContent = `Temperatura actual: ${centigrados} °C`;

            const maxCentigrados = (datos.main.temp_max - 273.15).toFixed(1);
            const rTempMax = document.createElement('P');
            rTempMax.textContent = `Máxima: ${maxCentigrados} °C`;

            const minCentigrados = (datos.main.temp_min - 273.15).toFixed(1);
            const rTempMin = document.createElement('P');
            rTempMin.textContent = `Mínima: ${minCentigrados} °C`;



            fragment.append(rCiudad, rTemp, rTempMax, rTempMin)
            resultado.append(fragment)
}