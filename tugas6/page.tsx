import React from 'react';
// Tidak ada import selain React dan file CSS lokal.
import './page.css'; 

// --- Interface Data Sederhana (untuk Type Safety) ---
interface StatusData {
  label: string;
  value: number;
}

interface ChatData {
  name: string;
  message: string;
  timeAgo: string;
  likes: number;
}

// --- Komponen Pembantu ---

// 1. Status/Jurnal Mengajar
const JurnalStatus: React.FC = () => {
  const statusItems: StatusData[] = [
    { label: 'Hadir', value: 0 },
    { label: 'Tidak Hadir', value: 0 },
    { label: 'Belum', value: 0 },
    { label: 'Draft', value: 0 },
    { label: 'Simpan', value: 0 },
  ];

  return (
    <div className="card jurnal-status-card">
      <div className="card-header-top">
        <h3 className="card-title">Jurnal Mengajar</h3>
        <div className="jurnal-tabs">
          <span className="tab active">XI RPL 4</span>
          <span className="tab">09/29/2025</span>
          <span className="close-tab">×</span>
        </div>
      </div>
      
      <div className="status-grid">
        {statusItems.map((item) => (
          <div key={item.label} className="status-item">
            <div className="status-value">{item.value}</div>
            <div className="status-label">{item.label}</div>
          </div>
        ))}
      </div>
    </div>
  );
};

// 2. Guru Terbaik
const GuruTerbaik: React.FC = () => (
  <div className="card guru-terbaik-card">
    <h3 className="card-title">Guru Terbaik</h3>
    <p>Belum ada guru terbaik</p>
    <div className="avatar-lg"></div>
  </div>
);

// 3. Aplikasi
const AplikasiSection: React.FC = () => {
  const apps = ['JURNAL MENGAJAR', 'NILAI', 'AKADEMIK', 'PRESENSI', 'RAPOR'];
  // Asumsikan ikon diwakili oleh simbol sederhana
  const icons = ['📄', '📈', '🎓', '🚪', '🏅']; 

  return (
    <>
      <h2 className="section-title">Aplikasi</h2>
      <div className="aplikasi-list">
        {apps.map((name, index) => (
          <div key={name} className="aplikasi-card">
            <div className="app-icon">{icons[index]}</div>
            <div className="app-label">{name}</div>
          </div>
        ))}
      </div>
    </>
  );
};

// 4. News
const NewsSection: React.FC = () => (
  <div className="card news-card">
    <h3 className="card-title news-title">
        <span role="img" aria-label="news icon">📰</span> News
    </h3>
    <div className="news-content">
      <div className="news-image">

[Image of a smartphone app screenshot]
</div>
      <h4>APLIKASI CUTI TERBARU</h4>
      <p className="news-desc">
        Aplikasi CUTI 3.0. Kami informasikan bahwa Aplikasi CUTI telah diperbarui ke versi 3.0. Pembaruan ini dilakukan untuk menyesuaikan sistem dengan kebijakan Cuti.
      </p>
      <small>5 hari yang lalu</small>
    </div>
  </div>
);

// 5. Jadwal dan To Do List (digabungkan untuk tata letak)
const BottomWidgets: React.FC = () => (
  <div className="bottom-widgets">
    <div className="card jadwal-card">
      <h3 className="card-title">
        <span role="img" aria-label="schedule icon">📅</span> Jadwal Mengajar Hari Ini
      </h3>
      <p>XI RPL 4 | 14:00 - 14:45</p>
    </div>
    <div className="card todo-card">
      <h3 className="card-title">
        <span role="img" aria-label="list icon">📝</span> To Do List
      </h3>
      <div className="todo-buttons">
        <button className="todo-btn">To Do</button>
        <button className="todo-btn active">Doing</button>
        <button className="todo-btn">Done</button>
      </div>
    </div>
  </div>
);

// 6. Sidebar Chat
const SidebarChat: React.FC = () => {
  const chats: ChatData[] = [
    { name: 'DANIEL DUMA TAHAN', message: 'tabe, ada liat kunci motor ku?', timeAgo: '2 hari yang lalu', likes: 0 },
    { name: 'ANANDA DZIMAH AMALIA', message: 'keren sekali ini aplikasinya :)', timeAgo: '2 hari yang lalu', likes: 0 },
    // ... data chat lainnya
  ];

  return (
    <div className="sidebar-chat">
      <div className="sidebar-header">
        <h3 className="sidebar-title">Sapa Guru</h3>
        <div className="user-profile">
          <span className="username">TEZIVIANTO</span>
          <div className="avatar-sm"></div>
        </div>
      </div>
      
      <div className="chat-list">
        {chats.map((chat, index) => (
          <div key={index} className="chat-item">
            <div className="avatar-xs"></div> 
            <div className="chat-details">
              <p className="chat-name">{chat.name}</p>
              <p className="chat-message">{chat.message}</p>
              <div className="chat-footer">
                <span className="likes">❤️ {chat.likes} orang suka</span>
                <span className="time">{chat.timeAgo}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
      
      <div className="chat-input-area">
        <input type="text" placeholder="Ketik sesuatu..." />
        <button className="send-btn">✉️</button>
      </div>
    </div>
  );
};

// --- Komponen Dashboard Utama ---
const Dashboard: React.FC = () => {
  return (
    <div className="dashboard-wrapper">
      <header className="main-nav">
        <h1>SMK TELKOM MAKASSAR</h1>
      </header>
      
      <div className="dashboard-container">
        {/* Kolom Kiri: Main Content */}
        <div className="main-content">
          <div className="top-widgets">
            <JurnalStatus />
            <GuruTerbaik />
          </div>

          <div className="aplikasi-section">
            <AplikasiSection />
          </div>
          
          <div className="middle-bottom-widgets">
            <NewsSection />
            <BottomWidgets />
          </div>
        </div>

        {/* Kolom Kanan: Sidebar Chat */}
        <SidebarChat />
      </div>
    </div>
  );
};

export default Dashboard;