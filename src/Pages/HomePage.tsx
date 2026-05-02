import { Bar } from "react-chartjs-2";
import {Chart as ChartJS, CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend, type ChartOptions} from 'chart.js'

import { PartyItem } from "../components/PartyItem";
import { useParties } from "../hooks/useParties";

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend)

// const PARTIES = [
//   // { id: '1', name: 'Partido Rojo', votes: 35 },
//   // { id: '2', name: 'Partido Azul', votes: 42 },
//   // { id: '3', name: 'Partido Verde', votes: 28},
//   // { id: '4', name: 'Partido Amarillo', votes: 23},
//   // { id: '5', name: 'Partido Naranja', votes: 15 },
// ];

// const initialParties:Party[] = PARTIES.map((party, i) =>({
//   ...party,
//   borderColor: PARTY_COLORS[i].border,
//   color: PARTY_COLORS[i].bg,
// }))


const chartOptions: ChartOptions<'bar'> = {
  responsive: true,
  plugins: {
    legend: {
      display: false,
    },
    title: {
      display: true,
      text: 'Votos por Partido Político',
      color: 'white',
      font: { size: 16 },
    },
  },
  scales: {
    y: {
      beginAtZero: true,
      title: {
        display: true,
        text: 'Cantidad de votos',
        color: 'rgba(255, 255, 255, 0.7)',
      },
      ticks: { color: 'rgba(255, 255, 255, 0.7)' },
      grid: { color: 'rgba(255, 255, 255, 0.1)' },
    },
    x: {
      title: {
        display: true,
        text: 'Partidos Políticos',
        color: 'rgba(255, 255, 255, 0.7)',
        font: { size: 16, weight: 600 },
      },
      ticks: { color: 'rgba(255, 255, 255, 0.7)' },
      grid: { color: 'rgba(255, 255, 255, 0.1)' },
    },
  },
};



export const HomePage = () => {

  const {removeParty,
    chartData,
    upadateVotes,
    upadatePartyName,
    addParty,
    parties,
    status} = useParties()


  return (
    <div className="chart-container">
        <h1>HomePage</h1>
        <h3>Conexión: {status} ...</h3>

        <div className="chart-wrapper">
            <Bar options={chartOptions} data={chartData}/>
        </div>
        <div className="controls-section">
          <div className="controls-header">
              <h2>configuracion de partidos</h2>
              <button className="btn-add" onClick={addParty}>
                  + Agregar partido
              </button>
          </div>
        <div className="party-list">
          {
            parties.map(party => (
              <PartyItem
                key={party.id}
                party={party}
                onNameChange={(newName) => upadatePartyName(party.id, newName)}
                onVotesChange={upadateVotes}
                onRemove={() => removeParty(party.id)}
                canRemove={parties.length > 1}
              />
            ))
          }

        </div>

        </div>
    </div>
  )
}
