import React from 'react';
import { IoCloseOutline, IoChatbubbleOutline, IoPeopleOutline } from 'react-icons/io5';

interface NewChatLauncherProps {
  onClose: () => void;
  onDirect: () => void;
  onGroup: () => void;
}

export const NewChatLauncher: React.FC<NewChatLauncherProps> = ({
  onClose,
  onDirect,
  onGroup,
}) => {
  return (
    <div
      className="position-fixed top-0 start-0 w-100 h-100 d-flex flex-column"
      style={{ zIndex: 1050, background: 'rgba(0, 0, 0, 0.85)' }}
    >
      <div
        className="d-flex align-items-center justify-content-between px-4 py-3 border-bottom"
        style={{ background: 'rgba(0, 80, 80, 1)' }}
      >
        <h5 className="text-white mb-0 fw-semibold">Start a conversation</h5>
        <button
          type="button"
          className="btn btn-link text-white p-0"
          onClick={onClose}
          aria-label="Close"
        >
          <IoCloseOutline size={28} />
        </button>
      </div>

      <div
        className="flex-grow-1 d-flex align-items-center justify-content-center px-4"
        style={{ background: 'rgba(0, 50, 50, 1)' }}
      >
        <div className="w-100" style={{ maxWidth: 420 }}>
          <button
            type="button"
            className="w-100 border-0 rounded-4 p-4 mb-3 text-start d-flex align-items-center gap-3"
            style={{ background: 'rgba(0, 128, 128, 0.45)' }}
            onClick={onDirect}
          >
            <span
              className="rounded-circle d-flex align-items-center justify-content-center text-white"
              style={{
                width: 52,
                height: 52,
                background: 'rgba(0, 128, 128, 1)',
              }}
            >
              <IoChatbubbleOutline size={26} />
            </span>
            <div>
              <div className="text-white fw-semibold fs-5">Direct chat</div>
              <div className="text-white-50 small">
                Message one contact privately
              </div>
            </div>
          </button>

          <button
            type="button"
            className="w-100 border-0 rounded-4 p-4 text-start d-flex align-items-center gap-3"
            style={{ background: 'rgba(0, 128, 128, 0.45)' }}
            onClick={onGroup}
          >
            <span
              className="rounded-circle d-flex align-items-center justify-content-center text-white"
              style={{
                width: 52,
                height: 52,
                background: 'rgba(0, 128, 128, 1)',
              }}
            >
              <IoPeopleOutline size={26} />
            </span>
            <div>
              <div className="text-white fw-semibold fs-5">Group chat</div>
              <div className="text-white-50 small">
                Add 2–19 contacts who share a deal (max 1 investor)
              </div>
            </div>
          </button>
        </div>
      </div>
    </div>
  );
};
