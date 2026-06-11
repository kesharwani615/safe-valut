import React, { useState } from 'react';
import { Card } from 'react-bootstrap';
import { PiUploadSimpleBold } from "react-icons/pi";

interface IState {
    name:string
}

const SingleFileDragAndDrop:React.FC = () => {
    const [dragActive, setDragActive] = useState(false);
    const [selectedFile, setSelectedFile] = useState<IState | null>(null);

    const handleDragOver = (e:any) => {
        e.preventDefault();
        e.stopPropagation();
        setDragActive(true);
    };

    const handleDragLeave = (e:any) => {
        e.preventDefault();
        e.stopPropagation();
        setDragActive(false);
    };

    const handleDrop = (e:any) => {
        e.preventDefault();
        e.stopPropagation();
        setDragActive(false);
        if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
            const file = e.dataTransfer.files[0];
            setSelectedFile(file);
            console.log(file);
        }
    };

    return (
        <Card 
            className={`p-5 d-flex flex-column align-items-center justify-content-center border-dashed border-2 ${dragActive ? 'border-primary' : 'border-muted'}`} 
            style={{ height: '150px', backgroundColor: '#f9fbfc', borderRadius: '8px' }}
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            onDrop={handleDrop}
        >
            <PiUploadSimpleBold size={40} className='text-muted mb-2' />
            {selectedFile ? (
                <p className='text-muted m-0'>{selectedFile?.name}</p>
            ) : (
                <p className='text-muted m-0'>Upload or drag and drop document here</p>
            )}
        </Card>
    );
};

export default SingleFileDragAndDrop;
