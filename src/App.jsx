import { useState } from 'react';

function App() {
  const [endpoint, setEndpoint] = useState('https://crudcrud.com/api/XXXXXXXXXXXXXXX/mahasiswa');
  const [id, setId] = useState('');
  const [nama, setNama] = useState('');
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);

  const updateData = async (e) => {
    e.preventDefault();
    
    if (!endpoint || !id || !nama) {
      setMessage('❌ Semua field harus diisi!');
      return;
    }

    setLoading(true);
    setMessage('');

    const url = `${endpoint}/${id}`;

    try {
      const response = await fetch(url, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          nama: nama,
        }),
      });

      if (response.ok) {
        setMessage('✅ Data berhasil diupdate');
        setNama(''); // reset nama setelah berhasil
      } else {
        setMessage(`❌ Gagal update! Status: ${response.status}`);
      }
    } catch (error) {
      setMessage('❌ Error: ' + error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ padding: '20px', maxWidth: '600px', margin: '0 auto', fontFamily: 'Arial, sans-serif' }}>
      <h1>Update Data (PUT)</h1>

      <form onSubmit={updateData}>
        <div style={{ marginBottom: '15px' }}>
          <label>API Endpoint:</label>
          <input
            type="text"
            value={endpoint}
            onChange={(e) => setEndpoint(e.target.value)}
            placeholder="https://crudcrud.com/api"
            style={{ width: '100%', padding: '10px', marginTop: '5px' }}
          />
        </div>

        <div style={{ marginBottom: '15px' }}>
          <label>ID (_id):</label>
          <input
            type="text"
            value={id}
            onChange={(e) => setId(e.target.value)}
            placeholder="Masukkan _id"
            style={{ width: '100%', padding: '10px', marginTop: '5px' }}
          />
        </div>

        <div style={{ marginBottom: '15px' }}>
          <label>Nama Baru:</label>
          <input
            type="text"
            value={nama}
            onChange={(e) => setNama(e.target.value)}
            placeholder="Contoh: Hanippz"
            style={{ width: '100%', padding: '10px', marginTop: '5px' }}
          />
        </div>

        <button
          type="submit"
          disabled={loading}
          style={{
            padding: '12px 20px',
            background: loading ? '#666' : '#007bff',
            color: 'white',
            border: 'none',
            borderRadius: '5px',
            cursor: loading ? 'not-allowed' : 'pointer',
            fontSize: '16px',
          }}
        >
          {loading ? 'Mengupdate...' : 'Update Data'}
        </button>
      </form>

      {message && (
        <div
          style={{
            marginTop: '20px',
            padding: '15px',
            borderRadius: '5px',
            background: message.includes('✅') ? '#d4edda' : '#f8d7da',
            color: message.includes('✅') ? '#155724' : '#721c24',
            fontWeight: 'bold',
          }}
        >
          {message}
        </div>
      )}
    </div>
  );
}

export default App;