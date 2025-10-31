import { Upload, Loader2 } from "lucide-react";
import { useCallback } from "react";

interface UploadZoneProps {
  onFileUpload: (file: File) => void;
  uploading?: boolean;
}

export default function UploadZone({ onFileUpload, uploading = false }: UploadZoneProps) {
  const handleDrop = useCallback((e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    const file = e.dataTransfer.files[0];
    if (file && file.name.endsWith('.csv')) {
      onFileUpload(file);
    }
  }, [onFileUpload]);

  const handleDragOver = useCallback((e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
  }, []);

  const handleFileSelect = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      onFileUpload(file);
    }
  }, [onFileUpload]);

  return (
    <div className="flex items-center justify-center min-h-screen px-4">
      <div className="w-full max-w-2xl">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-medium mb-2" data-testid="text-title">AQI Monitoring Dashboard</h1>
          <p className="text-muted-foreground">Upload your city_day.csv file to analyze air quality data</p>
        </div>
        
        <div
          onDrop={handleDrop}
          onDragOver={handleDragOver}
          className="min-h-[400px] rounded-xl border-2 border-dashed border-border bg-card flex flex-col items-center justify-center p-12 hover-elevate transition-transform hover:scale-[1.02]"
          data-testid="upload-zone"
        >
          {uploading ? (
            <>
              <Loader2 className="w-16 h-16 text-primary mb-4 animate-spin" />
              <p className="text-xl font-medium mb-2">Processing CSV file...</p>
              <p className="text-sm text-muted-foreground mb-6">This may take a moment</p>
            </>
          ) : (
            <>
              <Upload className="w-16 h-16 text-muted-foreground mb-4" />
              <p className="text-xl font-medium mb-2">Drop your city_day.csv file here</p>
              <p className="text-sm text-muted-foreground mb-6">or click to browse</p>
              
              <input
                type="file"
                accept=".csv"
                onChange={handleFileSelect}
                className="hidden"
                id="file-upload"
                data-testid="input-file"
                disabled={uploading}
              />
              <label htmlFor="file-upload">
                <div className="px-6 py-3 bg-primary text-primary-foreground rounded-md font-medium cursor-pointer hover-elevate active-elevate-2" data-testid="button-browse">
                  Browse Files
                </div>
              </label>
            </>
          )}
          
          <p className="text-xs text-muted-foreground mt-6">
            Supported format: CSV • Required columns: Date, City, AQI, PM2.5, PM10, NO2, SO2, CO, O3
          </p>
        </div>
      </div>
    </div>
  );
}
