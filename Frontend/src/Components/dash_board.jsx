import React, { useState, useEffect } from "react";
import { useNavigate } from 'react-router-dom';
import { toast, Toaster } from 'react-hot-toast';
import * as XLSX from 'xlsx';
import * as htmlToImage from 'html-to-image';
import jsPDF from 'jspdf';
import ChartRenderer from './chartReader.jsx';

function DashBoardComponent() {
  const [fileUploaded, setFileUploaded] = useState(() => {
    const saved = localStorage.getItem('fileUploaded');
    return saved === 'true';
  });
  const [selectedFile, setSelectedFile] = useState(null);
  const [token, setToken] = useState(null);
  const [previewData, setPreviewData] = useState(() => {
    const saved = localStorage.getItem('previewData');
    return saved ? JSON.parse(saved) : [];
  });
  const [chartType, setChartType] = useState("BarChart");
  const [xAxisKey, setXAxisKey] = useState("");
  const [yAxisKey, setYAxisKey] = useState("");

  const navigate = useNavigate();

  useEffect(() => {
    const storedToken = localStorage.getItem('token');
    if (storedToken) {
      setToken(storedToken);
    } else {
      localStorage.removeItem('previewData');
      localStorage.removeItem('fileUploaded');
      setFileUploaded(false);
      setPreviewData([]);
      toast.error("Unauthorized access. Please login.");
      navigate('/');
    }
  }, [navigate]);

  const allowedFileTypes = [
    'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
    'application/vnd.ms-excel',
    'text/csv'
  ];

  const handleFileChange = async (e) => {
    if (!token) {
      toast.error('Please first login or sign up for upload file');
      return;
    }

    if (e.target.files.length > 0) {
      const file = e.target.files[0];

      if (!allowedFileTypes.includes(file.type)) {
        toast.error('Upload only CSV and Excel files');
        return;
      }

      setSelectedFile(file);

      const reader = new FileReader();
      reader.onload = (evt) => {
        const bstr = evt.target.result;
        const workbook = XLSX.read(bstr, { type: 'binary' });
        const worksheetName = workbook.SheetNames[0];
        const worksheet = workbook.Sheets[worksheetName];
        const data = XLSX.utils.sheet_to_json(worksheet);
        const preview = data.slice(0, 10); // Only first 10 rows
        setPreviewData(preview);
        localStorage.setItem('previewData', JSON.stringify(preview));
      };
      reader.readAsBinaryString(file);

      const formData = new FormData();
      formData.append('file', file);

      try {
        const response = await fetch('http://localhost:4001/files/upload', {
          method: 'POST',
          headers: {
            'Authorization': `Bearer ${token}`
          },
          body: formData
        });

        if (response.ok) {
          setFileUploaded(true);
          localStorage.setItem('fileUploaded', 'true');
          toast.success('File uploaded successfully');
        } else {
          const errorData = await response.json();
          toast.error('File upload failed: ' + errorData.message);
        }
      } catch (error) {
        toast.error('Error uploading file: ' + error.message);
      }
    }
  };

  const handleSaveAsJPG = () => {
    const node = document.getElementById('chart-area');
    if (!node) return;

    htmlToImage.toJpeg(node, { quality: 0.95 })
      .then((dataUrl) => {
        const link = document.createElement('a');
        link.download = 'chart.jpg';
        link.href = dataUrl;
        link.click();
      })
      .catch((error) => {
        console.error('Error saving JPG:', error);
        toast.error('Failed to save as JPG');
      });
  };

  const handleSaveAsPDF = () => {
    const node = document.getElementById('chart-area');
    if (!node) return;

    htmlToImage.toPng(node)
      .then((dataUrl) => {
        const pdf = new jsPDF('landscape', 'pt', 'a4');
        const imgProps = pdf.getImageProperties(dataUrl);
        const pdfWidth = pdf.internal.pageSize.getWidth();
        const pdfHeight = (imgProps.height * pdfWidth) / imgProps.width;
        pdf.addImage(dataUrl, 'PNG', 0, 40, pdfWidth, pdfHeight);
        pdf.save('chart.pdf');
      })
      .catch((error) => {
        console.error('Error saving PDF:', error);
        toast.error('Failed to save as PDF');
      });
  };

  return (
    <section className="max-w-screen-xl mx-auto px-4 py-16">
      <Toaster />

      <h1 className="text-3xl font-bold text-center text-[#00C2A8] mb-8">
        Welcome to Your Dashboard
      </h1>

      <div className="flex flex-col items-center justify-center border-2 border-dashed border-[#00C2A8] rounded-lg p-10 mb-12">
        <div className="flex flex-col items-center gap-4">
          <div className="w-16 h-16 bg-[#00C2A8] rounded-full flex items-center justify-center text-white text-2xl">
            ⬆️
          </div>
          <label className="text-center text-lg font-medium">Upload Your Excel File</label>
          <input
            type="file"
            accept=".xlsx, .xls, .csv"
            onChange={handleFileChange}
            className="hidden"
            id="fileUpload"
          />
          <label
            htmlFor="fileUpload"
            className="bg-[#00C2A8] hover:bg-[#009B85] text-white px-6 py-2 rounded-md cursor-pointer"
          >
            Upload File
          </label>
        </div>
      </div>

      {previewData.length > 0 && (
        <div className="mb-16">
          <h2 className="text-2xl font-semibold mb-4 text-[#00C2A8]">Your Data Preview</h2>
          <div className="overflow-auto border rounded-lg">
            <table className="min-w-full text-sm text-left text-gray-700 dark:text-gray-300">
              <thead className="bg-[#00C2A8] text-white">
                <tr>
                  {Object.keys(previewData[0]).map((header, index) => (
                    <th key={index} className="px-4 py-2 border">{header}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {previewData.map((row, rowIndex) => (
                  <tr key={rowIndex} className="border-b">
                    {Object.keys(previewData[0]).map((key, cellIndex) => (
                      <td key={cellIndex} className="px-4 py-2 border">{row[key]}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {fileUploaded && previewData.length > 0 && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-10">
          <div className="bg-white dark:bg-slate-900 border rounded-lg p-6 shadow-md">
            <h3 className="text-lg font-semibold mb-4 text-[#00C2A8]">Chart Options</h3>

            <label className="block mb-2 font-medium">Select Chart Type</label>
            <select
              value={chartType}
              onChange={(e) => setChartType(e.target.value)}
              className="w-full mb-4 p-2 border rounded-md"
            >
              <option value="BarChart">Bar Chart</option>
              <option value="LineChart">Line Chart</option>
              <option value="PieChart">Pie Chart</option>
              <option value="AreaChart">Area Chart</option>
              <option value="RadarChart">Radar Chart</option>
            </select>

            <label className="block mb-2 font-medium">X-Axis</label>
            <select
              value={xAxisKey}
              onChange={(e) => setXAxisKey(e.target.value)}
              className="w-full mb-4 p-2 border rounded-md"
            >
              <option value="">Select Column</option>
              {Object.keys(previewData[0]).map((key, idx) => (
                <option key={idx} value={key}>{key}</option>
              ))}
            </select>

            <label className="block mb-2 font-medium">Y-Axis</label>
            <select
              value={yAxisKey}
              onChange={(e) => setYAxisKey(e.target.value)}
              className="w-full p-2 border rounded-md"
            >
              <option value="">Select Column</option>
              {Object.keys(previewData[0]).map((key, idx) => (
                <option key={idx} value={key}>{key}</option>
              ))}
            </select>
          </div>

          <div className="bg-white dark:bg-slate-900 border rounded-lg p-6 shadow-md">
            <h3 className="text-lg font-semibold mb-4 text-[#00C2A8]">Generated Chart</h3>

            {xAxisKey && yAxisKey ? (
              <>
                <div id="chart-area" className="w-full h-96">
                  <ChartRenderer
                    chartType={chartType}
                    data={previewData}
                    xAxisKey={xAxisKey}
                    yAxisKey={yAxisKey}
                  />
                </div>

                <div className="mt-4 flex gap-4">
                  <button
                    onClick={handleSaveAsJPG}
                    className="bg-[#00C2A8] hover:bg-[#009B85] text-white px-4 py-2 rounded-md"
                  >
                    Save as JPG
                  </button>
                  <button
                    onClick={handleSaveAsPDF}
                    className="bg-[#FF9472] hover:bg-[#FF805D] text-white px-4 py-2 rounded-md"
                  >
                    Save as PDF
                  </button>
                </div>
              </>
            ) : (
              <p className="text-gray-500">Please select both X and Y axes.</p>
            )}
          </div>
        </div>
      )}
    </section>
  );
}

export default DashBoardComponent;
