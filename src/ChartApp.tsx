import { HomePage } from "./Pages/HomePage"
import { WebSocketProivider } from './context/WeabsocketsContext';


const ChartApp = () => {
  return (
    <WebSocketProivider url="ws://localhost:3200">
      <h1>Welcome to React with TypeScript!</h1>
      <p>This is a simple React application using TypeScript.</p>
      <HomePage/>
    </WebSocketProivider>
  )
}

export default ChartApp

