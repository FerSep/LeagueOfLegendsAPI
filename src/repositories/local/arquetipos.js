import arquetipo from '../../models/local/arquetipos.json';
import URLBASE from '../../global.js';
import campeones from '../../models/local/campeones.json';
import { getRoles } from './relations.js';
 
const URL = URLBASE;

export class arquetipoModel {
    static async getAllArquetipos(){
        return arquetipo.map(arc => {
            return {
                nombre: arc.name,
                url: `${URL}/arquetipos/${arc.name.toLocaleLowerCase()}`
            }
        })
    }

    static async getByArquetipo(input){
        return arquetipo.filter(arc => arc.name.toLocaleLowerCase() === input.toLocaleLowerCase())
        .map(arc => {
            return {
                id: arc.id,
                nombre: arc.name,
                icon : arc.icon,
                descripcion: arc.description,
                roles: getRoles(arc.roles),
                campeones: getChampionsArc(arc.id)
            }
        })
    }
}

function getChampionsArc(array) {
    
    return campeones.filter(champ => {
            return champ.arquetipo.includes(array)
        }).map(champ => {
            return {
                nombre: champ.name,
                url: `${URL}/campeones/${champ.name.toLocaleLowerCase()}`,
            }
        }) 
}