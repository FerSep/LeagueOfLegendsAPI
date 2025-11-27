
import { URLBASE } from "../global.js";
import { SearchChampions, SearchChampionByName } from "../repositories/local/champions.js";


export class MainService{

    static async SearchALL(){
        return {
            tittle : "API de League of Legends - Campeones, Roles y Arquetipos",
            campeones : `${URLBASE}/campeones`,
            roles : `${URLBASE}/roles`,
            arquetipos : `${URLBASE}/arquetipos`,
            description : "Bienvenido a la API de League of Legends. Aquí encontrarás información sobre campeones, roles y arquetipos del juego. Explora los diferentes endpoints para obtener datos detallados sobre cada categoría." + "Endpoints disponibles: " +
            " /campeones - Lista de todos los campeones." +    
            " /campeones?rol=mid&arquetipo=mago&rol=jg - Buscar campeones por roles y/o arquetipos." +
            " /campeones/:name - Obtener detalles de un campeón específico por nombre." +
            " /roles - Lista de todos los roles." +
            " /roles/:name - Obtener detalles de un rol específico por nombre." +
            " /arquetipos - Lista de todos los arquetipos." +
            " /arquetipos/:name - Obtener detalles de un arquetipo específico por nombre."
        }
    }

    static async SearchChampions(req, res){
        const { rol = [], arquetipo = [] } = req.query;
        const rolArray = Array.isArray(rol) ? rol : [rol];
        const arquetipoArray = Array.isArray(arquetipo) ? arquetipo : [arquetipo];

        let msg = !rolArray.length ? `No se encuentran campeones con el rol: ${rolArray.join(', ')}` : 
            arquetipoArray.length ? `No se encuentran campeones con el arquetipo: ${arquetipoArray.join(', ')}` : 
            `No se encuentran campeones con el arquetipo: ${arquetipoArray.join(', ')}` +
            ` y el rol: ${rolArray.join(', ')}`

        try {
            const result = await SearchChampions({ rol: rolArray, arquetipo: arquetipoArray }); 
            if(result) res.status(200).json(result);
            res.status(404).json({res: result, message: msg });

        } catch (error) {
            res.status(500).json({ error : error, message: 'Error interno del servidor' });
        }
    }

    static async SearchChampionByName(req, res){
        const  { name }  = req.params;

        try {
            const result = await SearchChampionByName({name});

            return result ? res.status(200).json(result) : 
            res.status(404).json({ message: `Campeón no encontrado con el nombre ${nombre}`});

        }catch (error) {
            res.status(500).json({ error, message: 'Error interno del servidor' });
        }
    }
}

