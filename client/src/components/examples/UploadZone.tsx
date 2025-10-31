import UploadZone from '../UploadZone';

export default function UploadZoneExample() {
  return <UploadZone onFileUpload={(file) => console.log('File uploaded:', file.name)} uploading={false} />;
}
