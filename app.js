import express from "express"
import {Server} from 'socket.io'
import http from 'http'
import { fileURLToPath } from 'url';
import path from 'path';
const app = express();


const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

app.set('view engine','ejs')
app.use(express.static(path.join(__dirname,'public')))


app.get('/',(req,res)=>{
    res.render('index');
})

const httpServer = http.createServer(app);

const io = new Server(httpServer);

io.on('connection',socket=>{
    console.log(socket.id);
  socket.on('player',(e)=>{
    socket.broadcast.emit('players',e);
  })
  socket.on('bullet',(e)=>{
    console.log(e);
    socket.broadcast.emit('bullets',e);
  })

  socket.on('disconnect',()=>{
    console.log('Disconnected: ',socket.id);

    io.emit('playerDisconnect',socket.id)
  })
})

httpServer.listen(5000,()=>{console.log("server started on 5000")})