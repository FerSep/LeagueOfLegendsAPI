import { URLBASE } from "../../global.js"
import arquetipos from './data/arquetipos.json' with { type: "json" };
import roles from './data/roles.json' with { type: "json" };


export  function getArquetipo(array){
    return array.map(id =>{
        const arq = arquetipos.find(arquetipo => arquetipo.id === id)
            return arq ? 
                {
                    nombre: arq.name,
                    url : `${URLBASE}/arquetipos/${arq.name}`,
                }
            : ''
    })
}

export  function getRoles(array){
    return array.map(id =>{
        const rol = roles.find(role => role.id === id)
        return rol ?
             {
                    nombre: rol.name,
                    url : `${URLBASE}/roles/${rol.name}`,
            } : ''
        })
}

export function GetRolId(input){
  const rol = roles.filter(r => input.includes(r.name));

  return rol.length ? rol.map(r => r.id) : 0;

}
export function GetArquetipoId(input){
    const arquetipo = arquetipos.filter(a => input.includes(a.name));

    return arquetipo.length ? arquetipo.map(a => a.id) : 0;

}