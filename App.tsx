import React, { useState, useCallback } from 'react';
import { AppState, CompressionSettings, CompressionResult } from './types';
import FileDropzone from './components/FileDropzone';
import SettingsPanel from './components/SettingsPanel';
import ProcessingView from './components/ProcessingView';
import ResultView from './components/ResultView';
import { ErrorIcon, VideoIcon } from './components/icons';

const App: React.FC = () => {
  const [appState, setAppState] = useState<AppState>(AppState.IDLE);
  const [file, setFile] = useState<File | null>(null);
  const [settings, setSettings] = useState<CompressionSettings>({ quality: 'balanced' });
  const [result, setResult] = useState<CompressionResult | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [progress, setProgress] = useState(0);

  const handleFileSelect = (selectedFile: File) => {
    // Limit file size to ~10GB
    if (selectedFile.size > 10 * 1024 * 1024 * 1024) {
      setError("File is too large. Please select a video under 10 GB.");
      setAppState(AppState.ERROR);
      return;
    }
    setFile(selectedFile);
    setAppState(AppState.FILE_SELECTED);
  };
  
  const resetState = () => {
    setAppState(AppState.IDLE);
    setFile(null);
    setResult(null);
    setError(null);
    setProgress(0);
  };
  
  const handleCompress = useCallback(async () => {
    if (!file) return;

    setAppState(AppState.PROCESSING);
    setError(null);
    setProgress(0);

    try {
      // Create FormData for file upload
      const formData = new FormData();
      formData.append('video', file);
      formData.append('quality', settings.quality);

      // Upload and start compression
      const apiUrl = import.meta.env.VITE_API_URL || 'http://localhost:3001';
      const compressResponse = await fetch(`${apiUrl}/compress`, {
        method: 'POST',
        body: formData,
      });

      if (!compressResponse.ok) {
        const errorData = await compressResponse.json().catch(() => ({ error: 'Failed to start compression' }));
        throw new Error(errorData.error || 'Failed to start compression');
      }

      const { jobId } = await compressResponse.json();

      // Poll for status updates
      const pollStatus = async () => {
        try {
          const statusResponse = await fetch(`${apiUrl}/status/${jobId}`);
          if (!statusResponse.ok) {
            const errorData = await statusResponse.json().catch(() => ({ error: 'Failed to get compression status' }));
            throw new Error(errorData.error || 'Failed to get compression status');
          }

          const jobStatus = await statusResponse.json();

          // Update processing state with real progress
          setProgress(jobStatus.progress || 0);

          if (jobStatus.status === 'completed') {
            setResult({
              originalSize: jobStatus.originalSize,
              compressedSize: jobStatus.compressedSize,
              fileName: jobStatus.originalFileName,
              downloadUrl: `${apiUrl}/download/${jobId}`,
            });
            setAppState(AppState.DONE);
          } else if (jobStatus.status === 'error') {
            setError(jobStatus.error || 'Compression failed');
            setAppState(AppState.ERROR);
          } else {
            // Continue polling for progress updates
            setTimeout(pollStatus, 2000);
          }
        } catch (error) {
          console.error('Status check failed:', error);
          const errorMessage = error instanceof Error ? error.message : 'Failed to check compression status';
          setError(errorMessage);
          setAppState(AppState.ERROR);
        }
      };

      // Start polling
      setTimeout(pollStatus, 2000);

    } catch (e) {
      console.error('Compression error:', e);
      const errorMessage = e instanceof Error ? e.message : 'An unexpected error occurred during compression.';
      setError(errorMessage);
      setAppState(AppState.ERROR);
    }
  }, [file, settings]);

  const renderContent = () => {
    switch (appState) {
      case AppState.IDLE:
        return <FileDropzone onFileSelect={handleFileSelect} />;
      case AppState.FILE_SELECTED:
        return file && (
          <SettingsPanel
            file={file}
            settings={settings}
            onSettingsChange={setSettings}
            onCompress={handleCompress}
            onCancel={resetState}
          />
        );
      case AppState.PROCESSING:
        return <ProcessingView progress={progress} />;
      case AppState.DONE:
        return result && <ResultView result={result} onStartOver={resetState} />;
      case AppState.ERROR:
        return (
          <div className="error-view">
            <ErrorIcon className="icon-large error-icon" />
            <h2>An Error Occurred</h2>
            <p>{error}</p>
            <button className="button-primary" onClick={resetState}>Try Again</button>
          </div>
        );
      default:
        return null;
    }
  };
  
  return (
    <>
      <div className="app">
        <header className="app-header">
          <VideoIcon className="icon-large" />
          <h1>Video Compressor Pro</h1>
        </header>
        {renderContent()}
      </div>
      <footer className="app-footer">
        Made with ❤️ by Yosef Baskin
      </footer>
    </>
  );
};

export default App;
