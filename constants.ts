// Theme Colors
export const COLORS = {
  background: '#000000',
  accent: '#39FF14', // Neon Green
  warning: '#FFD700',
  danger: '#FF3333',
  safe: '#00FF41',
  text: '#F0F0F0',
};

// Mock Data for History
export const HISTORY_DATA = [
  { id: 'REC-001', time: '2023-10-27 14:32:11', type: 'Video Stream', verdict: 'VERIFIED', confidence: 98.4 },
  { id: 'REC-002', time: '2023-10-27 14:15:05', type: 'Image Upload', verdict: 'MANIPULATED', confidence: 92.1 },
  { id: 'REC-003', time: '2023-10-27 13:48:22', type: 'Audio Clip', verdict: 'REVIEW REQUIRED', confidence: 65.8 },
  { id: 'REC-004', time: '2023-10-27 12:10:55', type: 'Video Stream', verdict: 'VERIFIED', confidence: 99.1 },
  { id: 'REC-005', time: '2023-10-27 11:25:30', type: 'Image Upload', verdict: 'MANIPULATED', confidence: 88.5 },
];

export const SCENARIOS = [
  { id: '1', name: 'Scenario A: Face Swap Attack (DeepFake)' },
  { id: '2', name: 'Scenario B: AI-Generated Voice (Vishing)' },
  { id: '3', name: 'Scenario C: Pixel Manipulation (Metadata)' },
];

export const MOCK_LOGS = [
  "[SYSTEM] Initializing TruthGuard Core v2.4...",
  "[NETWORK] Connection established to local node.",
  "[AI-MODEL] Deepfake-Detector-v1 loaded successfully.",
  "[CAMERA] Video feed stream active (1080p @ 60fps).",
  "[SECURITY] Demo Environment: Write access disabled.",
];