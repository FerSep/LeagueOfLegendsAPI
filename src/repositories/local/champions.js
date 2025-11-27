import { URLBASE } from "../../global.js";
import campeones from './data/campeones.json' with { type: "json" };
import { getArquetipo, getRoles, GetArquetipoId, GetRolId } from './relations.js';


    export async function SearchChampions({rol = [], arquetipo = []}){
        
        const RolId = GetRolId(rol);
        const ArqId = GetArquetipoId(arquetipo) ;

        const res = campeones
            .filter(champ => 
                (rol.length === 0 || RolId.every(r => champ.roles.includes(r))) &&
                (arquetipo.length === 0 || ArqId.every(a => champ.arquetipos.includes(a)))
            ).map( champ => ({ 
                nombre : champ.name,
                url : `${URLBASE}/campeones/${champ.name.toLocaleLowerCase()}`
            }))       
        
        return res.length ? res : null
    }
    
    export async function SearchChampionByName({name} = ''){
        const champ = campeones.find(champion => champion.name.toLocaleLowerCase() === name.toLocaleLowerCase())
        
        return champ ? {...champ,
            arquetipo:getArquetipo(champ.arquetipo),
            rol : getRoles(champ.rol)} : null;
        
        /* if(!champ) return null;

        return {
            ...champ,
            arquetipo : getArquetipo(champ.arquetipo),
            rol : getRoles(champ.rol)
        } */
    } 

