import { render } from '@testing-library/react';
import { Provider } from 'react-redux';
import { MemoryRouter } from 'react-router';
import { App } from '../App';
import { createStore } from '../store/store';

export function renderAt(url: string) {
  render(
    <Provider store={createStore()}>
      <MemoryRouter initialEntries={[url]}>
        <App />
      </MemoryRouter>
    </Provider>,
  );
}
