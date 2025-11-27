import roles from '../../models/local/roles.json';
import campeones from '../../models/local/campeones.json';
import { getArquetipo } from './relations.js';
import { URLBASE } from '../../global.js';

export class rolModel {
    static async getAllRoles() {
        return roles.map(role => {
            return {
                nombre: role.name,
                url: `${URLBASE}/roles/${role.name.toLocaleLowerCase()}`
            }
        });
    }

    static async getByRole(input) {
        return roles.filter(role => role.name.toLocaleLowerCase() === input.toLocaleLowerCase())
            .map(role => {
                return {
                    id: role.id,
                    nombre: role.name,
                    icon: role.icon,
                    descripcion: role.description,
                    arquetipos : getArquetipo(role.arquetipos),
                    campeones: getChampRole(role.id)
                }
            });
    }
}

function getChampRole(id) {
    
    return campeones.filter(champ => {
            return champ.rol.includes(id)
        }).map(champ => {
            return {
                nombre: champ.name,
                url: `${URLBASE}/campeones/${champ.name.toLocaleLowerCase()}`,
            }
        }) 
}