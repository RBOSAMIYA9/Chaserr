import React from 'react';

interface SignOutConfirmationModalProps {
    isOpen: boolean;
    onClose: () => void;
    onConfirm: () => void;
}

const SignOutConfirmationModal: React.FC<SignOutConfirmationModalProps> = ({ isOpen, onClose, onConfirm }) => {
    if (!isOpen) return null;

    return (
        <>
            <div className="fixed inset-0 bg-[#0d1c12]/60 dark:bg-black/70 backdrop-blur-sm z-40 transition-opacity duration-300" onClick={onClose}></div>

            <div
                role="dialog"
                aria-labelledby="modal-title"
                aria-modal="true"
                className="fixed z-50 left-0 bottom-0 w-full md:top-1/2 md:left-1/2 md:bottom-auto md:w-[400px] md:h-auto md:-translate-x-1/2 md:-translate-y-1/2 shadow-2xl transition-transform duration-300 ease-out transform translate-y-0"
            >
                <div className="bg-background-light dark:bg-[#1a2e22] rounded-t-3xl md:rounded-3xl flex flex-col w-full relative overflow-hidden">
                    {/* Mobile Handle */}
                    <div aria-hidden="true" className="md:hidden w-full flex justify-center pt-3 pb-1">
                        <div className="w-12 h-1.5 rounded-full bg-gray-300 dark:bg-gray-600/50"></div>
                    </div>

                    {/* Content */}
                    <div className="px-6 pb-8 pt-4 md:pt-8 flex flex-col items-center text-center">
                        {/* Icon */}
                        <div className="w-14 h-14 rounded-full bg-red-50 dark:bg-red-900/20 flex items-center justify-center mb-5">
                            <span className="material-symbols-outlined text-red-500 dark:text-red-400" style={{ fontSize: '28px' }}>logout</span>
                        </div>

                        {/* Headlines */}
                        <h2 className="text-2xl font-bold text-[#0d1c12] dark:text-white tracking-tight mb-2" id="modal-title">
                            Sign Out?
                        </h2>

                        {/* Body Text */}
                        <p className="text-base text-gray-600 dark:text-gray-300 leading-relaxed max-w-xs mx-auto">
                            Are you sure you want to leave? You will need to log in again to access your account.
                        </p>

                        {/* Action Buttons */}
                        <div className="w-full mt-8 flex flex-col gap-3">
                            {/* Primary Button: Cancel (Encouraging user to stay) */}
                            <button
                                onClick={onClose}
                                className="w-full h-12 rounded-xl bg-primary hover:bg-[#0bc44d] active:scale-[0.98] transition-all flex items-center justify-center font-bold text-[#0d1c12] text-base tracking-wide shadow-sm"
                            >
                                Cancel
                            </button>

                            {/* Secondary Button: Sign Out (Neutral/Destructive) */}
                            <button
                                onClick={onConfirm}
                                className="w-full h-12 rounded-xl bg-transparent border border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-white/5 active:scale-[0.98] transition-all flex items-center justify-center font-semibold text-gray-500 dark:text-gray-400 hover:text-red-600 dark:hover:text-red-400 text-base"
                            >
                                Sign Out
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
};

export default SignOutConfirmationModal;
