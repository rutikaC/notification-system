import { Server} from "socket.io"


export let io: Server;

export const setIO = (socketIO: Server) => {
    io = socketIO;
}