import React, { useEffect, useRef, useState } from "react";
import { Card } from "react-bootstrap";
import { PiUploadSimpleBold } from "react-icons/pi";
import { IoCloseCircle } from "react-icons/io5";
import { IApplicationDocument, IDocuments } from "../../@types/auth";

interface MultiFileDragAndDropProps {
  docType: string;
  multiple?: boolean;
  maxSizeMB?: number;
  maxFiles?: number; // ✅ NEW
  oldValues?: IApplicationDocument[];
  acceptedFileTypes?: string[];
  onRemoveNewFile?: (file: File) => void;
  onFilesChange?: (data: {
    meta: IDocuments[];
    rawFiles: File[];
  }) => void;
  onDeleteOldFile?: (file: IApplicationDocument) => void;
}

const MultiFileDragAndDrop: React.FC<MultiFileDragAndDropProps> = ({
  docType,
  multiple = true,
  maxSizeMB = 5,
  maxFiles = 5,
  oldValues = [],
  acceptedFileTypes = ["application/pdf", "image/jpeg", "image/png"],
  onFilesChange,
  onRemoveNewFile,
  onDeleteOldFile,
}) => {
  const [dragActive, setDragActive] = useState(false);
  const [selectedFiles, setSelectedFiles] = useState<File[]>([]);
  const [existingFiles, setExistingFiles] = useState<IApplicationDocument[]>([]);
  const [error, setError] = useState<string | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);

  const maxSizeBytes = maxSizeMB * 1024 * 1024;

  /* ---------------- VALIDATION ---------------- */

  const validateFile = (file: File): boolean => {
    if (!acceptedFileTypes.includes(file.type)) {
      setError("Invalid file type selected.");
      return false;
    }

    if (file.size > maxSizeBytes) {
      setError(`File size exceeds ${maxSizeMB}MB limit.`);
      return false;
    }

    return true;
  };

  /* ---------------- GENERATE PAYLOAD ---------------- */

  // const generatePayload = (): IDocuments[] => {
  //   const newFilesPayload: IDocuments[] = selectedFiles.map((file) => ({
  //     docType,
  //     fileName: file.name,
  //     mimeType: file.type,
  //     size: file.size,
  //   }));

  //   return [...existingFiles, ...newFilesPayload];
  // };

  /* ---------------- HANDLE FILES ---------------- */

  // const handleFiles = (files: FileList) => {
  //   setError(null);

  //   const fileArray = Array.from(files);
  //   const validFiles = fileArray.filter(validateFile);
  //   if (!validFiles.length) return;

  //   const totalFiles =
  //     existingFiles.length + selectedFiles.length + validFiles.length;

  //   if (totalFiles > maxFiles) {
  //     setError(`You can upload maximum ${maxFiles} files.`);
  //     return;
  //   }

  //   const updatedFiles = multiple
  //     ? [...selectedFiles, ...validFiles]
  //     : [validFiles[0]];

  //   setSelectedFiles(updatedFiles);
  // };

  const handleFiles = (files: FileList) => {
    setError(null);

    // Block if single mode and already has old file
    if (!multiple && existingFiles.length >= 1) {
      setError("Remove existing file before uploading a new one.");
      return;
    }

    const fileArray = Array.from(files);
    const validFiles = fileArray.filter(validateFile);
    if (!validFiles.length) return;

    const totalFiles =
      existingFiles.length + selectedFiles.length + validFiles.length;

    if (multiple && totalFiles > maxFiles) {
      setError(`You can upload maximum ${maxFiles} files.`);
      return;
    }

    const updatedFiles = multiple
      ? [...selectedFiles, ...validFiles]
      : [validFiles[0]];

    setSelectedFiles(updatedFiles);
  };


  /* ---------------- REMOVE NEW FILE ---------------- */

 const removeNewFile = (index: number) => {
  const fileToRemove = selectedFiles[index];

  const updatedFiles = selectedFiles.filter((_, i) => i !== index);
  setSelectedFiles(updatedFiles);

  onRemoveNewFile?.(fileToRemove);
};


  /* ---------------- REMOVE OLD FILE ---------------- */

  const removeOldFile = (index: number) => {
    const fileToDelete = existingFiles[index];
    const updatedOldFiles = existingFiles.filter((_, i) => i !== index);
    setExistingFiles(updatedOldFiles);

    onDeleteOldFile?.(fileToDelete);
  };

  /* ---------------- DRAG HANDLERS ---------------- */

  const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setDragActive(true);
  };

  const handleDragLeave = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setDragActive(false);
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setDragActive(false);
    if (e.dataTransfer.files) handleFiles(e.dataTransfer.files);
  };

  const handleClick = () => {
    // If single file mode and already has old file → block selection
    if (!multiple && existingFiles.length >= 1) {
      setError("Remove existing file before uploading a new one.");
      return;
    }

    inputRef.current?.click();
  };


  /* ---------------- SYNC OLD VALUES ---------------- */

  useEffect(() => {
    setExistingFiles(oldValues || []);
  }, [oldValues]);

  /* ---------------- SYNC TO PARENT ---------------- */

  useEffect(() => {
    const meta: IDocuments[] = selectedFiles.map((file) => ({
      docType,
      fileName: file.name,
      mimeType: file.type,
      size: file.size,
    }));

    onFilesChange?.({
      meta,
      rawFiles: selectedFiles,
    });
  }, [selectedFiles]);



  /* ---------------- UI ---------------- */

  return (
    <>
      <input
        ref={inputRef}
        type="file"
        hidden
        multiple={multiple}
        accept={acceptedFileTypes.join(",")}
        onChange={(e) => {
          if (e.target.files) handleFiles(e.target.files);
        }}
      />

      {/* Upload Area */}
      <Card
        className={`p-4 d-flex flex-column align-items-center justify-content-center border-2 ${dragActive ? "border-primary" : "border-muted"
          }`}
        style={{
          minHeight: "160px",
          backgroundColor:
            !multiple && existingFiles.length >= 1
              ? "#e9ecef"
              : "#f9fbfc",
          borderRadius: "8px",
          borderStyle: "dashed",
          cursor:
            !multiple && existingFiles.length >= 1
              ? "not-allowed"
              : "pointer",
        }}
        onClick={handleClick}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
      >
        <PiUploadSimpleBold size={40} className="text-muted mb-2" />
        <p className="text-muted m-0 text-center">
          Drag & drop or click to upload
        </p>

        <small className="text-muted mt-1">
          {multiple?<>Max {maxFiles} files |</>:null} Max {maxSizeMB}MB {multiple && 'each'}
        </small>

        {error && (
          <p className="text-danger mt-2 small text-center">{error}</p>
        )}
      </Card>

      {/* Preview Section */}
      {(existingFiles.length > 0 || selectedFiles.length > 0) && (
        <div className="mt-3">
          <div className="row g-3">
            {/* Existing Files */}
            {existingFiles.map((file, index) => {
              const isImage = file.mimeType?.startsWith("image/");

              return (
                <div key={`old-${index}`} className="col-md-3 col-6">
                  <div
                    className="position-relative border p-2 rounded text-center"
                    style={{ background: "#f8f9fa" }}
                  >
                    <IoCloseCircle
                      size={22}
                      className="text-danger position-absolute"
                      style={{ top: 5, right: 5, cursor: "pointer" }}
                      onClick={() => removeOldFile(index)}
                    />

                    {isImage ? (
                      <img
                        src={file?.downloadUrl}
                        alt={file.fileName}
                        className="img-fluid rounded"
                        style={{ maxHeight: "100px", objectFit: "cover" }}
                      />
                    ) : (
                      <div
                        style={{
                          height: "100px",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                        }}
                      >
                        📄 PDF
                      </div>
                    )}

                    <div
                      className="mt-2 small text-truncate"
                      title={file.fileName}
                    >
                      {file.fileName}
                    </div>
                  </div>
                </div>
              );
            })}

            {/* Newly Selected Files */}
            {selectedFiles.map((file, index) => {
              const isImage = file.type.startsWith("image/");
              const previewUrl = isImage
                ? URL.createObjectURL(file)
                : null;

              return (
                <div key={`new-${index}`} className="col-md-3 col-6">
                  <div
                    className="position-relative border p-2 rounded text-center"
                    style={{ background: "#eef6ff" }}
                  >
                    <IoCloseCircle
                      size={22}
                      className="text-danger position-absolute"
                      style={{ top: 5, right: 5, cursor: "pointer" }}
                      onClick={() => removeNewFile(index)}
                    />

                    {isImage ? (
                      <img
                        src={previewUrl!}
                        alt={file.name}
                        className="img-fluid rounded"
                        style={{ maxHeight: "100px", objectFit: "cover" }}
                      />
                    ) : (
                      <div
                        style={{
                          height: "100px",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                        }}
                      >
                        📄 PDF
                      </div>
                    )}

                    <div
                      className="mt-2 small text-truncate"
                      title={file.name}
                    >
                      {file.name}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </>
  );
};

export default MultiFileDragAndDrop;
