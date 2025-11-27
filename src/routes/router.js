
import Router from 'express'
import { MainService } from '../services/main.js'

export const champRoute = Router()

champRoute.get('/',async (req, res)=>{
     
    res.send(JSON.stringify(await MainService.SearchALL()))
    
})


champRoute.get('/campeones', MainService.SearchChampions)

champRoute.get('/campeones/:name', MainService.SearchChampionByName)


