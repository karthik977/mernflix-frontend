import {BrowserRouter,Switch,Route} from 'react-router-dom'
import Login from './components/Login'
import Dashboard from './components/Dashboard' 
import NewMovies from './components/NewMovies'
import MovieDetails from './components/MovieDetails'
import NotFound from './components/NotFound'
import ProtectedRoute from './components/ProtectedRoute'

import './App.css';

const App = () => {
  return (
    <div>
        <BrowserRouter> 
          <Switch>
             <Route exact path="/login" component={Login} />
            <ProtectedRoute exact path="/" component={Dashboard} />
            <ProtectedRoute exact path="/new-movies" component={NewMovies} />
            <ProtectedRoute exact path="/movies/undefined" component={NotFound} />
            <ProtectedRoute exact path="/movies/:id" component={MovieDetails} />
          </Switch>
        </BrowserRouter>
    </div>
  );
}

export default App;
