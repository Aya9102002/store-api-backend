import express, { Request, Response } from 'express'
import bodyParser from 'body-parser'
import userRoutes from './handlers/user'
import productRoutes from './handlers/product'
import orderRoutes from './handlers/order'
import logger from './middleware/logger'
import dashboardRoutes from './handlers/dashboard'

const app: express.Application = express()
const address: string = "0.0.0.0:3000"

app.use(bodyParser.json())
app.use(logger);
userRoutes(app);
dashboardRoutes(app);
productRoutes(app);
orderRoutes(app);


app.get('/', function (req: Request, res: Response) {
    res.send('Hello World!')
})
export default app;

app.listen(3000, function () {
    console.log(`starting app on: ${address}`)
})
