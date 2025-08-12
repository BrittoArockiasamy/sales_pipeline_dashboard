
'use client';

import React, { useEffect, useState, useMemo, useRef } from 'react';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import { sanitizeAccountName } from '@/lib/sanitize';

import { useSalesData } from '../upload/context/SalesDataContext';

export default function AccountPage() {
  const { account } = useParams();
  const safeAccount = sanitizeAccountName(account);

  const [uploadedFiles, setUploadedFiles] = useState([]);

  const fileInputRef = useRef(null);



  const triggerFileInput = () => {
    fileInputRef.current?.click();
  };

  const { salesData = [], setSalesData } = useSalesData();


  useEffect(() => {
    const localData = localStorage.getItem('salesData');
    if (localData && salesData.length === 0) {
      try {
        const parsed = JSON.parse(localData);
        setSalesData(parsed);
      } catch (e) {
        console.error('Failed to parse local sales data', e);
      }
    }
  }, [salesData, setSalesData]);


  const decodedAccount = decodeURIComponent(account);

  // Dynamically compute selectedAccountData
  const selectedAccountData = useMemo(() => {
    return salesData.filter(
      (item) => item['English Account Name']?.toLowerCase() === decodedAccount?.toLowerCase()
    );
  }, [salesData, decodedAccount]);


  const filteredRows =
    selectedAccountData && selectedAccountData.length > 0
      ? selectedAccountData
      : salesData.filter((row) => row.Account === decodedAccount);


  // ✅ Load files when page loads
  useEffect(() => {
    const fetchFiles = async () => {
      const res = await fetch(`/api/listFiles?account=${safeAccount}`);
      const result = await res.json();
      if (Array.isArray(result.files)) {
        setUploadedFiles(result.files);
      }
    };
    fetchFiles();
  }, [safeAccount]);

  const handleFileUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const formData = new FormData();
    formData.append('file', file);
    formData.append('account', safeAccount);

    const res = await fetch('/api/uploadFile', {
      method: 'POST',
      body: formData,
    });

    const result = await res.json();
    if (result.success) {
      setUploadedFiles((prev) => [...prev, result.url]);
    }
  };

  const handleDelete = async (fileName) => {

    console.log('safeAccount::',safeAccount)
    console.log('fileName::',fileName)


    const res = await fetch('/api/deleteFile', {
      method: 'POST',
      body: JSON.stringify({ account: safeAccount, fileName: fileName }),
      headers: {
        'Content-Type': 'application/json',
      },
    });
    const result = await res.json();
    if (result.success) {
      setUploadedFiles((prev) => prev.filter((url) => !url.includes(fileName)));
    }
  };

  const renderFilePreview = (url) => {
    const fileName = decodeURIComponent(url.split('/').pop());
    const ext = fileName.split('.').pop().toLowerCase();

    if (ext === 'pdf') {
      return <iframe src={url} className="w-full h-64 border" title={fileName} />;
    }

    if (['jpg', 'jpeg', 'png', 'gif'].includes(ext)) {
      return <img src={url} alt={fileName} className="max-w-full h-auto rounded" />;
    }

    if (ext === 'txt') {
      return (
        <iframe src={url} className="w-full h-40 bg-gray-100 border p-2" title={fileName} />
      );
    }

    if (['doc', 'docx'].includes(ext)) {
      const encodedUrl = encodeURIComponent(`${location.origin}${url}`);
      const viewerUrl = `https://view.officeapps.live.com/op/embed.aspx?src=${encodedUrl}`;
      return (
        <iframe
          src={viewerUrl}
          className="w-full h-64 border"
          title={`doc-${fileName}`}
        />
      );
    }

    return (
      <p className="text-sm text-gray-600">
        Unsupported preview.{' '}
        <a href={url} target="_blank" rel="noopener noreferrer" className="underline text-blue-600">
          Download
        </a>
      </p>
    );
  };

  return (
    <div className="p-6 space-y-10">
      {/* ✅ Back Button */}
      <div>
        <Link href="/upload">
          <button className="text-sm text-white bg-blue-600 hover:bg-blue-700 px-4 py-2 rounded">
            ← Back to Upload Dashboard
          </button>
        </Link>
      </div>

      {/* ✅ Title */}
      <h1 className="text-2xl font-bold text-blue-700">
        Account: {decodeURIComponent(account)}
      </h1>

      {/* ✅ Related Account Records Table */}
      <div>
        <h2 className="text-lg font-semibold text-gray-800 mb-2">
          Engineering Pursuits for this Account
        </h2>

        {filteredRows.length > 0 ? (
          <div className="overflow-x-auto border rounded">
            <table className="min-w-full text-sm text-left">
              <thead className="bg-gray-100">
                <tr>
                  {Object.keys(filteredRows[0]).map((key) => (
                    <th key={key} className="p-2 font-medium text-gray-700 border-b">
                      {key}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {filteredRows.map((row, rowIndex) => (
                  <tr key={rowIndex} className="hover:bg-gray-50">
                    {Object.values(row).map((value, colIndex) => (
                      <td key={colIndex} className="p-2 border-b">
                        {value}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <p className="text-gray-500">No matching records for this account.</p>
        )}
      </div>


      <div className="border border-gray-300 p-6 rounded-lg bg-white shadow-md w-full max-w-md">
        <label className="block text-sm font-semibold text-gray-700 mb-2">
          Upload File:
        </label>

        <input
          ref={fileInputRef}
          type="file"
          //accept=".xlsx"
          onChange={handleFileUpload}
          className="hidden"
        />

        <button
          onClick={triggerFileInput}
          className="w-full px-4 py-2 bg-blue-600 text-white rounded-lg font-medium shadow hover:bg-blue-700 transition duration-200 focus:outline-none focus:ring-2 focus:ring-blue-400"
        >
          📁 Upload File
        </button>
      </div>




      {/* ✅ Uploaded Files List */}
      <div className="space-y-4">
        <h2 className="text-lg font-semibold text-gray-700">Uploaded Files:</h2>
        <ul className="space-y-6">
          {uploadedFiles.map((url, i) => {
            const fileName = decodeURIComponent(url.split('/').pop());
            return (
              <li key={i} className="border p-4 rounded bg-white shadow-md space-y-2">
                <div className="flex justify-between items-center">
                  <a
                    href={url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-blue-700 underline"
                  >
                    {fileName}
                  </a>
                  <button
                    onClick={() => handleDelete(fileName)}
                    className="text-red-600 text-sm hover:underline"
                  >
                    Delete
                  </button>
                </div>
                <div>{renderFilePreview(url)}</div>
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}
