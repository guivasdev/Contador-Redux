import { Provider } from 'react-redux';
import { ContadorView } from '../../components/ContadorView';
import { store } from '../store/store';
export default function HomeScreen() {

  return (
    <Provider store={store}>
      <ContadorView />
    </Provider>


  );
}
