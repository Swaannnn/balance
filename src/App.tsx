import { ProfilesProvider } from './context/ProfilesProvider'
import Home from './pages/Home'

const App = () => (
    <ProfilesProvider>
        <Home />
    </ProfilesProvider>
)

export default App
