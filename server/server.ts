import express from 'express';
import {Server,Socket} from "socket.io";
import {createServer} from "http";
import cors from 'cors';
const app = express();
app.use(cors({origin:'http://localhost:3000'}));

//create an http server to run your app 
const httpServer = createServer(app);
//mount your socket on that server with the resorce sharing methods and url 

const io = new Server(httpServer,{
    cors:{
        origin:'http://localhost:3000',
        methods:['POST','GET'],
    }
});

interface ChatMessage{
    id:string,
    user:string,
    message:string,
    timestamp:string,
}

io.on('connection',(socket:Socket)=>{
    console.log(`User Connected :${socket.id}`);
    socket.on('send_message',(data:ChatMessage)=>{
        io.emit('receive_message',data)
    });
    socket.on('disconnect',()=>{
        console.log(`User disconnected id:${socket.id}`);
    });
});
const port  = process.env.PORT||3001;
httpServer.listen(port,()=>{
    console.log(`server is listening at port ${port}`);
})
