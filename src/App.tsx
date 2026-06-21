import React from 'react';
import ServiceForm from './components/ServiceForm';
import ServiceList from './components/ServiceList';
import SearchBar from './components/SearchBar';

function App() {
  return (
    <div style={{ padding: '20px', maxWidth: '600px', margin: '0 auto' }}>
      <h1>Управление услугами</h1>
      <ServiceForm />
      <SearchBar />
      <ServiceList />
    </div>
  );
}

export default App;