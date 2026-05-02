
import type { ChartData } from 'chart.js'
import { use, useEffect, useState } from 'react'
import { WebSocketContext, type SocketsResponse } from '../context/WeabsocketsContext'
import type { Party } from '../types'

    const PARTY_COLORS = [
  { bg: 'rgba(220, 53, 69, 0.2)', border: 'rgb(220, 53, 69)' },
  { bg: 'rgba(0, 123, 255, 0.2)', border: 'rgb(0, 123, 255)' },
  { bg: 'rgba(40, 167, 69, 0.2)', border: 'rgb(40, 167, 69)' },
  { bg: 'rgba(255, 193, 7, 0.2)', border: 'rgb(255, 193, 7)' },
  { bg: 'rgba(255, 152, 0, 0.2)', border: 'rgb(255, 152, 0)' },
  { bg: 'rgba(153, 102, 255, 0.2)',border: 'rgb(153, 102, 255)'},
  { bg: 'rgba(75, 192, 192, 0.2)', border: 'rgb(75, 192, 192)' },
  { bg: 'rgba(255, 99, 132, 0.2)', border: 'rgb(255, 99, 132)' },
];

export const useParties = () => {
  const {status, lastMessage, send} = use(WebSocketContext)
    const [parties, setParties] = useState<Party[]>([])
  
    const handleLastMessage = (message: SocketsResponse) => {
      const {type, payload} = message;
  
      switch (type) {
        case 'PARTIES_LIST': {
          setParties(payload as Party[]);
          break;
        }
  
        case 'PARTY_UPDATED': 
        case 'VOTES_UPDATED': {
          const updateaParty = message.payload as Party;
          setParties(prev => {
            return prev.map( party => 
              party.id === updateaParty.id ? updateaParty : party
            )
          })
          break;
        }
  
        case 'PARTY_ADDED': {
          const newParty = message.payload as Party;
          setParties(prev => [...prev, newParty])
          break
        }
  
        case 'PARTY_DELETED': {
          const deleteParty = message.payload as Party;
          setParties(prev => prev.filter(party => party.id !== deleteParty.id))
          break
        }
      
        default:
          throw new Error(`unknown type${type}`)
          break;
      }
    }
  
  
    useEffect(() => {
      if( lastMessage ){
        handleLastMessage( lastMessage )
      }
    }, [lastMessage])
    
    
    const upadatePartyName = (id: string, newName:string) => {
      send({ type: 'UPDATE_PARTY', payload: {id: id, name: newName}})
      // setParties((prev) => 
      //   prev.map((party) => 
      //     party.id === id ? { ...party, name: newName}: party
      //   ))
    }
    //^ Estamos tomando la data actual pero no disparando el websocket
    const upadateVotes = (id: string, value:number) => {
      send({ type: value > 0 ? 'INCREMENT_VOTES' : 'DECREMENT_VOTES', payload: {id: id}})
  
      // setParties((prev) => 
      //   prev.map((party) => 
      //     party.id === id ? { ...party, votes: party.votes + value}: party
      //   ))
    }
    const addParty = () => {
      const color = PARTY_COLORS[parties.length % PARTY_COLORS.length]
      send({type: 'ADD_PARTY', payload: {
        name: `Nuevo partido ${parties.length + 1}`,
        votes: 0,
        color: color.bg,
        borderColor: color.border
      }})
  
      // const newParty: Party = {
      //   id: `${parties.length + 1}`,
      //   name: `Nuevo partido ${parties.length + 1}`,
      //   votes: 0,
      //   color: color.bg,
      //   borderColor: color.border
      // }
      // setParties((prev) => [...prev, newParty])
    }
    const removeParty = (id: string) => {
      // const currentParties = parties.filter((party) => party.id !== id)
      // setParties(currentParties)
      send({ type: 'DELETE_PARTY', payload: { id } })
    }
  
    const chartData: ChartData<'bar'> = {
      labels: parties.map((p) => p.name),
      datasets: [
        {
          data: parties.map((p) => p.votes),
          backgroundColor: parties.map((c) => c.color),
          borderColor: parties.map((c) => c.borderColor),
          borderWidth: 2,
        },
      ],
    };
  
    return {
    removeParty,
    chartData,
    upadateVotes,
    upadatePartyName,
    addParty,
    parties,
    status,
  }
}
