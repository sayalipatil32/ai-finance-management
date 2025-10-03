import React, { useState } from 'react';
import { createWorker } from 'tesseract.js';
import { useDropzone } from 'react-dropzone';

export default function ReceiptScanner() {
  const [text, setText] = useState('');
  const [loading, setLoading] = useState(false);

  const { getRootProps, getInputProps } = useDropzone({
    accept: { 'image/*': [] },
    onDrop: async (acceptedFiles) => {
      const file = acceptedFiles[0];
      setLoading(true);
      const worker = createWorker({
        logger: m => console.log(m)
      });
      await worker.load();
      await worker.loadLanguage('eng');
      await worker.initialize('eng');
      const { data } = await worker.recognize(file);
      setText(data.text);
      await worker.terminate();
      setLoading(false);
    },
  });

  return (
    <div style={{ maxWidth: '600px', margin: 'auto', padding: '20px' }}>
      <h2>Scan Your Receipt</h2>
      <div {...getRootProps()} style={{ border: '2px dashed gray', padding: '20px', cursor: 'pointer' }}>
        <input {...getInputProps()} />
        <p>Drag & drop receipt image or click to upload</p>
      </div>
      {loading && <p>Scanning receipt...</p>}
      {text && (
        <div style={{ marginTop: '20px' }}>
          <h3>Scanned Text:</h3>
          <pre>{text}</pre>
        </div>
      )}
    </div>
  );
}
