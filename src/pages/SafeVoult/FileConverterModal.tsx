import React from 'react';
import { Modal, Form } from 'react-bootstrap';
import { RiCloseFill } from "react-icons/ri";

type PdfModalProps = {
  open: boolean;
  toggle: () => void;
};

const FileConverterModal: React.FC<PdfModalProps> = ({ open, toggle }) => {
  return (
    <Modal show={open} onHide={toggle}  >
      <Modal.Body>
        <div className="Decline file-modal text-center">
          <div className='text-end'>
            <button className='btn p-0' onClick={toggle}><RiCloseFill size={20} /></button>
          </div>
          <h3 className="mt-4 mb-4">PDF Converter</h3>
          <div className="pdf-button d-flex gap-3">
            <div className="Button UploadBox p-3 border rounded">
              <div className="Upload text-center">
                <span>Upload PDF from Safe Vault</span>
                <Form.Control type="file" className="mt-2" />
              </div>
            </div>
            <div className="Button UploadBox p-3 border rounded">
              <div className="Upload text-center">
                <span>Upload PDF from Gallery</span>
                <Form.Control type="file" className="mt-2" />
              </div>
            </div>
          </div>
        </div>
      </Modal.Body>
    </Modal>
  );
};

export default FileConverterModal;
