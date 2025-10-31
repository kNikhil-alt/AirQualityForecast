import { useState } from "react";
import UploadZone from "@/components/UploadZone";
import Dashboard from "./Dashboard";

export default function Home() {
  const [fileUploaded, setFileUploaded] = useState(false);

  const handleFileUpload = (file: File) => {
    //todo: remove mock functionality - implement actual CSV parsing and data loading
    console.log('File uploaded:', file.name);
    setFileUploaded(true);
  };

  if (!fileUploaded) {
    return <UploadZone onFileUpload={handleFileUpload} />;
  }

  return <Dashboard />;
}
