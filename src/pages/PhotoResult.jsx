import { useLocation, useNavigate } from 'react-router-dom';
import './PhotoResult.css';

export default function PhotoResult() {
  const location = useLocation();
  const navigate = useNavigate();

  const state = location.state;

  // if there's no image data just send them back to the list
  if (!state || !state.imageData) {
    navigate('/list', { replace: true });
    return null;
  }

  const { imageData, employee } = state;
  const employeeName = employee?.name || employee?.Name || 'Employee';

  const today = new Date().toLocaleDateString('en-GB', {
    day: '2-digit', month: 'long', year: 'numeric',
  });

  function handleDownload() {
    // create a temp anchor, click it, then remove it - old trick but works
    const a = document.createElement('a');
    a.href     = imageData;
    a.download = 'photo.jpg';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
  }

  return (
    <div className="photo-page">

      {/* Navbar */}
      <nav className="photo-navbar">
        <button className="photo-back-btn" onClick={() => navigate('/list')}>← Back</button>
        <span className="photo-brand">Employee Portal</span>
      </nav>

      <div className="photo-content">
        <h1 className="photo-heading">Photo Captured</h1>
        <p className="photo-sub">{employeeName}</p>

        <div className="photo-card">
          <img src={imageData} alt={employeeName} className="photo-img" />
          <div className="photo-meta">
            <span className="photo-meta-name">{employeeName}</span>
            <span className="photo-meta-date">Taken {today}</span>
          </div>
        </div>

        <div className="photo-actions">
          <button className="btn-retake"   onClick={() => navigate('/list')}>Retake</button>
          <button className="btn-download" onClick={handleDownload}>Download</button>
        </div>
      </div>

    </div>
  );
}
