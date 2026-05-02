//& Contexto de websockets

import { createContext, useCallback, useEffect, useState, type ReactNode } from "react";

type ConectionStatus = | 'connecting' | 'connected' | 'disconnected' | 'error';

export interface SocketsMessage {
    type: SendType;
    payload: unknown;
}

export interface SocketsResponse {
    type: ResponseType;
    payload: unknown;
}

type SendType =
  | 'GET_PARTIES'
  | 'ADD_PARTY'
  | 'UPDATE_PARTY'
  | 'DELETE_PARTY'
  | 'INCREMENT_VOTES'
  | 'DECREMENT_VOTES';

type ResponseType =
  | 'PARTIES_LIST'
  | 'PARTY_ADDED'
  | 'PARTY_UPDATED'
  | 'PARTY_DELETED'
  | 'VOTES_UPDATED'
  | 'ERROR';

interface WebSocketContextState {
    status: ConectionStatus;
    lastMessage:SocketsResponse | null;
    send:(message: SocketsMessage) => void
}

export const WebSocketContext = createContext({ } as WebSocketContextState);

interface Props {
    children: ReactNode;
    url: string;
}

export const WebSocketProivider = ({children, url}:Props )=> {

    const [status, setStatus] = useState<ConectionStatus>('connecting')
    const [socket, setSocket] = useState<WebSocket|null>(null)

    //^^ Aqui veremos los ultimos menssajes emitidos
    const [lastMessage, setLasMessage] = useState< SocketsResponse | null >(null)
    
    const connect = useCallback( () => {
        const ws = new WebSocket(url);
    
        ws.addEventListener('open', () => {
            setSocket(ws)
            setStatus('connected')
        })
    
    
        ws.addEventListener('close', () => {
            setSocket(ws)
            setStatus('disconnected')
        })
    
    
        ws.addEventListener('error', (event) => {
            console.log({customError: event});  
        });

        ws.addEventListener('message', event => {
            console.log({event});
            const message = JSON.parse(event.data)
            setLasMessage(message);
            console.log({message});
        })

        return ws;

    },[url])

    //^ Cambios de conexcion en REACT
    useEffect(() => {
        //TODO message
        const ws = connect();

        return () => {
            if (ws.readyState === WebSocket.OPEN) {
                ws.close()
            }
        }
    }, [connect])

    //^ Funcion de Re-conexion
    useEffect(() => {
      let interval: ReturnType<typeof setInterval>
        if (status === 'disconnected') {
            interval = setInterval(() => {
                console.log('Reconectado cada segundo...');
                connect()
            },1000)
            
      }
    
      return () => {
        if(interval){
            clearInterval(interval)
        }
      }
    }, [status, connect])
    //^-----------------------

    const send = (message: SocketsMessage) => {
        if (!socket) throw new Error('socket no conectado')
        if (status !== 'connected') throw new Error('socket no conectado (status)')

        const jsonMessage = JSON.stringify(message)
        socket.send(jsonMessage)
    }

    return (
        <WebSocketContext
            value={{
                status: status,
                send: send,
                lastMessage: lastMessage
            }}
        >
            {children}
        </WebSocketContext>
    )
}