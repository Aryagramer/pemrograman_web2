'use client';

export default function ProfilePage() {
  return (
    <main style={{ 
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #FFB6C1 0%, #87CEEB 50%, #FFA500 100%)',
      padding: '40px 20px',
      fontFamily: 'system-ui, -apple-system, sans-serif',
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center'
    }}>
      <div style={{
        background: 'white',
        borderRadius: '30px',
        padding: '40px',
        maxWidth: '500px',
        width: '100%',
        boxShadow: '0 20px 60px rgba(0,0,0,0.15)',
        animation: 'fadeIn 0.6s ease-in'
      }}>
        <div style={{
          textAlign: 'center',
          marginBottom: '30px'
        }}>
          <div style={{
            width: '120px',
            height: '120px',
            background: 'linear-gradient(135deg, #FFB6C1, #FFA500)',
            borderRadius: '50%',
            margin: '0 auto 20px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: '60px',
            boxShadow: '0 10px 30px rgba(255,182,193,0.4)'
          }}>
            👨‍🎓
          </div>
          <h1 style={{
            color: '#FF69B4',
            fontSize: '2.5rem',
            margin: '0 0 10px 0',
            fontWeight: 'bold'
          }}>Profil Mahasiswa</h1>
          <div style={{
            width: '60px',
            height: '4px',
            background: 'linear-gradient(90deg, #FFB6C1, #87CEEB, #FFA500)',
            margin: '0 auto',
            borderRadius: '2px'
          }}></div>
        </div>

        <div style={{ marginBottom: '30px' }}>
          <div style={{
            background: 'linear-gradient(135deg, #FFE4E1, #E0F6FF)',
            padding: '20px',
            borderRadius: '15px',
            marginBottom: '15px',
            borderLeft: '5px solid #FFB6C1'
          }}>
            <p style={{ 
              margin: '0',
              fontSize: '14px',
              color: '#666',
              marginBottom: '5px'
            }}>📝 Nama</p>
            <p style={{
              margin: '0',
              fontSize: '18px',
              fontWeight: 'bold',
              color: '#333'
            }}>Arya Zaidan Zidna Fann</p>
          </div>

          <div style={{
            background: 'linear-gradient(135deg, #E0F6FF, #FFE4E1)',
            padding: '20px',
            borderRadius: '15px',
            marginBottom: '15px',
            borderLeft: '5px solid #87CEEB'
          }}>
            <p style={{ 
              margin: '0',
              fontSize: '14px',
              color: '#666',
              marginBottom: '5px'
            }}>🎓 NIM</p>
            <p style={{
              margin: '0',
              fontSize: '18px',
              fontWeight: 'bold',
              color: '#333'
            }}>3.34.24.3.02</p>
          </div>

          <div style={{
            background: 'linear-gradient(135deg, #FFE4E1, #FFF5E6)',
            padding: '20px',
            borderRadius: '15px',
            borderLeft: '5px solid #FFA500'
          }}>
            <p style={{ 
              margin: '0',
              fontSize: '14px',
              color: '#666',
              marginBottom: '8px'
            }}>💡 Minat</p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
              <span style={{
                background: '#FFB6C1',
                color: 'white',
                padding: '8px 15px',
                borderRadius: '20px',
                fontSize: '14px',
                fontWeight: '500'
              }}>Big Data</span>
              <span style={{
                background: '#87CEEB',
                color: 'white',
                padding: '8px 15px',
                borderRadius: '20px',
                fontSize: '14px',
                fontWeight: '500'
              }}>Cyber Security</span>
              <span style={{
                background: '#FFA500',
                color: 'white',
                padding: '8px 15px',
                borderRadius: '20px',
                fontSize: '14px',
                fontWeight: '500'
              }}>IoT</span>
            </div>
          </div>
        </div>

        <a href="/" style={{
          display: 'inline-block',
          background: 'linear-gradient(135deg, #FF69B4, #FFA500)',
          color: 'white',
          padding: '15px 40px',
          borderRadius: '25px',
          textDecoration: 'none',
          fontWeight: 'bold',
          fontSize: '16px',
          boxShadow: '0 8px 20px rgba(255,105,180,0.3)',
          transition: 'transform 0.2s, box-shadow 0.2s',
          width: '100%',
          textAlign: 'center',
          boxSizing: 'border-box'
        }}
        onMouseOver={(e) => {
          e.currentTarget.style.transform = 'translateY(-2px)';
          e.currentTarget.style.boxShadow = '0 12px 30px rgba(255,105,180,0.4)';
        }}
        onMouseOut={(e) => {
          e.currentTarget.style.transform = 'translateY(0)';
          e.currentTarget.style.boxShadow = '0 8px 20px rgba(255,105,180,0.3)';
        }}>
          ← Kembali ke Home
        </a>
      </div>
    </main>
  );
}
