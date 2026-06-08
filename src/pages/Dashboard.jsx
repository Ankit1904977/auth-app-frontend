import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { logout } from '../redux/slices/authSlice';
import { adminAPI } from '../utils/api';

function Sidebar({ user, isAdmin, onLogout, activeTab, setActiveTab }) {
  const initials = user?.name?.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2);

  return (
    <aside className="sidebar">
      <div className="sidebar-logo">
        <div className="sidebar-logo-dot">TP</div>
        <span>TechnoPixar</span>
      </div>

      <nav className="nav-section">
        <p className="nav-label">Navigation</p>
        <button onClick={() => setActiveTab('profile')}
          className={`nav-item ${activeTab === 'profile' ? 'active' : ''}`}
          style={{width:'100%', textAlign:'left', border:'none'}}>
          <span className="nav-icon">👤</span> My Profile
        </button>

        {isAdmin && (
          <>
            <p className="nav-label" style={{marginTop:20}}>Admin</p>
            <button onClick={() => setActiveTab('users')}
              className={`nav-item ${activeTab === 'users' ? 'active' : ''}`}
              style={{width:'100%', textAlign:'left', border:'none'}}>
              <span className="nav-icon">👥</span> Manage Users
            </button>
            <button onClick={() => setActiveTab('stats')}
              className={`nav-item ${activeTab === 'stats' ? 'active' : ''}`}
              style={{width:'100%', textAlign:'left', border:'none'}}>
              <span className="nav-icon">📊</span> Stats Overview
            </button>
          </>
        )}
      </nav>

      <div className="sidebar-user">
        <div style={{display:'flex', alignItems:'center', gap:10, marginBottom:10}}>
          <div className="user-avatar">{initials}</div>
          <div className="user-info">
            <div className="user-name">{user?.name}</div>
            <span className={`user-role ${isAdmin ? 'role-admin' : 'role-user'}`}>
              {user?.role}
            </span>
          </div>
          <button onClick={onLogout} className="btn-logout" title="Logout">Logout</button>
        </div>
        <div style={{fontSize:11,color:'var(--text-muted)',overflow:'hidden',textOverflow:'ellipsis',whiteSpace:'nowrap'}}>
          {user?.email}
        </div>
      </div>
    </aside>
  );
}

function ProfileTab({ user, isAdmin }) {
  const initials = user?.name?.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2);
  return (
    <div>
      <div className="page-header">
        <h1 className="page-title">My Profile</h1>
        <p className="page-subtitle">Your account information</p>
      </div>
      {isAdmin && (
        <div className="admin-badge-bar">
          ⚡ You have Admin privileges — access the Admin panel in the sidebar
        </div>
      )}
      <div className="profile-card">
        <div className="profile-avatar">{initials}</div>
        <div className="profile-field">
          <div className="profile-field-label">Full Name</div>
          <div className="profile-field-value">{user?.name}</div>
        </div>
        <div className="profile-field">
          <div className="profile-field-label">Email Address</div>
          <div className="profile-field-value">{user?.email}</div>
        </div>
        <div className="profile-field">
          <div className="profile-field-label">Role</div>
          <span className={`badge badge-${user?.role}`}>{user?.role}</span>
        </div>
        <div className="profile-field">
          <div className="profile-field-label">Member Since</div>
          <div className="profile-field-value">
            {user?.createdAt ? new Date(user.createdAt).toLocaleDateString('en-US', {year:'numeric',month:'long',day:'numeric'}) : '—'}
          </div>
        </div>
        {user?.lastLogin && (
          <div className="profile-field">
            <div className="profile-field-label">Last Login</div>
            <div className="profile-field-value">
              {new Date(user.lastLogin).toLocaleString()}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

function UsersTab() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const { user: me } = useSelector((state) => state.auth);

  useEffect(() => {
    adminAPI.getUsers()
      .then(r => setUsers(r.data.users))
      .catch(e => setError(e.response?.data?.message || 'Failed to load users'))
      .finally(() => setLoading(false));
  }, []);

  const handleToggle = async (id, isActive) => {
    try {
      await adminAPI.toggleUser(id);
      setUsers(u => u.map(x => x._id === id ? {...x, isActive: !x.isActive} : x));
    } catch(e) {
      alert(e.response?.data?.message || 'Failed to update user');
    }
  };

  if (loading) return <div style={{padding:40, textAlign:'center'}}><span className="spinner spinner-lg" /></div>;
  if (error) return <div className="alert alert-error">{error}</div>;

  return (
    <div>
      <div className="page-header">
        <h1 className="page-title">Manage Users</h1>
        <p className="page-subtitle">{users.length} registered account{users.length !== 1 ? 's' : ''}</p>
      </div>
      <div className="section-card">
        <div className="section-header">
          <span className="section-title">All Users</span>
          <span style={{fontSize:12,color:'var(--text-muted)'}}>{users.length} total</span>
        </div>
        <div style={{overflowX:'auto'}}>
          <table className="table">
            <thead>
              <tr>
                <th>Name</th>
                <th>Email</th>
                <th>Role</th>
                <th>Status</th>
                <th>Joined</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {users.map(u => (
                <tr key={u._id}>
                  <td style={{fontWeight:500}}>{u.name}</td>
                  <td style={{color:'var(--text-muted)',fontSize:13}}>{u.email}</td>
                  <td><span className={`badge badge-${u.role}`}>{u.role}</span></td>
                  <td><span className={`badge badge-${u.isActive ? 'active' : 'inactive'}`}>{u.isActive ? 'Active' : 'Inactive'}</span></td>
                  <td style={{fontSize:12,color:'var(--text-muted)'}}>{new Date(u.createdAt).toLocaleDateString()}</td>
                  <td>
                    {u._id !== me?._id
                      ? <button
                          onClick={() => handleToggle(u._id, u.isActive)}
                          className={`btn-toggle ${u.isActive ? 'btn-toggle-deactivate' : 'btn-toggle-activate'}`}>
                          {u.isActive ? 'Deactivate' : 'Activate'}
                        </button>
                      : <span style={{fontSize:12,color:'var(--text-muted)'}}>You</span>
                    }
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

function StatsTab() {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    adminAPI.getStats()
      .then(r => setStats(r.data.stats))
      .catch(e => setError(e.response?.data?.message || 'Failed to load stats'))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <div style={{padding:40,textAlign:'center'}}><span className="spinner spinner-lg" /></div>;
  if (error) return <div className="alert alert-error">{error}</div>;

  const cards = [
    { label: 'Total Users', value: stats?.totalUsers, icon: '👥' },
    { label: 'Admin Accounts', value: stats?.totalAdmins, icon: '⚡' },
    { label: 'Regular Users', value: stats?.totalRegularUsers, icon: '👤' },
    { label: 'Active Accounts', value: stats?.activeUsers, icon: '✅' },
    { label: 'New This Week', value: stats?.recentRegistrations, icon: '🆕' },
  ];

  return (
    <div>
      <div className="page-header">
        <h1 className="page-title">Stats Overview</h1>
        <p className="page-subtitle">Platform analytics and user metrics</p>
      </div>
      <div className="stats-grid">
        {cards.map(c => (
          <div key={c.label} className="stat-card">
            <div className="stat-icon">{c.icon}</div>
            <div className="stat-value">{c.value ?? 0}</div>
            <div className="stat-label">{c.label}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function Dashboard() {
  const dispatch = useDispatch();
  const { user, isAuthenticated } = useSelector((state) => state.auth);
  const isAdmin = user?.role === 'admin';
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('profile');

  const handleLogout = () => {
    dispatch(logout());
    navigate('/login');
  };

  const tabContent = {
    profile: <ProfileTab user={user} isAdmin={isAdmin} />,
    users: isAdmin ? <UsersTab /> : null,
    stats: isAdmin ? <StatsTab /> : null,
  };

  return (
    <div className="dashboard-layout">
      <Sidebar
        user={user} isAdmin={isAdmin}
        onLogout={handleLogout}
        activeTab={activeTab} setActiveTab={setActiveTab}
      />
      <main className="main-content">
        {tabContent[activeTab] || tabContent['profile']}
      </main>
    </div>
  );
}
