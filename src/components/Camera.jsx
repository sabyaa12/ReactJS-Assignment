import { useRef, useState, useEffect } from 'react';

export default function Camera({ onCapture }) {
  const videoRef  = useRef(null);
  const canvasRef = useRef(null);
  const streamRef = useRef(null); // using ref not state so it doesn't trigger re-renders
  const [streaming, setStreaming] = useState(false);
  const [permError, setPermError] = useState(false);

  // stop the camera stream when the component unmounts
  useEffect(() => () => {
    streamRef.current?.getTracks().forEach((t) => t.stop());
  }, []);

  async function startCamera() {
    try {
      const s = await navigator.mediaDevices.getUserMedia({ video: true });
      streamRef.current    = s;
      videoRef.current.srcObject = s;
      setStreaming(true);
    } catch {
      setPermError(true);
    }
  }

  function capture() {
    const canvas = canvasRef.current;
    canvas.width  = 640;
    canvas.height = 480;
    canvas.getContext('2d').drawImage(videoRef.current, 0, 0, 640, 480);
    const dataURL = canvas.toDataURL('image/jpeg');
    // stop stream after capture
    streamRef.current?.getTracks().forEach((t) => t.stop());
    setStreaming(false);
    onCapture(dataURL);
  }

  // small helper to keep inline button styles tidy
  const btn = (bg) => ({
    border: 'none', borderRadius: 7,
    padding: '9px 18px',
    fontSize: 13, fontWeight: 500,
    cursor: 'pointer',
    fontFamily: 'Inter, sans-serif',
    color: '#fff', background: bg,
  });

  return (
    <div>
      {!streaming && (
        <button type="button" style={btn('#4F46E5')} onClick={startCamera}>
          Start Camera
        </button>
      )}

      <video
        ref={videoRef}
        autoPlay playsInline muted
        style={{
          display: streaming ? 'block' : 'none',
          width: '100%', borderRadius: 8,
          maxHeight: 260, objectFit: 'cover',
        }}
      />
      <canvas ref={canvasRef} style={{ display: 'none' }} />

      {streaming && (
        <button type="button" style={{ ...btn('#0F172A'), marginTop: 10 }} onClick={capture}>
          Capture
        </button>
      )}

      {permError && (
        <p style={{ fontSize: 13, color: '#EF4444', marginTop: 8 }}>
          Camera access was denied.
        </p>
      )}
    </div>
  );
}
