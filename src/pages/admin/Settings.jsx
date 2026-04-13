import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Save, Mail, Lock, User, ArrowLeft, Eye, EyeOff, Shield } from 'lucide-react';

const Settings = () => {
  const [activeTab, setActiveTab] = useState('admin');
  
  const [adminInfo, setAdminInfo] = useState(() => {
    const saved = localStorage.getItem('wao_admin_info');
    return saved ? JSON.parse(saved) : {
      email: 'admin@wao.org',
      password: 'WAOadmin2026!',
      name: 'Admin'
    };
  });

  const [siteSettings, setSiteSettings] = useState(() => {
    const saved = localStorage.getItem('wao_settings');
    return saved ? JSON.parse(saved) : {
      siteName: 'Women Advancement Organization',
      siteTagline: 'Empowering women and youth in South Sudan',
      address: 'Juba, South Sudan',
      phone: '+211 912 345 678',
      email: 'info@womenadvancement.org',
      facebook: 'https://facebook.com/wao',
      twitter: 'https://twitter.com/wao',
      youtube: 'https://youtube.com/wao'
    };
  });

  const [showPassword, setShowPassword] = useState(false);
  const [saved, setSaved] = useState(false);
  const [passwordError, setPasswordError] = useState('');

  const saveAdminInfo = () => {
    if (adminInfo.password.length < 6) {
      setPasswordError('Password must be at least 6 characters');
      return;
    }
    setPasswordError('');
    localStorage.setItem('wao_admin_info', JSON.stringify(adminInfo));
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  const saveSiteSettings = () => {
    localStorage.setItem('wao_settings', JSON.stringify(siteSettings));
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  return (
    <div style={{ maxWidth: '900px' }}>
      <div style={{ marginBottom: '24px' }}>
        <h1 style={{ fontSize: '24px', fontWeight: 'bold', color: '#1e293b', marginBottom: '8px' }}>Settings</h1>
        <p style={{ color: '#64748b' }}>Manage your admin account and website settings</p>
      </div>

      <div style={{ display: 'flex', gap: '8px', marginBottom: '24px', borderBottom: '1px solid #e2e8f0', paddingBottom: '12px', overflowX: 'auto' }}>
        <button
          onClick={() => setActiveTab('admin')}
          style={{
            padding: '10px 20px',
            borderRadius: '8px',
            border: 'none',
            backgroundColor: activeTab === 'admin' ? '#b85456' : 'transparent',
            color: activeTab === 'admin' ? 'white' : '#64748b',
            cursor: 'pointer',
            fontWeight: '500',
            whiteSpace: 'nowrap',
            display: 'flex',
            alignItems: 'center',
            gap: '8px'
          }}
        >
          <Shield style={{ width: 18, height: 18 }} />
          Admin Account
        </button>
        <button
          onClick={() => setActiveTab('site')}
          style={{
            padding: '10px 20px',
            borderRadius: '8px',
            border: 'none',
            backgroundColor: activeTab === 'site' ? '#b85456' : 'transparent',
            color: activeTab === 'site' ? 'white' : '#64748b',
            cursor: 'pointer',
            fontWeight: '500',
            whiteSpace: 'nowrap'
          }}
        >
          Site Settings
        </button>
      </div>

      {activeTab === 'admin' && (
        <div style={{ backgroundColor: 'white', borderRadius: '12px', boxShadow: '0 1px 3px rgba(0,0,0,0.1)', padding: '24px' }}>
          <h2 style={{ fontSize: '18px', fontWeight: '600', color: '#1e293b', marginBottom: '24px', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <User style={{ width: 20, height: 20 }} />
            Admin Credentials
          </h2>
          
          <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
            <div>
              <label style={{ display: 'block', fontSize: '14px', fontWeight: '500', color: '#374151', marginBottom: '8px' }}>Admin Name</label>
              <input
                type="text"
                value={adminInfo.name}
                onChange={(e) => setAdminInfo({ ...adminInfo, name: e.target.value })}
                style={{ width: '100%', padding: '12px 16px', border: '1px solid #d1d5db', borderRadius: '8px', fontSize: '16px', boxSizing: 'border-box' }}
              />
            </div>

            <div>
              <label style={{ display: 'block', fontSize: '14px', fontWeight: '500', color: '#374151', marginBottom: '8px' }}>Email Address</label>
              <input
                type="email"
                value={adminInfo.email}
                onChange={(e) => setAdminInfo({ ...adminInfo, email: e.target.value })}
                style={{ width: '100%', padding: '12px 16px', border: '1px solid #d1d5db', borderRadius: '8px', fontSize: '16px', boxSizing: 'border-box' }}
              />
            </div>

            <div>
              <label style={{ display: 'block', fontSize: '14px', fontWeight: '500', color: '#374151', marginBottom: '8px' }}>Password</label>
              <div style={{ position: 'relative' }}>
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={adminInfo.password}
                  onChange={(e) => setAdminInfo({ ...adminInfo, password: e.target.value })}
                  style={{ width: '100%', padding: '12px 16px', border: '1px solid #d1d5db', borderRadius: '8px', fontSize: '16px', boxSizing: 'border-box', paddingRight: '48px' }}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  style={{ position: 'absolute', right: '12px', top: '50%', transform: 'translateY(-50%)', background: 'none', border: 'none', cursor: 'pointer', color: '#9ca3af', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
                >
                  {showPassword ? <EyeOff style={{ width: 20, height: 20 }} /> : <Eye style={{ width: 20, height: 20 }} />}
                </button>
              </div>
              {passwordError && (
                <p style={{ color: '#dc2626', fontSize: '14px', marginTop: '8px' }}>{passwordError}</p>
              )}
            </div>

            <button
              onClick={saveAdminInfo}
              style={{
                width: '100%',
                padding: '14px',
                backgroundColor: '#b85456',
                color: 'white',
                fontWeight: '500',
                borderRadius: '8px',
                border: 'none',
                cursor: 'pointer',
                fontSize: '16px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '8px'
              }}
            >
              <Save style={{ width: 18, height: 18 }} />
              {saved ? 'Saved!' : 'Save Changes'}
            </button>
          </div>
        </div>
      )}

      {activeTab === 'site' && (
        <div style={{ backgroundColor: 'white', borderRadius: '12px', boxShadow: '0 1px 3px rgba(0,0,0,0.1)', padding: '24px' }}>
          <h2 style={{ fontSize: '18px', fontWeight: '600', color: '#1e293b', marginBottom: '24px' }}>Site Information</h2>
          
          <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
            <div>
              <label style={{ display: 'block', fontSize: '14px', fontWeight: '500', color: '#374151', marginBottom: '8px' }}>Organization Name</label>
              <input
                type="text"
                value={siteSettings.siteName}
                onChange={(e) => setSiteSettings({ ...siteSettings, siteName: e.target.value })}
                style={{ width: '100%', padding: '12px 16px', border: '1px solid #d1d5db', borderRadius: '8px', fontSize: '16px', boxSizing: 'border-box' }}
              />
            </div>

            <div>
              <label style={{ display: 'block', fontSize: '14px', fontWeight: '500', color: '#374151', marginBottom: '8px' }}>Tagline</label>
              <input
                type="text"
                value={siteSettings.siteTagline}
                onChange={(e) => setSiteSettings({ ...siteSettings, siteTagline: e.target.value })}
                style={{ width: '100%', padding: '12px 16px', border: '1px solid #d1d5db', borderRadius: '8px', fontSize: '16px', boxSizing: 'border-box' }}
              />
            </div>

            <div>
              <label style={{ display: 'block', fontSize: '14px', fontWeight: '500', color: '#374151', marginBottom: '8px' }}>Phone</label>
              <input
                type="tel"
                value={siteSettings.phone}
                onChange={(e) => setSiteSettings({ ...siteSettings, phone: e.target.value })}
                style={{ width: '100%', padding: '12px 16px', border: '1px solid #d1d5db', borderRadius: '8px', fontSize: '16px', boxSizing: 'border-box' }}
              />
            </div>

            <div>
              <label style={{ display: 'block', fontSize: '14px', fontWeight: '500', color: '#374151', marginBottom: '8px' }}>Email</label>
              <input
                type="email"
                value={siteSettings.email}
                onChange={(e) => setSiteSettings({ ...siteSettings, email: e.target.value })}
                style={{ width: '100%', padding: '12px 16px', border: '1px solid #d1d5db', borderRadius: '8px', fontSize: '16px', boxSizing: 'border-box' }}
              />
            </div>

            <button
              onClick={saveSiteSettings}
              style={{
                width: '100%',
                padding: '14px',
                backgroundColor: '#b85456',
                color: 'white',
                fontWeight: '500',
                borderRadius: '8px',
                border: 'none',
                cursor: 'pointer',
                fontSize: '16px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '8px'
              }}
            >
              <Save style={{ width: 18, height: 18 }} />
              {saved ? 'Saved!' : 'Save Settings'}
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Settings;