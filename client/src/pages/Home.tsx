import { useState } from "react";
import UploadZone from "@/components/UploadZone";
import Dashboard from "./Dashboard";
import { useToast } from "@/hooks/use-toast";

export default function Home() {
  const [fileUploaded, setFileUploaded] = useState(false);
  const [uploading, setUploading] = useState(false);
  const { toast } = useToast();

  const handleFileUpload = async (file: File) => {
    setUploading(true);
    
    try {
      const formData = new FormData();
      formData.append('file', file);

      const response = await fetch('/api/upload', {
        method: 'POST',
        body: formData,
      });

      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.error || 'Failed to upload file');
      }

      const result = await response.json();
      
      toast({
        title: "Upload successful",
        description: `Processed ${result.recordsProcessed} records from ${result.cities} cities`,
      });

      setFileUploaded(true);
    } catch (error) {
      console.error('Error uploading file:', error);
      toast({
        title: "Upload failed",
        description: error instanceof Error ? error.message : "Failed to upload file",
        variant: "destructive",
      });
    } finally {
      setUploading(false);
    }
  };

  if (!fileUploaded) {
    return <UploadZone onFileUpload={handleFileUpload} uploading={uploading} />;
  }

  return <Dashboard />;
}
