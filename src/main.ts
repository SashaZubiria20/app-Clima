import type { ClimaRespuesta } from './interface/interface';
import './style.css';
import { mostrarClima } from './utils/clima';

const form = document.getElementById('formulario') as HTMLFormElement;
const selectProvincia = document.getElementById('provincia') as HTMLSelectElement;
const inputCiudad = document.getElementById('ciudad') as HTMLInputElement;

const apiKey = import.meta.env.VITE_API_KEY;

form.addEventListener('submit', (e) =>{
    e.preventDefault()
    const provincia = selectProvincia.value;
    const ciudad = inputCiudad.value;

    if(provincia === '' || ciudad === ''){
        const errorPrevio = form.querySelector('.vacio');
        if (errorPrevio) {
            errorPrevio.remove();
        }

        const vacio = document.createElement('P');
        vacio.textContent = 'Debe completar los campos';
        vacio.classList.add('vacio');
        form.prepend(vacio);
        return;
    }else{
        const errorPrevio = form.querySelector('.vacio');
        if (errorPrevio) {
        errorPrevio.remove();
        }

        fetch(`https://api.openweathermap.org/data/2.5/weather?q=${inputCiudad.value},${selectProvincia.value}&appid=${apiKey}&lang=es`)
        .then(res => res.ok ? Promise.resolve(res) : Promise.reject(res))
        .then(res => res.json())
        .then((datos:ClimaRespuesta) => {
            mostrarClima(datos);
        })
    }
})